// App.jsx: a tela do Livro de Receitas. É aqui que você trabalha.
//
// Etapa 1 (E24): troque o aviso pelo seu CartaoReceita, dentro de <div className="grade">.
// Etapa 2 (E25): o seu nome no Rodape e a lista das receitas, com map.
// Etapa 3 (E26): a busca, com o CampoBusca, e as favoritas.
// Etapa 4 (E27): as receitas da API, com Carregando e MensagemErro.
import { useState } from 'react'
import Cabecalho from './components/Cabecalho.jsx'
import CampoBusca from './components/CampoBusca.jsx'
import ListaVazia from './components/ListaVazia.jsx'
import Rodape from './components/Rodape.jsx'
import CartaoReceita from './components/CartaoReceita.jsx'
import { receitas } from './data/receitas.js'

function App() {
  const [busca, setBusca] = useState('')
  const [favoritas, setFavoritas] = useState([])

  function alternarFavorita(id) {
    if (favoritas.includes(id)) {
      setFavoritas(favoritas.filter((favoritaId) => favoritaId !== id))
    } else {
      setFavoritas([...favoritas, id])
    }
  }

  const visiveis = receitas.filter((receita) =>
    receita.name.toLowerCase().includes(busca.toLowerCase())
  )

  let conteudo
  if (visiveis.length === 0) {
    conteudo = <ListaVazia busca={busca} />
  } else {
    conteudo = (
      <div className="grade">
        {visiveis.map((receita) => (
          <CartaoReceita
            key={receita.id}
            nome={receita.name}
            foto={receita.image}
            cozinha={receita.cuisine}
            minutos={receita.prepTimeMinutes + receita.cookTimeMinutes}
            dificuldade={receita.difficulty}
            porcoes={receita.servings}
            nota={receita.rating}
            favorita={favoritas.includes(receita.id)}
            aoFavoritar={() => alternarFavorita(receita.id)}
          />
        ))}
      </div>
    )
  }

  return (
    <>
      <Cabecalho totalFavoritas={favoritas.length} />
      <main className="conteudo">
        <CampoBusca valor={busca} aoMudar={setBusca} />
        {conteudo}
      </main>
      <Rodape autor="Angelo" />
    </>
  )
}

export default App
