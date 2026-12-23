# Site da imobiliaria - Vault

Arquivo de planejamento do site. Tudo aqui e plano, nada foi construido ainda.
Quando o site estiver pronto, este arquivo pode ser mudado ou apagado.

Ultima atualizacao: 2026-12-18 (noite)

---

## 1. Decisoes tomadas

- **Visual escolhido:** o primeiro desenho de 17/12. Chique e moderno, preto com dourado.
  - O escritorio ja costuma usar preto com dourado, entao o site combina com a empresa.
- **Telas do primeiro desenho:**
  - **Pagina inicial:** fundo escuro, detalhes dourados, foto grande de um imovel, titulo em letra serifada, botoes "Ver imoveis" e "Falar no WhatsApp".
  - **Vitrine:** fundo creme claro, cards de imovel com foto, bairro, quartos, area e preco.
  - **Pagina do imovel:** fotos em grade, detalhes (quartos, area, vagas), texto curto, preco e botao escuro de WhatsApp "Agendar visita".
- **Vitrine puxa da planilha** "Imobiliaria - Controle": cadastrou o imovel, ele aparece no site sem retrabalho.
- **Botao de WhatsApp** em cada imovel, porque e por la que o cliente fala.
- **Celular e computador (17/12):** o site tem que ficar muito bem feito nos dois.
  - Celular: uma coluna, cards um embaixo do outro, foto grande do imovel em cima e as pequenas embaixo, botoes grandes de largura total, texto legivel sem zoom, menu que cabe na tela.
  - Computador: vitrine em 2 a 3 colunas, conteudo centralizado com largura maxima, foto grande do imovel ao lado das pequenas.
  - Feito com CSS "mobile first" (pontos de quebra em 768px e 1100px). Conferir sempre em 375px, 768px e 1280px.
- **Imoveis em destaque na inicial (17/12):** abaixo da capa, secao "Imoveis em destaque" com 3 imoveis (1 coluna no celular, 3 no computador) e botao "Ver todos os imoveis" para a vitrine.
  - Todos os imoveis ficam num arquivo so: `dados/imoveis.js`. A vitrine mostra todos; a inicial mostra so os que tem `destaque: true`.
  - Para trocar um destaque: mudar `true`/`false` nesse arquivo.
  - **Card "Ver todos os imoveis" (17/12):** o botao que ficava embaixo da secao virou o ultimo card da grade. Os cards de imovel ficam todos do mesmo tamanho, e o card "Ver todos" (escuro, borda dourada, seta) ocupa as vagas que sobram na ultima linha, levando para a vitrine. Assim a grade nunca fica com buraco, com qualquer numero de destaques. No celular ele aparece no fim da lista.
    - Ajuste (18/12): texto e seta no meio do card, borda dourada visivel. Quando a ultima linha ja esta cheia (ex.: 3 destaques em 3 colunas), ele vira uma faixa baixa embaixo da grade. Colunas: 1 no celular, 2 de 768px a 1099px, 3 a partir de 1100px.
  - A pagina de cada imovel e uma so (`imovel.html?id=...`), montada a partir da lista. Os enderecos antigos `imovel-1/2/3.html` so redirecionam para ela.
  - Quando a planilha "Imobiliaria - Controle" estiver pronta, a ideia e ela gerar esse mesmo arquivo. (Feito em 18/12, ver "Site puxando da planilha".)
