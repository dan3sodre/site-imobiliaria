# Instrucoes para o Claude Code - Site da imobiliaria

## Quem sou eu
- Sou o Dan. Sou iniciante em Git, GitHub e desenvolvimento web.
- Uso Linux (Omarchy, baseado em Arch). Tenho o lazygit no terminal.
- Sou muito visual: preciso ver as coisas para entender.
- Fale comigo sempre em portugues.

## Como trabalhar comigo
- Um passo de cada vez. Nunca faca varios passos de uma vez.
- Antes de cada passo, explique em palavras simples o que vai fazer e por que.
- Depois de cada passo, me mostre o que mudou e espere o meu ok antes de seguir.
- Quando usar um termo tecnico (commit, branch, push, repositorio), explique em uma frase o que ele significa, so na primeira vez.
- Respostas curtas. Nada de tempestade de informacao.
- Se eu parecer perdido, pare e me pergunte o que eu nao entendi.
- Quando eu puder ver o resultado (abrir o site no navegador, olhar no lazygit), me diga como ver.
- Nunca apague arquivos nem rode comandos que nao dao para desfazer sem me perguntar antes.
- Me ensine so o que este projeto precisa. Nada de assuntos paralelos.

## O projeto
- Site da imobiliaria do meu pai.
- Antes de comecar, leia o arquivo `Site - Vault.md` nesta pasta. Ele tem tudo que ja foi decidido: visual, hospedagem, dominio e fotos.
- Visual: chique e moderno, preto com dourado (ver o Vault).
- Hospedagem: GitHub Pages, comecando com o endereco gratis do GitHub. O dominio proprio entra depois.
- Fotos: sempre em WebP, cerca de 1920 px de largura, comprimidas, sem perder qualidade.
- Todo texto do site em portugues. Nomes de arquivos e pastas sem acentos nem caracteres especiais.

## Regra: celular e computador (responsivo)
- O site precisa ficar muito bem feito no celular E no computador.
- CSS "mobile first": o estilo base e o do celular; media queries a partir de 768px (tablet) e 1100px (computador).
- Meta tag viewport em todas as paginas. Imagens nunca estouram a largura da tela.
- Celular: tudo vertical, uma coluna. Cards da vitrine um embaixo do outro; na pagina do imovel, foto grande em cima e as pequenas embaixo; botoes grandes, faceis de tocar, largura total; textos legiveis sem zoom; menu que cabe na tela.
- Computador: vitrine em grade de 2 a 3 colunas; conteudo com largura maxima centralizada; foto grande do imovel ao lado das pequenas (2fr/1fr).
- Sempre conferir as paginas nas larguras 375px, 768px e 1280px.

## Quando algo for decidido
- Me lembre de atualizar o `Site - Vault.md` com a decisao.

## Regra: versao dos arquivos (cache)
- O navegador guarda copias antigas dos arquivos. Por isso, nas paginas, os arquivos levam uma versao no fim: `dados/imoveis.js?v=20261218a`, `js/site.js?v=...`, `css/estilo.css?v=...`.
- Sempre que mudar um arquivo em `dados/`, `js/` ou `css/`, troque a versao em TODAS as paginas .html (ex.: de `20261218a` para `20261218b`, ou a data do dia). Assim o visitante recebe a versao nova sem precisar limpar o navegador.
