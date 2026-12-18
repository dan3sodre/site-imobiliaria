/* ==========================================================
   Monta os cards e a pagina do imovel a partir de dados/imoveis.js
   (aqui nao precisa mexer para trocar imoveis ou destaques)
   ========================================================== */

// TROCAR pelo numero real do WhatsApp (55 + DDD + numero)
var WHATSAPP = "5500000000000";

function linkWhats(texto) {
  return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(texto);
}

// Evita problemas com caracteres especiais no HTML
function esc(t) {
  return String(t).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
  });
}

function resumo(im) {
  var partes = [];
  if (im.quartos) partes.push(im.quartos + (im.quartos === 1 ? " quarto" : " quartos"));
  partes.push(im.area + " m²");
  return partes.join(" · ");
}

function cardHTML(im) {
  var foto = im.card || im.fotos[0][0];
  return (
    '<a href="imovel.html?id=' + encodeURIComponent(im.id) + '" class="card">' +
      '<div class="card-foto">' +
        '<img src="img/' + esc(foto) + '" alt="' + esc(im.fotos[0][1]) + '" class="foto-cobre" loading="lazy">' +
        (im.exemplo ? '<span class="selo-exemplo">EXEMPLO</span>' : "") +
      "</div>" +
      '<div class="card-corpo">' +
        "<h3>" + esc(im.tipo) + ", " + esc(im.bairro) + "</h3>" +
        '<div class="card-detalhes">' + esc(resumo(im)) + "</div>" +
        '<div class="card-preco">' + esc(im.preco) + "</div>" +
      "</div>" +
    "</a>"
  );
}

// Preenche uma grade: filtro = "todos" (vitrine) ou "destaques" (inicial)
function montarGrade(idElemento, filtro) {
  var el = document.getElementById(idElemento);
  if (!el) return;
  var lista = IMOVEIS.filter(function (im) {
    return filtro === "destaques" ? im.destaque === true : true;
  });
  var html = lista.map(cardHTML).join("");

  // Na inicial, o ultimo lugar da grade vira o card "Ver todos os imoveis".
  // Ele ocupa as vagas que sobram na ultima linha, para a grade nunca ficar com buraco.
  if (filtro === "destaques") {
    var n = lista.length;
    var sobra2 = 2 - (n % 2); // vagas livres na ultima linha com 2 colunas
    var sobra3 = 3 - (n % 3); // vagas livres na ultima linha com 3 colunas
    // Quando a ultima linha ja esta cheia, o card vira uma faixa baixa embaixo da grade
    var classes = "card card-ver-todos" + (sobra2 === 2 ? " faixa2" : "") + (sobra3 === 3 ? " faixa3" : "");
    html +=
      '<a href="vitrine.html" class="' + classes + '" style="--vagas2:' + sobra2 + ";--vagas3:" + sobra3 + '">' +
        '<span class="ver-todos-texto">Ver todos os imóveis</span>' +
        '<span class="ver-todos-seta" aria-hidden="true"><span class="seta-giro">' +
          // duas setas iguais, uma dourada e uma escura: no hover uma some e a outra
          // aparece (so opacidade), sem repintar o desenho enquanto ele gira
          '<svg class="seta-clara" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>' +
          '<svg class="seta-escura" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>' +
        "</span></span>" +
      "</a>";
  }
  el.innerHTML = html;
}

// Vitrine com filtro Todos / Comprar / Alugar.
// Abre ja filtrada com ?tipo=venda ou ?tipo=aluguel no endereco.
function cardVitrine(im) {
  var copia = Object.assign({}, im);
  // aluguel sempre com "/mes" no preco
  if (im.negocio === "aluguel" && !/\/\s*m[eê]s/i.test(im.preco)) copia.preco = im.preco + "/mês";
  var html = cardHTML(copia);
  var selo = '<span class="selo-negocio">' + (im.negocio === "aluguel" ? "Aluguel" : "Venda") + "</span>";
  return html.replace('<div class="card-foto">', '<div class="card-foto">' + selo);
}

