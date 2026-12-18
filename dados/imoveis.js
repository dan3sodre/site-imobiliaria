/* ==========================================================
   LISTA DE IMOVEIS DO SITE  (o unico lugar para editar imoveis)
   ----------------------------------------------------------
   - A Vitrine mostra TODOS os imoveis desta lista, na ordem.
   - A pagina inicial mostra so os que tem  destaque: true
     (o ideal e deixar 3 com true, para fechar a grade).
   - Para trocar um destaque: mude true <-> false. So isso.

   Campos de cada imovel:
     id        nome curto, sem acento e sem espaco (vira o endereco
               da pagina: imovel.html?id=...)
     destaque  true = aparece na pagina inicial; false = nao aparece
     exemplo   true = imovel de exemplo (mostra o selo EXEMPLO)
     negocio   "venda" ou "aluguel"
     tipo      "Casa", "Apartamento", "Lote"...
     bairro    bairro ou regiao
     titulo    titulo da pagina do imovel
     quartos   numero, ou null se nao tiver (ex: lote)
     area      area em m2 (texto)
     vagas     numero, ou null
     preco     texto do preco
     texto     descricao curta
     fotos     lista de fotos: a primeira e a grande; ela tambem
               vai no card. Cada foto: [arquivo, descricao (alt)]
     card      (opcional) foto menor so para o card
   ========================================================== */