- **Vitrine com venda e aluguel separados (18/12):** botoes Todos, Comprar e Alugar no topo da vitrine, que filtram na hora. Cada card tem a etiqueta "Venda" ou "Aluguel", e o aluguel mostra o preco com "/mes". O filtro usa o campo `negocio` ("venda" ou "aluguel") de `dados/imoveis.js`. Links prontos: `vitrine.html?tipo=venda` e `vitrine.html?tipo=aluguel` abrem ja filtrados. Aprovado pelo Dan depois de ver uma pagina de teste.
- **Comprar e Alugar na capa e no menu (18/12):** a capa tem os botoes "Comprar" e "Alugar" (abrem a vitrine ja filtrada) no lugar de "Ver imoveis", ao lado de "Falar no WhatsApp". No menu de todas as paginas, "Imoveis" virou "Comprar" e "Alugar". Motivo: quem chega na capa ja escolhe o que procura.
- **Capa principal (17/12):** a capa da pergunta virou a principal (`index.html`). Titulo e texto centralizados ("centralizado fica melhor... mantem uma certa harmonia"). Logo abaixo, a secao "O que voce procura?", magra na vertical, com Comprar e Alugar em cartoes e "Falar no WhatsApp" discreto; depois os destaques. Movimento ao rolar: os blocos aparecem e crescem, e encolhem de novo ao sair da tela. Respeita quem deixa o aparelho com menos movimento. As capas de teste (centralizada e pergunta) foram apagadas; o historico do Git guarda.
  - Botoes em estilo classico: letra menor, maiusculas, espaco entre letras, cantos quase retos.
  - **Foto da capa (18/12):** cantos arredondados iguais aos cards (8px), e deve continuar assim quando virar video. Foto, titulo e frase aparecem sempre juntos na primeira tela, em qualquer proporcao de navegador: o texto fica do tamanho dele e a foto diminui para caber (cortando as bordas, sem distorcer). Em telas baixas os espacos diminuem. So numa tela larguissima e muito baixa o texto pode ficar para baixo (excecao aceita pelo Dan).
  - **Quadrado "Ver todos os imoveis":** quando fica ao lado dos imoveis, ocupa 62% do cartao vizinho (proporcao aurea), centralizado na vaga com respiro em volta, em creme e branco com moldura dourada fina, o total de imoveis em cima e a seta num circulo escuro. A forma de faixa embaixo (tela larga) fica igual. As duas formas podem ser diferentes, desde que parecam o mesmo botao.
    - **Ajuste (18/12, pedido da irma do Dan):** letra de "Ver todos os imoveis" e do total maiores; a seta agora e desenhada, fica no centro exato da bolinha e esta um pouco mais grossa (Dan: no hover ela ficava "um cabelinho"). Feito na capa oficial e na capa de teste.
    - **Destaques da capa com o saltinho da vitrine (18/12, pedido do Dan):** os cards de imovel da capa sobem um pouquinho no hover, igual aos da vitrine (mesma regra, 0.2s). O quadrado/faixa "Ver todos" ficou como estava (Dan gosta dele assim). Nas duas capas.
    - **Seta do "Ver todos" no hover (18/12, ideia do Dan, em teste):** a seta nao vai mais para o lado; gira devagar ate apontar para cima, para combinar com a moldura que se abre (sensacao de "entrar"). Vale no quadrado e na faixa, nas duas capas. Dan quis testar assim, sem a diagonal.
      - **Giro liso (18/12):** o giro estava tremido porque a seta era redesenhada a cada quadro (cor e traco mudando junto com o giro). Agora so uma caixinha gira, em camada propria, em 0.6s com curva suave; a troca de cor e feita com duas setas e uma bolinha dourada por opacidade. Traco fixo.
      - **Mais amanteigado (18/12, Dan gostou do giro):** giro, esmaecer da cor e moldura que se abre agora juntos, em 0.8s, com comeco e fim bem macios.
      - **Sem anel escuro (18/12):** a bolinha dourada era uma camada por cima da escura, e a borda da escura vazava como um anel. Agora a propria bolinha troca de cor; a seta continua girando na camada dela.
      - **Moldura lisa (18/12):** a moldura fina tremia ao crescer porque mudava de tamanho de verdade a cada quadro (o navegador arredondava os pixels). Agora ela cresce so com escala (97% para 100%), em camada propria, e o dourado aparece por opacidade, no mesmo tempo e curva do giro (0.8s). Visual final igual.
