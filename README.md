# Livro de Receitas

Aplicação web desenvolvida com React e Vite no curso Programador Mobile. Ela mostra
receitas da API DummyJSON em cartões, permite buscar pelo nome, favoritar ou desmarcar
receitas e acompanhar a quantidade de favoritas no cabeçalho.

## Como rodar

Instale o [Node.js LTS](https://nodejs.org/). Na pasta do projeto que contém
`package.json`, execute `npm install` e `npm run dev`; abra no navegador o endereço
informado pelo Vite, normalmente `http://localhost:5173`. Para encerrar o servidor,
pressione `Ctrl + C` no terminal.

## O que eu fiz

O `App` busca as receitas da DummyJSON com `useEffect` e mostra a mensagem
“Carregando receitas...” enquanto aguarda a resposta. O componente `CartaoReceita`
apresenta a foto, o nome, a cozinha, o tempo total, as porções, a nota e a dificuldade
de cada receita. A busca filtra os nomes sem diferenciar maiúsculas de minúsculas.

Também criei e conectei o `BotaoFavorito`: é possível marcar e desmarcar receitas, e o
cabeçalho mostra o total de favoritas. A marca permanece ao usar a busca e não é apagada
ao limpar o campo. Quando nenhuma receita corresponde à busca, a tela mostra uma
mensagem de lista vazia.

Se a conexão falhar ou a API não puder ser acessada, o app mostra
“Não foi possível carregar as receitas.” em vez de ficar preso na tela de carregamento.

## Prints

![Tela do Livro de Receitas](docs/tela.png)

## Os dados

As receitas e as imagens vêm da [API DummyJSON](https://dummyjson.com/docs/recipes) e
precisam de conexão com a internet.

## Autor

Angelo — [repositório no GitHub](https://github.com/angelofonseca1526/livro-de-receitas).
