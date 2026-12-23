/* ==========================================================
   GERA dados/imoveis.js A PARTIR DA ABA "Site" DA PLANILHA
   ----------------------------------------------------------
   A aba Site da planilha "Imobiliaria - Controle" so tem
   colunas publicas (nada de dono, telefone ou endereco).

   Como usar:
     1. Baixar a aba Site como CSV (arquivo .csv).
     2. No terminal, dentro da pasta do site:
          node ferramentas/gerar-dados.js caminho/do/arquivo.csv
     3. Conferir o site e trocar a versao (?v=) nas paginas.

   Fotos de cada imovel: img/imoveis/<ID>/
     capa.webp  foto do card (se nao existir, usa a 1)
     1.webp, 2.webp, 3.webp...  na ordem das descricoes da
     coluna "Fotos do site" (descricoes separadas por " | ")
   ========================================================== */
var fs = require("fs");
var path = require("path");

var raiz = path.join(__dirname, "..");
var arquivo = process.argv[2];
if (!arquivo) { console.error("Faltou o arquivo CSV da aba Site."); process.exit(1); }

// Le CSV com aspas (formato que o Google Planilhas baixa)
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

// "R$ 650.000,00", "650000" ou "1.000" viram numero inteiro
function inteiro(t) {
  t = String(t || "").replace(/R\$|\s/g, "");
  t = t.replace(/,\d{1,2}$/, "");
  t = t.replace(/\D/g, "");
  return t ? Number(t) : null;
}
function milhar(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
function semAcento(t) { return String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim(); }

var tabela = lerCSV(fs.readFileSync(arquivo, "utf8"));
var cab = tabela.shift().map(semAcento);
function col(nome, opcional) {
  var i = cab.indexOf(semAcento(nome));
  if (i < 0 && opcional) return -1;
  if (i < 0) { console.error("Coluna nao encontrada na aba Site: " + nome); process.exit(1); }
  return i;
}
var C = {
  id: col("ID"), negocio: col("Venda ou aluguel"), tipo: col("Tipo de imovel"), bairro: col("Bairro"),
  quartos: col("Quartos"), area: col("Area (m2)"), preco: col("Preco (R$)"), vagas: col("Vagas"),
  titulo: col("Titulo do anuncio"), texto: col("Texto do anuncio"), destaque: col("Destaque no site"),
  fotos: col("Fotos do site"), banheiros: col("Banheiros", true), condominio: col("Condominio", true)
};

var avisos = [];
var imoveis = tabela.map(function (l) {
  function v(k) { return C[k] < 0 ? "" : (l[C[k]] || "").trim(); }
  var id = v("id");
  var aluguel = semAcento(v("negocio")) === "aluguel";
  var preco = inteiro(v("preco"));
  var descricoes = v("fotos") ? v("fotos").split("|").map(function (d) { return d.trim(); }) : [];
  var pasta = path.join(raiz, "img", "imoveis", id);
  var fotos = descricoes.map(function (d, n) {
    var arq = (n + 1) + ".webp";
    if (!fs.existsSync(path.join(pasta, arq))) avisos.push(id + ": falta a foto img/imoveis/" + id + "/" + arq);
    return ["imoveis/" + id + "/" + arq, d];
  });
  if (!fotos.length) avisos.push(id + ": sem fotos na coluna Fotos do site");
  if (!v("titulo")) avisos.push(id + ": sem titulo do anuncio");
  var im = {
    id: id,
    destaque: semAcento(v("destaque")) === "sim",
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
    texto: v("texto")
  };
  if (fs.existsSync(path.join(pasta, "capa.webp"))) im.card = "imoveis/" + id + "/capa.webp";
  im.fotos = fotos;
  return im;
}).filter(function (im) { return im.id; });

function js(im) {
  var campos = ["id", "destaque", "exemplo", "negocio", "tipo", "bairro", "titulo", "quartos", "area", "vagas", "banheiros", "preco", "texto", "card"];
  var s = "  {\n" + campos.filter(function (k) { return k in im; }).map(function (k) {
    return "    " + k + ": " + JSON.stringify(im[k]);
  }).join(",\n") + ",\n    fotos: [\n" + im.fotos.map(function (f) {
    return "      " + JSON.stringify(f);
  }).join(",\n") + "\n    ]\n  }";
  return s;
}

var topo = [
  "/* ==========================================================",
  "   COPIA DE RESERVA DA LISTA DE IMOVEIS (arquivo GERADO)",
  "   ----------------------------------------------------------",
  "   Vem da aba Site da planilha \"Imobiliaria - Controle\", por",
  "   ferramentas/gerar-dados.js. Para mudar um imovel, mude a",
  "   planilha e gere de novo. O site le a planilha publica direto;",
  "   este arquivo so e usado se a planilha nao responder.",
  "   - A Vitrine mostra todos; a inicial so os com destaque: true.",
  "   - Fotos: img/imoveis/<ID>/ (capa.webp para o card, 1.webp...).",
  "   ========================================================== */",
  ""
].join("\n");

fs.writeFileSync(path.join(raiz, "dados", "imoveis.js"), topo + "\nvar IMOVEIS = [\n" + imoveis.map(js).join(",\n") + "\n];\n");
console.log("dados/imoveis.js gerado com " + imoveis.length + " imoveis (" + imoveis.filter(function (i) { return i.destaque; }).length + " em destaque).");
avisos.forEach(function (a) { console.log("AVISO: " + a); });