function mostrarVitrine(tipo) {
  if (tipo !== "venda" && tipo !== "aluguel") tipo = "todos";
  var lista = IMOVEIS.filter(function (im) { return tipo === "todos" || im.negocio === tipo; });
  document.getElementById("lista-vitrine").innerHTML = lista.length
    ? lista.map(cardVitrine).join("")
    : '<p class="vitrine-vazia">Nenhum imóvel nesta categoria por enquanto.</p>';
  document.querySelectorAll(".filtro").forEach(function (b) {
    var ativo = b.getAttribute("data-tipo") === tipo;
    b.classList.toggle("ativo", ativo);
    b.setAttribute("aria-pressed", ativo ? "true" : "false");
  });
  var url = new URL(location.href);
  if (tipo === "todos") url.searchParams.delete("tipo"); else url.searchParams.set("tipo", tipo);
  history.replaceState(null, "", url);
}

function montarVitrine() {
  document.querySelectorAll(".filtro").forEach(function (b) {
    b.addEventListener("click", function () { mostrarVitrine(b.getAttribute("data-tipo")); });
  });
  mostrarVitrine(new URLSearchParams(location.search).get("tipo"));
}

var ICONES = {
  quarto: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18V7M3 14h18v4M21 14v-3a2 2 0 0 0-2-2h-8v5M7 11.5a1.5 1.5 0 1 0 0-.01"/></svg>',
  area: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="1"/><path d="M4 9h3M4 14h3M9 4v3M14 4v3"/></svg>',
  vaga: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 16V11l2-5h10l2 5v5M5 16h14M5 16v2M19 16v2M5 11h14"/><circle cx="8" cy="13.5" r=".6"/><circle cx="16" cy="13.5" r=".6"/></svg>',
  whats: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>'
};

// Monta a pagina do imovel (imovel.html?id=...)
function montarImovel(idElemento) {
  var el = document.getElementById(idElemento);
  if (!el) return;
  var id = new URLSearchParams(location.search).get("id");
  var im = IMOVEIS.filter(function (i) { return i.id === id; })[0];

  if (!im) {
    el.innerHTML = '<p style="padding:60px 0;text-align:center">Imóvel não encontrado. <a href="vitrine.html" style="color:var(--preco)">Ver todos os imóveis</a></p>';
    return;
  }

  document.title = im.titulo + " | Sodre Imóveis";

  var galeria = im.fotos.slice(0, 3).map(function (f, n) {
    return '<figure><img src="img/' + esc(f[0]) + '" alt="' + esc(f[1]) + '" class="foto-cobre"' + (n ? ' loading="lazy"' : "") + "></figure>";
  }).join("");

  var icones = [];
  if (im.quartos) icones.push("<span>" + ICONES.quarto + im.quartos + (im.quartos === 1 ? " quarto" : " quartos") + "</span>");
  icones.push("<span>" + ICONES.area + esc(im.area) + " m²</span>");
  if (im.vagas) icones.push("<span>" + ICONES.vaga + im.vagas + (im.vagas === 1 ? " vaga" : " vagas") + "</span>");

  var negocio = im.negocio === "aluguel" ? "PARA ALUGAR" : "À VENDA";

  el.innerHTML =
    '<div class="galeria">' + galeria + "</div>" +
    '<div class="etiqueta">' + negocio + " · " + esc(im.bairro.toUpperCase()) + "</div>" +
    "<h1>" + esc(im.titulo) + "</h1>" +
    '<div class="icones">' + icones.join("") + "</div>" +
    "<p>" + esc(im.texto) + "</p>" +
    (im.exemplo ? '<p class="nota-exemplo">Imóvel de exemplo, só para mostrar como a página vai ficar.</p>' : "") +
    '<div class="imovel-rodape">' +
      '<div class="preco">' + esc(im.preco) + "</div>" +
      '<a href="' + linkWhats("Olá! Quero agendar uma visita: " + im.titulo + " (" + im.bairro + ").") + '" class="botao botao-escuro" target="_blank" rel="noopener">' + ICONES.whats + "Agendar visita</a>" +
    "</div>";
}
