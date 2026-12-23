/* ==========================================================
   TESTE: base dos filtros da vitrine (usada pela vitrine oficial, vitrine.html).
   Nao e usada pelas paginas de verdade.
   Filtra a lista de dados/imoveis.js por: negocio (comprar/alugar),
   faixa de preco, bairro, quartos, vagas, area minima e tipo.
   ========================================================== */

var Filtros = (function () {
  // Faixas de preco: a compra e o aluguel tem valores muito diferentes
  var FAIXAS = [
    { id: "v1", negocio: "venda", nome: "Até R$ 300 mil", min: 0, max: 300000 },
    { id: "v2", negocio: "venda", nome: "R$ 300 a 600 mil", min: 300000, max: 600000 },
    { id: "v3", negocio: "venda", nome: "R$ 600 mil a 1 milhão", min: 600000, max: 1000000 },
    { id: "v4", negocio: "venda", nome: "Acima de R$ 1 milhão", min: 1000000, max: Infinity },
    { id: "a1", negocio: "aluguel", nome: "Até R$ 1.500/mês", min: 0, max: 1500 },
    { id: "a2", negocio: "aluguel", nome: "R$ 1.500 a 3.000/mês", min: 1500, max: 3000 },
    { id: "a3", negocio: "aluguel", nome: "Acima de R$ 3.000/mês", min: 3000, max: Infinity }
  ];
  var AREAS = [
    { valor: 0, nome: "Qualquer" },
    { valor: 70, nome: "70 m² ou mais" },
    { valor: 150, nome: "150 m² ou mais" },
    { valor: 250, nome: "250 m² ou mais" }
  ];

  // Faixa livre de preco (controle deslizante da vitrine.html): limites da barra e passo de cada "clique"
  var PRECO_BARRA = {
    venda: { max: 2000000, passo: 10000, marca: 250000 },
    aluguel: { max: 5000, passo: 100, marca: 500 }
  };

  // preco: [minimo, maximo] por negocio; null = sem limite
  var estado = { negocio: "todos", faixa: null, preco: { venda: [null, null], aluguel: [null, null] }, bairros: [], quartos: 0, vagas: 0, area: 0, tipos: [] };
  var aoMudar = [];
  var desenhador = null;

  function numero(t) { return Number(String(t).replace(/[^\d]/g, "")) || 0; }

  function bairroBonito(b) { return b.charAt(0).toUpperCase() + b.slice(1); }

  function bairros() {
    var vistos = {};
    return IMOVEIS.map(function (i) { return bairroBonito(i.bairro); })
      .filter(function (b) { if (vistos[b]) return false; vistos[b] = true; return true; })
      .sort(function (a, b) { return a.localeCompare(b, "pt-BR"); });
  }

  function tipos() {
    var vistos = {};
    return IMOVEIS.map(function (i) { return i.tipo; })
      .filter(function (t) { if (vistos[t]) return false; vistos[t] = true; return true; });
  }

  function faixas() {
    return FAIXAS.filter(function (f) { return estado.negocio === "todos" || f.negocio === estado.negocio; });
  }

  function faixaPorId(id) { return FAIXAS.filter(function (f) { return f.id === id; })[0] || null; }

  function passa(im) {
    var e = estado;
    if (e.negocio !== "todos" && im.negocio !== e.negocio) return false;
    if (e.faixa) {
      var f = faixaPorId(e.faixa);
      var p = numero(im.preco);
      if (!f || im.negocio !== f.negocio || p < f.min || p >= f.max) return false;
    }
    var pr = e.preco[im.negocio];
    if (pr) {
      var pv = numero(im.preco);
      if (pr[0] !== null && pv < pr[0]) return false;
      if (pr[1] !== null && pv > pr[1]) return false;
    }
    if (e.bairros.length && e.bairros.indexOf(bairroBonito(im.bairro)) < 0) return false;
    if (e.quartos && (im.quartos || 0) < e.quartos) return false;
    if (e.vagas && (im.vagas || 0) < e.vagas) return false;
    if (e.area && numero(im.area) < e.area) return false;
    if (e.tipos.length && e.tipos.indexOf(im.tipo) < 0) return false;
    return true;
  }

  function lista() { return IMOVEIS.filter(passa); }

  // "R$ 300 mil", "R$ 1,2 mi", "R$ 1.500" (aluguel)
  function dinheiroCurto(v, negocio) {
    if (negocio === "aluguel") return "R$ " + v.toLocaleString("pt-BR");
    if (v >= 1000000) return "R$ " + (v / 1000000).toLocaleString("pt-BR", { maximumFractionDigits: 2 }) + " mi";
    if (v >= 1000) return "R$ " + Math.round(v / 1000) + " mil";
    return "R$ " + v;
  }

  // Texto da faixa livre de preco, ou "" se nao tem limite
  function textoPreco(n) {
    var pr = estado.preco[n], mi = pr[0], ma = pr[1];
    if (mi === null && ma === null) return "";
    var rot = n === "venda" ? "Comprar" : "Alugar", fim = n === "aluguel" ? "/mês" : "";
    if (mi !== null && ma !== null) return rot + ": " + dinheiroCurto(mi, n) + " a " + dinheiroCurto(ma, n) + fim;
    if (mi !== null) return rot + ": a partir de " + dinheiroCurto(mi, n) + fim;
    return rot + ": até " + dinheiroCurto(ma, n) + fim;
  }

  // Etiquetas dos filtros ativos (para mostrar com um x)
  function ativos() {
    var e = estado, r = [];
    if (e.faixa) r.push({ chave: "faixa", nome: faixaPorId(e.faixa).nome });
    ["venda", "aluguel"].forEach(function (n) {
      if (e.negocio !== "todos" && e.negocio !== n) return;
      var t = textoPreco(n);
      if (t) r.push({ chave: "preco", valor: n, nome: t });
    });
    e.bairros.forEach(function (b) { r.push({ chave: "bairro", valor: b, nome: b }); });
    if (e.quartos) r.push({ chave: "quartos", nome: e.quartos + "+ quartos" });
    if (e.vagas) r.push({ chave: "vagas", nome: e.vagas + "+ vagas" });
    if (e.area) r.push({ chave: "area", nome: e.area + " m² ou mais" });
    e.tipos.forEach(function (t) { r.push({ chave: "tipo", valor: t, nome: t }); });
    return r;
  }

  function tirar(chave, valor) {
    if (chave === "faixa") estado.faixa = null;
    if (chave === "preco" && estado.preco[valor]) estado.preco[valor] = [null, null];
    if (chave === "bairro") estado.bairros = estado.bairros.filter(function (b) { return b !== valor; });
    if (chave === "quartos") estado.quartos = 0;
    if (chave === "vagas") estado.vagas = 0;
    if (chave === "area") estado.area = 0;
    if (chave === "tipo") estado.tipos = estado.tipos.filter(function (t) { return t !== valor; });
    mudou();
  }

  function limparTudo() {
    estado.faixa = null; estado.preco = { venda: [null, null], aluguel: [null, null] }; estado.bairros = []; estado.quartos = 0; estado.vagas = 0; estado.area = 0; estado.tipos = [];
    mudou();
  }

  function alternar(listaNome, valor) {
    var l = estado[listaNome], i = l.indexOf(valor);
    if (i < 0) l.push(valor); else l.splice(i, 1);
  }

  function definirNegocio(n) {
    if (n !== "venda" && n !== "aluguel") n = "todos";
    estado.negocio = n;
    // uma faixa de compra nao vale para aluguel (e vice-versa)
    if (estado.faixa && n !== "todos" && faixaPorId(estado.faixa).negocio !== n) estado.faixa = null;
    var url = new URL(location.href);
    if (n === "todos") url.searchParams.delete("tipo"); else url.searchParams.set("tipo", n);
    history.replaceState(null, "", url);
    mudou();
  }

  function desenhar() {
    var l = lista();
    var el = document.getElementById("lista-vitrine");
    var html = l.length
      ? l.map(cardVitrine).join("")
      : !IMOVEIS.length ? '<p class="vitrine-vazia">Novos imóveis em breve.</p>'
      : '<p class="vitrine-vazia">Nenhum imóvel com esses filtros. <button type="button" class="limpar-link" onclick="Filtros.limparTudo()">Limpar filtros</button></p>';
    // uma pagina pode trocar o jeito de desenhar (ex.: com animacao na vitrine.html)
    if (desenhador) desenhador(el, html); else el.innerHTML = html;
    var c = document.getElementById("contagem");
    if (c) c.textContent = l.length + (l.length === 1 ? " imóvel" : " imóveis");
  }

  function mudou() {
    desenhar();
    aoMudar.forEach(function (f) { f(); });
  }

  function iniciar(funcaoAoMudar) {
    if (funcaoAoMudar) aoMudar.push(funcaoAoMudar);
    var t = new URLSearchParams(location.search).get("tipo");
    estado.negocio = (t === "venda" || t === "aluguel") ? t : "todos";
    mudou();
  }

  // ---------- Pedacos de tela compartilhados pelas tres vitrines ----------
  function esc2(t) { return esc(t); }

  function chip(f, v, nome, marcada) {
    return '<button type="button" class="opcao-chip' + (marcada ? " marcada" : "") + '" data-f="' + f + '" data-v="' + esc2(v) + '" aria-pressed="' + (marcada ? "true" : "false") + '">' + esc2(nome) + "</button>";
  }

  function htmlOpcoes(grupo) {
    var e = estado, h = "";
    if (grupo === "negocio") {
      [["todos", "Todos"], ["venda", "Comprar"], ["aluguel", "Alugar"]].forEach(function (o) { h += chip("negocio", o[0], o[1], e.negocio === o[0]); });
    }
    if (grupo === "faixa") {
      var porNegocio = function (n, titulo) {
        var fs = FAIXAS.filter(function (f) { return f.negocio === n; });
        var t = e.negocio === "todos" ? '<div class="opcoes-subtitulo">' + titulo + "</div>" : "";
        return t + '<div class="opcoes-linha">' + fs.map(function (f) { return chip("faixa", f.id, f.nome, e.faixa === f.id); }).join("") + "</div>";
      };
      if (e.negocio !== "aluguel") h += porNegocio("venda", "Para comprar");
      if (e.negocio !== "venda") h += porNegocio("aluguel", "Para alugar");
      return h;
    }
    if (grupo === "bairro") bairros().forEach(function (b) { h += chip("bairro", b, b, e.bairros.indexOf(b) >= 0); });
    if (grupo === "quartos") [0, 1, 2, 3, 4].forEach(function (n) { h += chip("quartos", n, n ? n + "+" : "Qualquer", e.quartos === n); });
    if (grupo === "vagas") [0, 1, 2, 3].forEach(function (n) { h += chip("vagas", n, n ? n + "+" : "Qualquer", e.vagas === n); });
    if (grupo === "area") AREAS.forEach(function (a) { h += chip("area", a.valor, a.nome, e.area === a.valor); });
    if (grupo === "tipo") tipos().forEach(function (t) { h += chip("tipo", t, t, e.tipos.indexOf(t) >= 0); });
    return '<div class="opcoes-linha">' + h + "</div>";
  }

  // Texto curto do que esta escolhido em cada grupo
  function resumo(grupo) {
    var e = estado;
    if (grupo === "negocio") return { todos: "Todos", venda: "Comprar", aluguel: "Alugar" }[e.negocio];
    if (grupo === "faixa") return e.faixa ? faixaPorId(e.faixa).nome : "";
    if (grupo === "bairro") return e.bairros.length === 1 ? e.bairros[0] : (e.bairros.length ? e.bairros.length + " bairros" : "");
    if (grupo === "quartos") return e.quartos ? e.quartos + "+ quartos" : "";
    if (grupo === "vagas") return e.vagas ? e.vagas + "+ vagas" : "";
    if (grupo === "area") return e.area ? e.area + " m²+" : "";
    if (grupo === "tipo") return e.tipos.join(", ");
    return "";
  }

  function htmlAtivos() {
    var a = ativos();
    if (!a.length) return "";
    return a.map(function (x) {
      return '<button type="button" class="ativo-chip" data-tirar="' + x.chave + '" data-v="' + esc2(x.valor || "") + '" aria-label="Tirar filtro ' + esc2(x.nome) + '">' + esc2(x.nome) + ' <span aria-hidden="true">×</span></button>';
    }).join("") + '<button type="button" class="limpar-link" data-limpar="1">Limpar tudo</button>';
  }

  // Um so ouvinte de cliques: qualquer botao com data-f, data-tirar ou data-limpar
  function clique(ev) {
    var b = ev.target.closest("[data-f],[data-tirar],[data-limpar]");
    if (!b) return;
    if (b.hasAttribute("data-limpar")) { limparTudo(); return; }
    if (b.hasAttribute("data-tirar")) { tirar(b.getAttribute("data-tirar"), b.getAttribute("data-v")); return; }
    var f = b.getAttribute("data-f"), v = b.getAttribute("data-v");
    if (f === "negocio") { definirNegocio(v); return; }
    if (f === "faixa") estado.faixa = estado.faixa === v ? null : v;
    if (f === "bairro") alternar("bairros", v);
    if (f === "tipo") alternar("tipos", v);
    if (f === "quartos" || f === "vagas" || f === "area") { var n = Number(v); estado[f] = estado[f] === n ? 0 : n; }
    mudou();
  }
  document.addEventListener("click", clique);

  function total() { return ativos().length; }

  return {
    htmlOpcoes: htmlOpcoes, resumo: resumo, htmlAtivos: htmlAtivos, total: total,
    usarDesenhador: function (f) { desenhador = f; },
    estado: estado, AREAS: AREAS, PRECO_BARRA: PRECO_BARRA, dinheiroCurto: dinheiroCurto,
    bairros: bairros, tipos: tipos, faixas: faixas, faixaPorId: faixaPorId,
    lista: lista, ativos: ativos, tirar: tirar, limparTudo: limparTudo,
    alternar: alternar, definirNegocio: definirNegocio, mudou: mudou, iniciar: iniciar,
    contarCom: function (mudanca) {
      // quantos imoveis sobrariam se aplicasse "mudanca" (para o botao Ver resultados)
      var copia = JSON.parse(JSON.stringify(estado));
      mudanca(estado);
      var n = lista().length;
      Object.keys(copia).forEach(function (k) { estado[k] = copia[k]; });
      return n;
    }
  };
})();
