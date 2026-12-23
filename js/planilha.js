/* ==========================================================
   LISTA DE IMOVEIS VINDA DA PLANILHA PUBLICA
   ----------------------------------------------------------
   As paginas leem a planilha "Imobiliaria - Site publico"
   (so dados publicos, sem dono, telefone ou endereco), que
   puxa sozinha a aba Site da planilha principal.
   Cadastrou na aba Imoveis com Status Disponivel: aparece aqui.
   Se a planilha nao responder, usa a copia dados/imoveis.js.
   ========================================================== */
var PLANILHA_ID = "10Eyq65QGXJLwcT7_YszoB5nSIJKSUTMgzbhjQvtCMEs";
var PLANILHA_URL = "https://docs.google.com/spreadsheets/d/" + PLANILHA_ID + "/gviz/tq?tqx=out:csv&headers=1&sheet=Site";

var Planilha = (function () {
  function lerCSV(texto) {
    var linhas = [], linha = [], campo = "", aspas = false;
    texto = texto.replace(/^\uFEFF/, "");
    for (var i = 0; i < texto.length; i++) {
      var c = texto[i];
      if (aspas) {
        if (c === '"' && texto[i + 1] === '"') { campo += '"'; i++; }
        else if (c === '"') aspas = false;
        else campo += c;
      } else if (c === '"') aspas = true;
      else if (c === ",") { linha.push(campo); campo = ""; }
      else if (c === "\n" || c === "\r") {
        if (c === "\r" && texto[i + 1] === "\n") i++;
        linha.push(campo); campo = "";
        if (linha.some(function (x) { return x.trim() !== ""; })) linhas.push(linha);
        linha = [];
      } else campo += c;
    }
    linha.push(campo);
    if (linha.some(function (x) { return x.trim() !== ""; })) linhas.push(linha);
    return linhas;
  }
  function inteiro(t) {
    t = String(t || "").replace(/R\$|\s/g, "").replace(/,\d{1,2}$/, "").replace(/\D/g, "");
    return t ? Number(t) : null;
  }
  function milhar(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
  function chave(t) { return String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim(); }

  // Transforma o CSV da aba Site na mesma lista que dados/imoveis.js tem
  function imoveis(texto) {
    var tabela = lerCSV(texto);
    var cab = tabela.shift().map(chave);
    function col(n) { return cab.indexOf(chave(n)); }
    var C = {
      id: col("ID"), negocio: col("Venda ou aluguel"), tipo: col("Tipo de imovel"), bairro: col("Bairro"),
      quartos: col("Quartos"), area: col("Area (m2)"), preco: col("Preco (R$)"), vagas: col("Vagas"),
      titulo: col("Titulo do anuncio"), texto: col("Texto do anuncio"), destaque: col("Destaque no site"),
      fotos: col("Fotos do site"), banheiros: col("Banheiros"), condominio: col("Condominio")
    };
    return tabela.map(function (l) {
      function v(k) { return C[k] < 0 ? "" : (l[C[k]] || "").trim(); }
      var id = v("id"), aluguel = chave(v("negocio")) === "aluguel", preco = inteiro(v("preco"));
      var descricoes = v("fotos") ? v("fotos").split("|").map(function (d) { return d.trim(); }) : [];
      return {
        id: id,
        destaque: chave(v("destaque")) === "sim",
        exemplo: /^IM-EX/i.test(id),
        negocio: aluguel ? "aluguel" : "venda",
        tipo: v("tipo"),
        bairro: v("bairro"),
        condominio: v("condominio"),
        titulo: v("titulo"),
        quartos: inteiro(v("quartos")),
        area: inteiro(v("area")) == null ? "" : milhar(inteiro(v("area"))),
        vagas: inteiro(v("vagas")),
        banheiros: inteiro(v("banheiros")),
        preco: preco == null ? "Consulte" : "R$ " + milhar(preco) + (aluguel ? "/mês" : ""),
        texto: v("texto"),
        // ?v= no endereco das fotos: quando uma foto e trocada com o mesmo nome, o navegador busca a nova
        card: "imoveis/" + id + "/capa.webp?v=" + VERSAO,
        fotos: descricoes.map(function (d, n) { return ["imoveis/" + id + "/" + (n + 1) + ".webp?v=" + VERSAO, d]; })
      };
    }).filter(function (im) { return im.id && im.fotos.length; });
  }

  // Busca a lista uma vez e avisa quem pediu. Sem planilha, usa a copia dados/imoveis.js.
  var esperando = [], pronta = false;
  function avisar() { pronta = true; esperando.splice(0).forEach(function (fn) { fn(window.IMOVEIS); }); }
  function copiaLocal() {
    var s = document.createElement("script");
    s.src = "dados/imoveis.js?v=" + VERSAO;
    s.onload = avisar;
    s.onerror = function () { window.IMOVEIS = []; avisar(); };
    document.head.appendChild(s);
  }
  var VERSAO = "20261223g";
  fetch(PLANILHA_URL, { cache: "no-store" })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
    .then(function (t) {
      // resposta sem o cabecalho certo = planilha com problema: usa a copia
      if (chave((lerCSV(t)[0] || [])[0] || "") !== "id") throw new Error("cabecalho");
      // lista vazia e valida: o site mostra "Novos imoveis em breve"
      window.IMOVEIS = imoveis(t); avisar();
    })
    .catch(copiaLocal);
  function pronto(fn) { if (pronta) fn(window.IMOVEIS); else esperando.push(fn); }

  // Para paginas cujo codigo todo depende da lista: roda os scripts e depois o codigo, na ordem
  function carregar(scripts, codigoId) {
    pronto(function () {
      function rodar(i) {
        if (i < scripts.length) {
          var s = document.createElement("script");
          s.src = scripts[i]; s.onload = function () { rodar(i + 1); };
          document.body.appendChild(s);
        } else {
          var c = document.createElement("script");
          c.textContent = document.getElementById(codigoId).textContent;
          document.body.appendChild(c);
        }
      }
      rodar(0);
    });
  }

  return { imoveis: imoveis, pronto: pronto, carregar: carregar };
})();
if (typeof module !== "undefined") module.exports = Planilha;
