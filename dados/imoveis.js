/* ==========================================================
   COPIA DE RESERVA DA LISTA DE IMOVEIS (arquivo GERADO)
   ----------------------------------------------------------
   Vem da aba Site da planilha "Imobiliaria - Controle", por
   ferramentas/gerar-dados.js. Para mudar um imovel, mude a
   planilha e gere de novo. O site le a planilha publica direto;
   este arquivo so e usado se a planilha nao responder.
   - A Vitrine mostra todos; a inicial so os com destaque: true.
   - Fotos: img/imoveis/<ID>/ (capa.webp para o card, 1.webp...).
   ========================================================== */

var IMOVEIS = [
  {
    id: "IM-EX01",
    destaque: true,
    exemplo: true,
    negocio: "venda",
    tipo: "Casa",
    bairro: "Candeias",
    titulo: "Casa com varanda e jardim",
    quartos: 3,
    area: "180",
    vagas: 2,
    banheiros: 2,
    preco: "R$ 650.000",
    texto: "Casa térrea com varanda ampla, sala integrada à cozinha, suíte e um jardim bem cuidado. Rua tranquila em Candeias, perto de escolas, padarias e comércio.",
    card: "imoveis/IM-EX01/capa.webp",
    fotos: [
      ["imoveis/IM-EX01/1.webp","Fachada de casa amarela com varanda, portão e jardim"],
      ["imoveis/IM-EX01/2.webp","Sala de estar e jantar iluminada, com estante e mesa de madeira"],
      ["imoveis/IM-EX01/3.webp","Varanda com redes coloridas e vista para a vegetação"]
    ]
  },
  {
    id: "IM-EX02",
    destaque: true,
    exemplo: true,
    negocio: "venda",
    tipo: "Casa",
    bairro: "Boa Vista",
    titulo: "Casa com piscina e área gourmet",
    quartos: 4,
    area: "280",
    vagas: 3,
    banheiros: 3,
    preco: "R$ 1.200.000",
    texto: "Casa ampla com quatro quartos, piscina com deck de madeira, área gourmet coberta e jardim. Ideal para quem gosta de receber a família e os amigos.",
    card: "imoveis/IM-EX02/capa.webp",
    fotos: [
      ["imoveis/IM-EX02/1.webp","Casa com piscina, deck de madeira e jardim ao entardecer"],
      ["imoveis/IM-EX02/2.webp","Área da piscina com piso de pedra e varanda iluminada"],
      ["imoveis/IM-EX02/3.webp","Sala de estar clara com sofá e plantas"]
    ]
  },
  {
    id: "IM-EX03",
    destaque: true,
    exemplo: true,
    negocio: "venda",
    tipo: "Apartamento",
    bairro: "Centro",
    titulo: "Apartamento no Centro",
    quartos: 2,
    area: "75",
    vagas: 1,
    banheiros: 1,
    preco: "R$ 320.000",
    texto: "Apartamento claro e bem ventilado, com sala para dois ambientes e cozinha planejada. A poucos passos de tudo no Centro de Vitória da Conquista.",
    card: "imoveis/IM-EX03/capa.webp",
    fotos: [
      ["imoveis/IM-EX03/1.webp","Fachada de prédio residencial com varandas"],
      ["imoveis/IM-EX03/2.webp","Sala de estar com sofá, poltrona e cortinas claras"],
      ["imoveis/IM-EX03/3.webp","Quarto com cama de madeira e parede verde-clara"]
    ]
  },
  {
    id: "IM-EX04",
    destaque: false,
    exemplo: true,
    negocio: "venda",
    tipo: "Casa",
    bairro: "Ibirapuera",
    titulo: "Casa moderna com pergolado",
    quartos: 3,
    area: "220",
    vagas: 2,
    banheiros: 2,
    preco: "R$ 890.000",
    texto: "Casa de arquitetura moderna, com madeira, vidro e muito verde. Pergolado na entrada, sala com pé-direito alto e jardim tropical em volta.",
    card: "imoveis/IM-EX04/capa.webp",
    fotos: [
      ["imoveis/IM-EX04/1.webp","Fachada de casa moderna de madeira cercada por palmeiras"],
      ["imoveis/IM-EX04/2.webp","Entrada com pergolado de madeira e caminho no jardim"],
      ["imoveis/IM-EX04/3.webp","Sala com sofá verde, tapete e muitas plantas"]
    ]
  },
  {
    id: "IM-EX05",
    destaque: false,
    exemplo: true,
    negocio: "aluguel",
    tipo: "Apartamento",
    bairro: "Recreio",
    titulo: "Apartamento para alugar no Recreio",
    quartos: 2,
    area: "68",
    vagas: 1,
    banheiros: 1,
    preco: "R$ 1.800/mês",
    texto: "Apartamento pronto para morar, com cozinha planejada, quarto amplo e varanda. Prédio com portaria e perto de supermercados e faculdades.",
    card: "imoveis/IM-EX05/capa.webp",
    fotos: [
      ["imoveis/IM-EX05/1.webp","Prédio residencial com varandas e detalhes em vermelho"],
      ["imoveis/IM-EX05/2.webp","Cozinha planejada em madeira clara com mesa de vidro"],
      ["imoveis/IM-EX05/3.webp","Quarto moderno com cama de casal e poltrona"]
    ]
  },
  {
    id: "IM-EX06",
    destaque: false,
    exemplo: true,
    negocio: "venda",
    tipo: "Lote",
    bairro: "chacreamento",
    titulo: "Lote em chacreamento",
    quartos: null,
    area: "1.000",
    vagas: null,
    banheiros: null,
    preco: "R$ 80.000",
    texto: "Lote plano de 1.000 m² em chacreamento tranquilo, ideal para construir uma casa de campo ou chácara de fim de semana.",
    card: "imoveis/IM-EX06/capa.webp",
    fotos: [
      ["imoveis/IM-EX06/1.webp","Vista aérea de terrenos e chácaras na zona rural"],
      ["imoveis/IM-EX06/2.webp","Paisagem rural com lago, árvores e casa ao fundo"],
      ["imoveis/IM-EX06/3.webp","Vista aérea de açudes cercados por pasto verde"]
    ]
  },
  {
    id: "IM-EX07",
    destaque: false,
    exemplo: true,
    negocio: "aluguel",
    tipo: "Casa",
    bairro: "Felícia",
    titulo: "Casa para alugar na Felícia",
    quartos: 3,
    area: "150",
    vagas: 2,
    banheiros: 2,
    preco: "R$ 2.500/mês",
    texto: "Casa térrea com três quartos, sendo uma suíte, sala ampla, varanda e garagem para dois carros. Rua residencial tranquila, perto de escolas e comércio.",
    card: "imoveis/IM-EX07/capa.webp",
    fotos: [
      ["imoveis/IM-EX07/1.webp","Varanda com redes coloridas e vista para a vegetação"],
      ["imoveis/IM-EX07/2.webp","Sala de estar e jantar iluminada, com estante e mesa de madeira"],
      ["imoveis/IM-EX07/3.webp","Fachada de casa amarela com varanda, portão e jardim"]
    ]
  },
  {
    id: "IM-EX08",
    destaque: false,
    exemplo: true,
    negocio: "aluguel",
    tipo: "Apartamento",
    bairro: "Alto Maron",
    titulo: "Apartamento compacto para alugar no Alto Maron",
    quartos: 1,
    area: "45",
    vagas: 1,
    banheiros: 1,
    preco: "R$ 1.100/mês",
    texto: "Apartamento compacto e bem iluminado, com um quarto, sala integrada à cozinha e uma vaga de garagem. Ótimo para quem mora sozinho ou estuda na cidade.",
    card: "imoveis/IM-EX08/capa.webp",
    fotos: [
      ["imoveis/IM-EX08/1.webp","Quarto com cama de madeira e parede verde-clara"],
      ["imoveis/IM-EX08/2.webp","Sala de estar com sofá, poltrona e cortinas claras"],
      ["imoveis/IM-EX08/3.webp","Fachada de prédio residencial com varandas"]
    ]
  },
  {
    id: "IM-001",
    destaque: true,
    exemplo: false,
    negocio: "venda",
    tipo: "Casa",
    bairro: "Recreio",
    titulo: "Casa com 3 quartos e suíte no Recreio",
    quartos: 3,
    area: "140",
    vagas: 2,
    banheiros: 2,
    preco: "R$ 480.000",
    texto: "Casa com 3 quartos, sendo 1 suíte, 2 banheiros e garagem coberta para 2 carros. Sala ampla com lareira, cozinha reformada e quintal nos fundos. São 140 m² construídos num terreno de 300 m² (10x30). Documentação em dia e imóvel desocupado, pronto pra morar. Visitas com agendamento.",
    card: "imoveis/IM-001/capa.webp",
    fotos: [
      ["imoveis/IM-001/1.webp","Sala ampla com lareira, sofá de canto e piso de madeira"],
      ["imoveis/IM-001/2.webp","Cozinha reformada com armários brancos"],
      ["imoveis/IM-001/3.webp","Quarto com cama de casal e janela ampla"],
      ["imoveis/IM-001/4.webp","Banheiro com azulejos verdes e cinza, box e banheira"]
    ]
  }
];
