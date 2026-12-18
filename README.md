# Livro de Receitas

Aplicação web desenvolvida com React e Vite no curso Programador Mobile. Exibe oito
receitas com nome e imagem, culinária de origem, tempo total de preparo e etiquetas de
dificuldade.

## Como rodar

Instale o [Node.js LTS](https://nodejs.org/). Na pasta do projeto que contém
`package.json`, execute `npm install` e `npm run dev`; abra no navegador o endereço
informado pelo Vite, normalmente `http://localhost:5173`. Para encerrar o servidor,
pressione `Ctrl + C` no terminal.

## O que eu fiz

Implementei o componente `CartaoReceita` para exibir as informações de cada receita e
usei o método `map` para apresentar os oito cartões. Cada cartão mostra a imagem, o
nome, a culinária, o tempo total, a dificuldade, as porções e a nota. O campo de busca
filtra as receitas pelo nome sem diferenciar letras maiúsculas e minúsculas. Também
criei e conectei o componente `BotaoFavorito`. O estado `favoritas` do `App` guarda os
IDs das receitas marcadas; os botões permitem favoritar e desmarcar, e o cabeçalho exibe
a quantidade atual. A marca permanece ao filtrar e limpar a busca, mas não é salva após
recarregar a página. Buscas sem resultados exibem uma mensagem.

## Prints

![Tela do Livro de Receitas](docs/tela.png)

## Os dados

O arquivo `src/data/receitas.js` contém oito receitas de exemplo no formato da
[DummyJSON](https://dummyjson.com/docs/recipes). As imagens também são carregadas da
DummyJSON, portanto precisam de conexão com a internet.

## Autor

Angelo — [repositório no GitHub](https://github.com/angelofonseca1526/livro-de-receitas).
