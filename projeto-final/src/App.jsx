
import { useEffect, useState } from 'react'

//IMPORTAÇÃO CRIADOS NA PASTA COMPONENTS
import Cabecalho from './components/Cabecalho.jsx'
import Cartao from './components/Cartao.jsx'

//ENDEREÇO PRINCIPAL DE API QUE FORNECE OS DADOS DOS PAÍSES
const API = 'https://countries.dev'

function App() {
  //ESTADOS USADO PARA CADA FUNÇÕES
  const [texto, setTexto] = useState('')
  const [soFavoritos, setSoFavoritos] = useState(false)
  const [paises, setPaises] = useState([])
  const [aCarregar, setACarregar] = useState(true)
  const [erro, setErro] = useState('')
  const [favoritos, setFavoritos] = useState([])

  //FUNÇÃO ASSÍNCRONA QUE PROCURA PAISES
  async function buscarPaises(endereco) {
    setACarregar(true)
    setErro('')

    //FAZ TODO RELACIONADO A API
    try {
      const resposta = await fetch(endereco)

      if (resposta.status === 404) {
        setPaises([])
      } else if (!resposta.ok) {
        throw new Error('Erro na API')
      } else {
        const dados = await resposta.json()
        setPaises(dados)
      }
    } catch {
      //APRESENTA UMA MENSAGEM CASO ACONTEÇA ALGUM ERRO NA LIGAÇÃO
      setErro('Erro ao carregar. Verifica a internet.')
    } finally {
      //TERMINA O ESTADO DE CARREGAMNETO, MESMO QUANDO EXISTA UM ERRO
      setACarregar(false)
    }
  }

  useEffect(() => {
    //CARREGA INICIALMENTE OS OS PAÍSES DA REGIÃO DE ÁFRICA
    buscarPaises(API + '/region/africa')
  }, [])

  //FUNÇÃO EXECUTADA QUNDA O UTILIZADOR SUBMITE O FORMÚLARIO DE PISQUISA
  function procurar(evento) {
    //IMPEDE O COMPORTAMENTO NORMAL DO FORMULÁRIO DE RECARREGAR A PÁGINA
    evento.preventDefault()
    //AO FAZER UMA PISQUISA, DESATIVA O FILTRO DE FAVORITO
    setSoFavoritos(false)

//SE O CAMPO ESTIVER VAZIO, CARREGA NOVAMENTE OS PAÍSES DE ÁFRICA
    if (texto === '') {
      buscarPaises(API + '/region/africa')
    } else {
      //PROCURAR O PAÍS PELO NOME
      buscarPaises(API + '/name/' + encodeURIComponent(texto))
    }
  }

  //FUNÇÃO QUE ALTERNA ENTRE MOSTRAR TODOS OS PAÍSES E APENAS OS FAVORITOS
  function mudarFiltro() {
    setSoFavoritos(!soFavoritos)
  }
//VERIFICAR SE UM PAÍS JÁ ESTÁ GUARDADO NOS FAVORITOS
  function estaGuardado(pais) {
    return favoritos.some((favorito) => favorito.alpha3Code === pais.alpha3Code)
  }

  //FUNÇÃO QUE ADICIONA OU REMOVE UM PAÍS DOS FAVORITOS
  function guardar(pais) {
    if (estaGuardado(pais)) {
      setFavoritos(favoritos.filter((favorito) => favorito.alpha3Code !== pais.alpha3Code))
    } else {
      setFavoritos([...favoritos, pais])
    }
  }
//TEXTO INICIAL DO BATÃO DE FILTRO
  let textoBotao = 'Só favoritos'
  let lista = paises
  if (soFavoritos) {
    textoBotao = 'Mostrar todos'
    lista = favoritos
  }

  //VERIÁVEL QUE VAI GUARDAR O CONTEUDO APRESENTADO NO ECRÃ
  let conteudo
  if (aCarregar && !soFavoritos) {
    conteudo = <p>A carregar...</p>
  } else if (erro !== '' && !soFavoritos) {
    conteudo = <p>{erro}</p>
  } else if (lista.length === 0) {
    conteudo = <p>Sem resultados.</p>
  } else {
    conteudo = (
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {lista.map((pais) => (
          <Cartao
            key={pais.alpha3Code}
            pais={pais}
            guardado={estaGuardado(pais)}
            aoClicar={guardar}
          />
        ))}
      </ul>
    )
  }

  //ESTRUTURA VISUAL DA APLICAÇÃO
  return (
    <div>
      <Cabecalho total={favoritos.length} />

      <main className="p-4">
        <form onSubmit={procurar} className="flex flex-wrap gap-2">
          <label htmlFor="pesquisa">Procurar país:</label>
          <input
            id="pesquisa"
            type="text"
            value={texto}
            onChange={(evento) => setTexto(evento.target.value)}
            className="rounded-xl border p-2"
          />
          {/*BOTÃO QUE INICIA A PISQUISA*/ }
          <button type="submit" className="rounded-xl bg-blue-800 p-2 text-white">
            Procurar
          </button>
          {/*BOTÃO QUE ATIVA OU DISATIVA O FILTRO DE FAVORITO*/}
          <button type="button" onClick={mudarFiltro} className="rounded-xl border p-2">
            {textoBotao}
          </button>
        </form>

{/*APRESENTA O CONTEUDO CORRESPONDENTE AO ESTADO DA APLICAÇÃO*/}
        <div className="mt-4">{conteudo}</div>
      </main>
{/*RODAPÉ COM A INDICAÇÃO DA FONTE DOS DADOS*/}
      <footer className="p-4 text-center">Dados: countries.dev</footer>
    </div>
  )
}

export default App