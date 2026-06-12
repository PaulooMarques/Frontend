import { FiltrosContainer, FiltroButton } from '../styles/components/Tarefa.styles'

const opcoes = [
  { valor: 'todas', label: 'Todas' },
  { valor: 'ativas', label: 'Ativas' },
  { valor: 'concluidas', label: 'Concluídas' },
]

function Filtros({ filtroAtual, setFiltro }) {
  return (
    <FiltrosContainer>
      {opcoes.map((opcao) => (
        <FiltroButton
          key={opcao.valor}
          $ativo={filtroAtual === opcao.valor}
          onClick={() => setFiltro(opcao.valor)}
        >
          {opcao.label}
        </FiltroButton>
      ))}
    </FiltrosContainer>
  )
}

export default Filtros