- **Vitrine oficial (18/12):** a antiga pagina de teste `vitrine-1.html` virou a `vitrine.html` oficial (pilula Todos/Comprar/Alugar que desliza, painel Filtrar com Preco em barra, Quartos, Bairro e Mais filtros, troca dos imoveis com fade). A vitrine antiga, com os botoes simples, ficou so no historico do Git. As paginas de teste `vitrine-2` e `vitrine-3` foram apagadas (Dan aprovou em 18/12); o historico do Git guarda.
- **Filtros da vitrine (teste encerrado: venceu a 1, 17-18/12):** tres paginas de teste, nao linkadas: `vitrine-1.html` (pilula Todos/Comprar/Alugar e "Filtrar" que abre um painel), `vitrine-2.html` (barra de busca estilo reserva de hotel) e `vitrine-3.html` (abas com sublinhado dourado e etiquetas Preco, Bairro, Quartos, Mais). Filtros: faixa de preco, bairro, quartos, vagas, area e tipo. O Dan escolhe uma; depois apagar as outras e o `js/filtros-teste.js` / `css/filtros-teste.css` viram parte do site.
  - **Vitrine 1 e a preferida (18/12):** "gostei da opcao um muito mais do que o resto". Ajustes: o destaque dourado da pilula Todos/Comprar/Alugar desliza de uma opcao para a outra; o Preco virou uma barra com dois pinos (minimo e maximo, que andam em passos) mais dois campos para digitar, ligados entre si; a barra muda entre compra (ate R$ 2 mi ou mais) e aluguel (ate R$ 5 mil/mes ou mais). Bairro fica como esta por enquanto (talvez uma lista suspensa depois). Ainda nao virou a vitrine principal; a 2 e a 3 continuam.
  - **Painel Filtrar da vitrine 1 (18/12, depois):** deslize da pilula mais fluido (so anda para o lado, sem travar). No Preco, em vez de duas barras repetidas, uma pilula Comprar | Alugar escolhe qual barra mexer; cada lado guarda o seu valor e, na aba Todos, valem as duas faixas juntas. Na aba Comprar ou Alugar aparece so a barra daquela aba. Quartos saiu de "Mais filtros" e fica a vista, logo abaixo do Preco e acima do Bairro ("quartos e super importante"). Ordem: Preco, Quartos, Bairro, Mais filtros (vagas, area, tipo).
  - **Troca dos imoveis com movimento (18/12):** quando a lista muda (pilula ou filtros), os cards que saem somem devagar e os novos aparecem no lugar, so com fade (sem subir nem encolher, decisao do Dan), e os que ficam deslizam ate o novo lugar. O deslize lateral dos que ficam ao trocar de Todos para Comprar sera discutido depois. A troca comeca quase junto com o clique e leva cerca de 0,85 s, com a mesma curva macia da pilula. Onde um card novo cai no lugar de um velho, o novo ja fica inteiro por baixo e so o velho some por cima, como uma foto passando para a outra, sem o fundo creme piscar. Onde so sobra card velho, ele some mais devagar; onde so entra card novo, ele aparece com fade.