var IMOVEIS = [
  {
    id: "casa-candeias",
    destaque: true,
    exemplo: true,
    negocio: "venda",
    tipo: "Casa",
    bairro: "Candeias",
    titulo: "Casa com varanda e jardim",
    quartos: 3,
    area: "180",
    vagas: 2,
    preco: "R$ 650.000",
    texto: "Casa térrea com varanda ampla, sala integrada à cozinha, suíte e um jardim bem cuidado. Rua tranquila em Candeias, perto de escolas, padarias e comércio.",
    card: "card-casa.webp",
    fotos: [
      ["casa-fachada.webp", "Fachada de casa amarela com varanda, portão e jardim"],
      ["casa-sala.webp", "Sala de estar e jantar iluminada, com estante e mesa de madeira"],
      ["casa-varanda.webp", "Varanda com redes coloridas e vista para a vegetação"]
    ]
  },
  {
    id: "casa-piscina-boa-vista",
    destaque: true,
    exemplo: true,
    negocio: "venda",
    tipo: "Casa",
    bairro: "Boa Vista",
    titulo: "Casa com piscina e área gourmet",
    quartos: 4,
    area: "280",
    vagas: 3,
    preco: "R$ 1.200.000",
    texto: "Casa ampla com quatro quartos, piscina com deck de madeira, área gourmet coberta e jardim. Ideal para quem gosta de receber a família e os amigos.",
    card: "card-piscina.webp",
    fotos: [
      ["piscina-fachada.webp", "Casa com piscina, deck de madeira e jardim ao entardecer"],
      ["piscina-area.webp", "Área da piscina com piso de pedra e varanda iluminada"],
      ["piscina-sala.webp", "Sala de estar clara com sofá e plantas"]
    ]
  },
  {
    id: "apartamento-centro",
    destaque: true,
    exemplo: true,
    negocio: "venda",
    tipo: "Apartamento",
    bairro: "Centro",
    titulo: "Apartamento no Centro",
    quartos: 2,
    area: "75",
    vagas: 1,
    preco: "R$ 320.000",
    texto: "Apartamento claro e bem ventilado, com sala para dois ambientes e cozinha planejada. A poucos passos de tudo no Centro de Vitória da Conquista.",
    card: "card-apartamento.webp",
    fotos: [
      ["apartamento-fachada.webp", "Fachada de prédio residencial com varandas"],
      ["apartamento-sala.webp", "Sala de estar com sofá, poltrona e cortinas claras"],
      ["apartamento-quarto.webp", "Quarto com cama de madeira e parede verde-clara"]
    ]
  },
  {
    id: "casa-moderna-ibirapuera",
    destaque: false,
    exemplo: true,
    negocio: "venda",
    tipo: "Casa",
    bairro: "Ibirapuera",
    titulo: "Casa moderna com pergolado",
    quartos: 3,
    area: "220",
    vagas: 2,
    preco: "R$ 890.000",
    texto: "Casa de arquitetura moderna, com madeira, vidro e muito verde. Pergolado na entrada, sala com pé-direito alto e jardim tropical em volta.",
    card: "card-moderna.webp",
    fotos: [
      ["moderna-fachada.webp", "Fachada de casa moderna de madeira cercada por palmeiras"],
      ["moderna-pergolado.webp", "Entrada com pergolado de madeira e caminho no jardim"],
      ["moderna-sala.webp", "Sala com sofá verde, tapete e muitas plantas"]
    ]
  },
  {
    id: "apartamento-aluguel-recreio",
    destaque: false,
    exemplo: true,
    negocio: "aluguel",
    tipo: "Apartamento",
    bairro: "Recreio",
    titulo: "Apartamento para alugar no Recreio",
    quartos: 2,
    area: "68",
    vagas: 1,
    preco: "R$ 1.800/mês",
    texto: "Apartamento pronto para morar, com cozinha planejada, quarto amplo e varanda. Prédio com portaria e perto de supermercados e faculdades.",
    card: "card-aluguel.webp",
    fotos: [
      ["aluguel-fachada.webp", "Prédio residencial com varandas e detalhes em vermelho"],
      ["aluguel-cozinha.webp", "Cozinha planejada em madeira clara com mesa de vidro"],
      ["aluguel-quarto.webp", "Quarto moderno com cama de casal e poltrona"]
    ]
  },
  {
    id: "lote-chacreamento",
    destaque: false,
    exemplo: true,
    negocio: "venda",
    tipo: "Lote",
    bairro: "chacreamento",
    titulo: "Lote em chacreamento",
    quartos: null,
    area: "1.000",
    vagas: null,
    preco: "R$ 80.000",
    texto: "Lote plano de 1.000 m² em chacreamento tranquilo, ideal para construir uma casa de campo ou chácara de fim de semana.",
    card: "card-lote.webp",
    fotos: [
      ["lote-vista-aerea.webp", "Vista aérea de terrenos e chácaras na zona rural"],
      ["lote-paisagem.webp", "Paisagem rural com lago, árvores e casa ao fundo"],
      ["lote-acude.webp", "Vista aérea de açudes cercados por pasto verde"]
    ]
  },
  {
    id: "casa-aluguel-felicia",
    destaque: false,
    exemplo: true,
    negocio: "aluguel",
    tipo: "Casa",
    bairro: "Felícia",
    titulo: "Casa para alugar na Felícia",
    quartos: 3,
    area: "150",
    vagas: 2,
    preco: "R$ 2.500/mês",
    texto: "Casa térrea com três quartos, sendo uma suíte, sala ampla, varanda e garagem para dois carros. Rua residencial tranquila, perto de escolas e comércio.",
    card: "casa-varanda.webp",
    fotos: [
      ["casa-varanda.webp", "Varanda com redes coloridas e vista para a vegetação"],
      ["casa-sala.webp", "Sala de estar e jantar iluminada, com estante e mesa de madeira"],
      ["casa-fachada.webp", "Fachada de casa amarela com varanda, portão e jardim"]
    ]
  },
  {
    id: "apartamento-aluguel-alto-maron",
    destaque: false,
    exemplo: true,
    negocio: "aluguel",
    tipo: "Apartamento",
    bairro: "Alto Maron",
    titulo: "Apartamento compacto para alugar no Alto Maron",
    quartos: 1,
    area: "45",
    vagas: 1,
    preco: "R$ 1.100/mês",
    texto: "Apartamento compacto e bem iluminado, com um quarto, sala integrada à cozinha e uma vaga de garagem. Ótimo para quem mora sozinho ou estuda na cidade.",
    card: "apartamento-quarto.webp",
    fotos: [
      ["apartamento-quarto.webp", "Quarto com cama de madeira e parede verde-clara"],
      ["apartamento-sala.webp", "Sala de estar com sofá, poltrona e cortinas claras"],
      ["apartamento-fachada.webp", "Fachada de prédio residencial com varandas"]
    ]
  }
];
