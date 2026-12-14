

import { useState } from 'react'
import './App.css'

function App() {
  const [paises, setPaises] = useState([])
  const [pesquisa, setPesquisa] = useState('')
  const [favoritos, setFavoritos] = useState([])
  const [soFavoritos, setSoFavoritos] = useState(false)

  return (
    <>
      <h1>Países do Mundo</h1>
      <p>Descobre países, capitais e curiosidades pelo mundo.</p>
    </>
  )
}

export default App