- **Versao dos arquivos contra cache (18/12):** o Dan via a versao antiga mesmo apertando F5, porque o navegador guardava os arquivos velhos. Agora as paginas chamam `dados/imoveis.js?v=20261218a`, `js/site.js?v=...` e `css/estilo.css?v=...`. A cada mudanca em `dados/`, `js/` ou `css/`, trocar essa versao em todas as paginas (regra tambem no `CLAUDE.md`).
- **Teste: texto acima da foto (18/12):** a pedido da irma do Dan, `capa-texto-acima.html` (nao linkada) mostra a capa com o titulo e a frase ANTES da foto (em cima dela na pagina, nao sobrepostos). Os tres continuam juntos na primeira tela; a foto diminui para caber. O resto e igual a inicial. O Dan prefere o texto embaixo da foto (capa atual); e so para comparar.
- **Site puxando da planilha (18/12, pedido do Dan, ainda NAO publicado):** a estrutura final ficou pronta no ramo `planilha-no-site` do GitHub (o site no ar continua igual ate o Dan aprovar).
  - Os 8 imoveis de exemplo viraram linhas 2 a 9 da aba Imoveis, com os codigos IM-EX01 a IM-EX08, dono, telefone e endereco falsos (marcados TESTE) e uma pasta no Drive para cada um. Os imoveis reais comecam no IM-001.
  - A aba Imoveis ganhou 5 colunas no fim: Vagas, Titulo do anuncio, Texto do anuncio, Destaque no site (Sim/Nao) e Fotos do site (a descricao de cada foto, separadas por " | ").
  - A aba Site mostra so o que pode ser publico, por formula: ID, Venda ou aluguel, Tipo, Bairro, Quartos, Area, Preco, Vagas, Titulo, Texto, Destaque e Fotos. So entram imoveis com Status "Disponivel". Dono, telefone, endereco, pasta e observacoes nunca aparecem nela.
  - Fotos de cada imovel no repositorio: `img/imoveis/<codigo>/`, com `capa.webp` (foto do card) e `1.webp`, `2.webp`, `3.webp` na ordem das descricoes. Caminho final de uma foto: Fotos originais (Drive) > Fotos tratadas (Drive) > WebP no repositorio.
  - `ferramentas/gerar-dados.js` le a aba Site baixada como CSV e escreve `dados/imoveis.js`. O visual e as animacoes nao mudaram: o site le o mesmo arquivo de antes. Conferido: os 8 imoveis saem iguais aos antigos, com as mesmas fotos.
  - Os enderecos antigos `imovel-1/2/3.html` agora levam para IM-EX01, IM-EX03 e IM-EX06.
  - Selo EXEMPLO: aparece sozinho em todo codigo que comeca com IM-EX.
  - **Teste de leitura direta (18/12, Dan: "Vamos fazer um teste assim"):** criada a planilha separada "Imobiliaria - Site publico" (na pasta Imobiliaria), que puxa so a aba Site da principal por IMPORTRANGE. A pagina de teste `vitrine-planilha.html` (nao linkada, nao indexada) monta a vitrine lendo essa planilha, com o mesmo visual e o fade dos cartoes; se a planilha nao responder, mostra um aviso. As paginas oficiais nao mudaram.
    - Falta: o Dan clicar em "Permitir acesso" na planilha nova (primeira vez); depois, com o sim do Dan, abrir so ela para "qualquer pessoa com o link pode ver" e pôr a pagina de teste no ar. A planilha principal continua fechada (so o dono).
  - Falta decidir como a aba Site chega ao site: (a) um Claude baixa a aba e atualiza o arquivo no GitHub, sem link publico da planilha; ou (b) o Dan publica so a aba Site na web e o site le direto dela. Sugestao do Claude: (a).
- **Site oficial lendo a planilha (18/12, Dan aprovou o teste: "faz tudo de forma oficial"):** a capa (destaques), a vitrine e a pagina de cada imovel leem a planilha publica "Imobiliaria - Site publico", que puxa sozinha a aba Site da principal. Cadastrou na aba Imoveis com Status "Disponivel": aparece no site sem mexer no codigo; "Destaque no site" = Sim leva para a capa.
  - A planilha publica so pode ser vista (qualquer pessoa com o link). A principal continua so com o dono. Nome, telefone e endereco do dono nunca chegam ao site.
  - Os cartoes aparecem com o fade de sempre quando a lista chega (menos de um segundo, em geral); a pagina do imovel aparece com fade suave.
  - Se a planilha nao responder, o site usa a copia `dados/imoveis.js` (gerada por `ferramentas/gerar-dados.js`). Ela so precisa ser atualizada de vez em quando.
  - Fotos continuam no repositorio, em `img/imoveis/<codigo>/` (capa.webp e 1, 2, 3...). Imovel novo: subir as fotos nessa pasta com o codigo dele.
  - A pagina de teste `vitrine-planilha.html` foi apagada.
- **Quantas fotos quiser + carrossel (20/12, pedido do Dan):** a pagina do imovel continua mostrando 3 fotos (a grande e duas pequenas). Se o imovel tiver mais, a pequena de baixo a direita ganha um selo discreto no canto inferior direito, fundo preto translucido, com "+N" (quantas fotos a mais). Clicar em qualquer foto abre um carrossel em tela cheia com todas as fotos, comecando na clicada: setas douradas, X para fechar, tecla Esc e setas do teclado, deslizar o dedo no celular, legenda e contador ("2 / 4"). As fotos trocam com um fade lento (0,9 s), e o carrossel abre e fecha com fade. Fundo do carrossel translucido (preto a 80% com leve desfoque), deixando ver a pagina de tras: o Dan gostou dessa textura (20/12).
  - Planilha: a coluna "Fotos do site" tem uma descricao por foto, quantas forem, separadas por " | ". No repositorio: `img/imoveis/<codigo>/capa.webp` (cartao) e `1.webp`, `2.webp`, `3.webp`, `4.webp`... na mesma ordem.
  - Teste: a casa do Recreio (IM-001) ganhou a foto do banheiro como 4a e mostra "+1".
