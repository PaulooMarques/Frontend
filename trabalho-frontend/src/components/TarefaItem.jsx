import { Item, Checkbox, TarefaTexto, RemoveButton } from '../styles/components/Tarefa.styles'

function TarefaItem({ tarefa, alternarConcluida, removerTarefa }) {
  return (
    <Item>
      <Checkbox
        type="checkbox"
        checked={tarefa.concluida}
        onChange={() => alternarConcluida(tarefa.id)}
        aria-label={`Marcar "${tarefa.texto}" como concluída`}
      />
      <TarefaTexto $concluida={tarefa.concluida}>{tarefa.texto}</TarefaTexto>
      <RemoveButton onClick={() => removerTarefa(tarefa.id)} aria-label="Remover tarefa" title="Remover">
        ✕
      </RemoveButton>
    </Item>
  )
}

export default TarefaItem
