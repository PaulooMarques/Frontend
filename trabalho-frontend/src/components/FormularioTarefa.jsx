import { useState } from 'react'
import { Form, Input, AddButton } from '../styles/components/Tarefa.styles'

function FormularioTarefa({ adicionarTarefa }) {
  const [texto, setTexto] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const valor = texto.trim()
    if (!valor) return
    adicionarTarefa(valor)
    setTexto('')
  }

  return (
    <Form onSubmit={handleSubmit}>
      <Input
        type="text"
        placeholder="Adicionar nova tarefa..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
      <AddButton type="submit" disabled={!texto.trim()}>
        Adicionar
      </AddButton>
    </Form>
  )
}

export default FormularioTarefa