- **Banheiros na pagina do imovel (20/12, pedido do Dan: "a galera se importa muito"):** a pagina do imovel mostra quartos, banheiros, area e vagas, no mesmo estilo de icone dourado. Vem da coluna "Banheiros" (no fim da aba Imoveis, coluna S), que passa pela aba Site e pela planilha publica. Se a coluna estiver vazia (ex.: lote), o item some. Os exemplos IM-EX ganharam numeros de exemplo; a casa do Recreio tem 2. Os cartoes da vitrine continuam so com quartos e area.
- **Vitrine no celular (22/12, Dan viu o botao Filtrar saindo pela direita da tela):** a pilula Todos/Comprar/Alugar ficava larga demais e empurrava o Filtrar para fora em qualquer celular. Agora, em telas de ate 480 px, a pilula ocupa o espaco que sobra e o Filtrar fica sempre dentro da tela (se um dia faltar espaco, ele desce para a linha de baixo em vez de sair). Abaixo de 375 px o Filtrar mostra so o icone. Os campos de preco do painel tambem cabem inteiros em 320 px. Conferido em 320, 360, 375, 390 e 414 px, com o painel aberto e com o numero de filtros ativos. O computador nao mudou.
- **Fotos de exemplo (17/12):** fotos gratuitas do Pexels em `img/`, em WebP, com creditos em `img/CREDITOS.md`. Trocar pelas fotos reais quando chegarem.

## 2. Hospedagem (em aberto)

| Opcao | Custo | Visual | Observacao |
|---|---|---|---|
| Site feito sob medida + GitHub Pages ou Cloudflare Pages | Gratis (so o dominio) | Igual ao primeiro desenho | Mexer depois pede um pouco de codigo; o Claude Code ajuda |
| Google Sites | Gratis (so o dominio) | Mais simples, faixas e fontes limitadas | Vitrine montada a mao ou embutida com cara de tabela |
| Framer | Cerca de US$ 10/mes no plano Basic | Bonito | Plano gratis nao serve para uso comercial |

- **Preferencia do Dan:** barato e, se possivel, fora do Google.
- **Sugestao do Claude:** site sob medida no GitHub Pages ou Cloudflare Pages. Ainda nao decidido.

## 3. Dominio

- O escritorio talvez ja tenha um dominio. Dan precisa conferir.
- Se nao tiver: registro.br, cerca de R$ 40 por ano (conferir o preco na hora).

## 4. Fotos

- As fotos ficam junto com o site, no proprio repositorio.
- Limite de cerca de 1 GB por site, o que sobra para uma imobiliaria pequena.
- Nunca subir foto pesada direto do celular.
- Formato **WebP**, com cerca de 1920 px de largura, para ficar nitida em tela Full HD (cerca de 300 KB por foto).
- Uma versao um pouco maior para monitor 2K; o navegador escolhe sozinho qual mostrar.
- A compressao pode ser automatica, pelo Gemini ou por um script.

## 5. Pendencias

- [ ] Dan trazer o logo (pode haver um rebranding do logo).
- [ ] Conferir se o escritorio ja tem dominio.
- [ ] Decidir a hospedagem.
- [ ] Ter imoveis reais na planilha (primeiro imovel de teste vem do pai do Dan).
- [x] Site lendo da planilha, no ar (18/12).
- [x] Apagar os 8 exemplos (linhas, pastas IM-EX e fotos) quando entrarem imoveis reais. Feito em 23/12, junto com a casa inventada do Recreio (IM-001).

## 6. Ideias soltas

- (adicionar aqui as ideias que forem surgindo)

- **Fim dos imoveis falsos (23/12, pedido do Dan: "tira todas as falsas da lista, vamo comecar a organizar as coisas de verdade"):** sairam da planilha os 8 exemplos (IM-EX01 a IM-EX08) e a casa inventada do Recreio (IM-001); as fotos deles foram apagadas do site. A casa real do Conquista Park (IM-002) entra quando for publicada. Com a lista vazia, a capa e a vitrine mostram "Novos imoveis em breve." e a pagina de um imovel que nao existe mais diz "Imovel nao encontrado". A copia de reserva (dados/imoveis.js) ficou vazia, entao nada falso volta se a planilha falhar. Os enderecos antigos imovel-1/2/3.html levam para a vitrine.

