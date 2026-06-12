import { useState, useMemo } from 'react'
import { ThemeProvider } from 'styled-components'
import { lightTheme, darkTheme } from './styles/themes'
import { GlobalStyle } from './styles/GlobalStyle'
import Header from './components/Header'
import FormularioTarefa from './components/FormularioTarefa'
import Filtros from './components/Filtros'
import TarefaItem from './components/TarefaItem'
import {
  Wrapper,
  Card,
  Lista,
  EmptyMessage,
  Contador,
} from './styles/components/Tarefa.styles'

let nextId = 4

const tarefasIniciais = [
  { id: 1, texto: 'Estudar styled-components', concluida: true },
  { id: 2, texto: 'Criar app de lista de tarefas', concluida: false },
  { id: 3, texto: 'Implementar tema dinâmico', concluida: false },
]

function App() {
  const [tarefas, setTarefas] = useState(tarefasIniciais)
  const [filtro, setFiltro] = useState('todas')
  const [tema, setTema] = useState('light')

  const themeObj = tema === 'light' ? lightTheme : darkTheme

  function alternarTema() {
    setTema((atual) => (atual === 'light' ? 'dark' : 'light'))
  }

  function adicionarTarefa(texto) {
    setTarefas((atual) => [
      ...atual,
      { id: nextId++, texto, concluida: false },
    ])
  }

  function alternarConcluida(id) {
    setTarefas((atual) =>
      atual.map((tarefa) =>
        tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
      )
    )
  }

  function removerTarefa(id) {
    setTarefas((atual) => atual.filter((tarefa) => tarefa.id !== id))
  }

  const tarefasFiltradas = useMemo(() => {
    switch (filtro) {
      case 'ativas':
        return tarefas.filter((t) => !t.concluida)
      case 'concluidas':
        return tarefas.filter((t) => t.concluida)
      default:
        return tarefas
    }
  }, [tarefas, filtro])

  const totalAtivas = tarefas.filter((t) => !t.concluida).length

  return (
    <ThemeProvider theme={themeObj}>
      <GlobalStyle />
      <div style={{ padding: '32px 16px' }}>
        <Header temaAtual={tema} alternarTema={alternarTema} />
        <Wrapper>
          <Card>
            <FormularioTarefa adicionarTarefa={adicionarTarefa} />
            <Filtros filtroAtual={filtro} setFiltro={setFiltro} />

            {tarefasFiltradas.length === 0 ? (
              <EmptyMessage>Nenhuma tarefa encontrada.</EmptyMessage>
            ) : (
              <Lista>
                {tarefasFiltradas.map((tarefa) => (
                  <TarefaItem
                    key={tarefa.id}
                    tarefa={tarefa}
                    alternarConcluida={alternarConcluida}
                    removerTarefa={removerTarefa}
                  />
                ))}
              </Lista>
            )}

            <Contador>
              {totalAtivas} {totalAtivas === 1 ? 'tarefa ativa' : 'tarefas ativas'} de {tarefas.length}
            </Contador>
          </Card>
        </Wrapper>
      </div>
    </ThemeProvider>
  )
}

export default App