- **Secao de contato e redes (23/12, pedido do Dan, EM TESTE):** pagina de teste `contato-teste.html` (copia da capa, fora do ar oficial, sem links para ela). A secao fica no fim da capa, escura com dourado: rotulo "FALE COM A GENTE", titulo "Vamos conversar?", botao dourado "Falar no WhatsApp", tres cartoes (WhatsApp, E-mail, Endereco), "Siga no Instagram" com o icone, a linha de horario (seg a sex 8h-18h, sab ate 14h) e um rodape com a marca. Itens escolhidos pelo Dan: e-mail, WhatsApp, Instagram e endereco. Os dados ainda nao existem: aparecem como "A preencher" so no teste. Nesta pagina, "Contato" no menu desce ate a secao. Quando aprovado e com os dados, entra na capa oficial (e o rodape pode ir para todas as paginas). O telefone da planilha e de proprietario: nunca vai para o site.
  - **Pausado (23/12, Dan: "vamo pausar isso tambem por enquanto"):** a pagina de teste fica como esta e nada vai para a capa oficial ate ele retomar. Prioridade dele agora: trazer imoveis para o portfolio e decidir nome, logo e dominio.

- **WhatsApp oficial no site (23/12, numero confirmado pelo Dan):** (77) 99938-4949, no link fica 5577999384949. Trocado o numero de exemplo (5500000000000) em todos os botoes e links de WhatsApp: menu "Contato" e "Falar no WhatsApp" da capa, menu da vitrine e da pagina do imovel, e o botao "Agendar visita" de cada imovel (vem do js/site.js). Tambem nas paginas de teste (capa-texto-acima e contato-teste, onde o cartao WhatsApp ja mostra o numero). Nao sobrou nenhum numero de exemplo no site. A secao de contato continua pausada.

- **Primeiro imovel real no ar (23/12, Dan: "pode publicar ja"):** IM-001 (era IM-002 ate 23/12), casa no Residencial Conquista Park (Primavera), venda, R$ 380.000, 2 quartos, 2 vagas, 13 fotos aprovadas pelo Dan (capa = fachada). Pagina: imovel.html?id=IM-001. Destaque no site = Sim desde 23/12 (Dan: "Sim, poe na capa"), entao ela aparece na capa. O quadrado "Ver todos" diz "1 IMOVEL" no singular quando ha um so. Area e banheiros ainda vazios: ficam escondidos (corrigido o card, que mostrava "m²" sozinho). Nome e telefone da dona nunca saem da planilha principal. A autorizacao da dona e o CRECI ficaram com o pai do Dan e entram depois.
- **Nome do condominio no card (23/12, pedido do Dan):** coluna nova "Condominio" no fim da aba Imoveis (coluna T), passada pela aba Site (coluna N) e pela planilha publica. Com condominio, o card mostra tipo + condominio ("Casa Conquista Park"); sem, continua tipo + bairro ("Casa, Primavera"). O bairro segue na planilha, para o filtro e a pagina do imovel.

- **Setas das fotos no celular (23/12, pedido do Dan):** no celular, a seta tocada ficava presa na cor creme (era o efeito de passar o mouse, que no toque fica preso). Agora esse efeito so existe em aparelho com mouse. No toque, as setas e o "fechar" tem um circulo menor e quase transparente (o botao continua com 44px para o dedo), a seta tem uma sombra leve para aparecer em foto clara, e ao tocar o circulo acende rapidinho e volta sozinho. No computador nada mudou. Trocar de foto deslizando o dedo ja existia.
- **Fachada retocada da casa Conquista Park (23/12):** o Dan retocou a foto da fachada (ceu azul, luz melhor; a casa nao mudou) e ela substituiu a capa e a foto 1. As fotos agora levam ?v= no endereco, para o navegador buscar a nova quando uma foto e trocada com o mesmo nome.

- **Codigo da casa Conquista Park virou IM-001 (23/12, Dan: "Ele e o primeiro"):** era IM-002 porque o IM-001 tinha sido a casa inventada do teste. Fotos em img/imoveis/IM-001/, pagina imovel.html?id=IM-001. O endereco antigo (id=IM-002) deixou de funcionar; ninguem tinha recebido.

