import styled from 'styled-components'

export const Wrapper = styled.div`
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
`

export const Card = styled.div`
  background-color: ${({ theme }) => theme.cardBg};
  border-radius: 12px;
  box-shadow: 0 4px 12px ${({ theme }) => theme.shadow};
  padding: 16px;
`

export const Form = styled.form`
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
`

export const Input = styled.input`
  flex: 1;
  padding: 12px 14px;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.border};
  background-color: ${({ theme }) => theme.inputBg};
  color: ${({ theme }) => theme.text};
  font-size: 1rem;
  outline: none;
  transition: border-color 0.2s ease;

  &:focus {
    border-color: ${({ theme }) => theme.primary};
  }
`

export const AddButton = styled.button`
  background-color: ${({ theme }) => theme.primary};
  color: #fff;
  padding: 0 20px;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: ${({ theme }) => theme.primaryHover};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`

export const FiltrosContainer = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
  flex-wrap: wrap;
`

export const FiltroButton = styled.button`
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
  background-color: ${({ theme, $ativo }) =>
    $ativo ? theme.primary : theme.cardBg};
  color: ${({ theme, $ativo }) => ($ativo ? '#fff' : theme.text)};
  border: 1px solid ${({ theme, $ativo }) =>
    $ativo ? theme.primary : theme.border};
  transition: all 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
  }
`

export const Lista = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
`

export const Item = styled.li`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 8px;
  background-color: ${({ theme }) => theme.inputBg};
  border: 1px solid ${({ theme }) => theme.border};
  animation: fadeIn 0.2s ease;

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(-4px); }
    to { opacity: 1; transform: translateY(0); }
  }
`

export const Checkbox = styled.input`
  width: 20px;
  height: 20px;
  accent-color: ${({ theme }) => theme.primary};
  cursor: pointer;
`

export const TarefaTexto = styled.span`
  flex: 1;
  font-size: 1rem;
  text-decoration: ${({ $concluida }) => ($concluida ? 'line-through' : 'none')};
  color: ${({ theme, $concluida }) => ($concluida ? theme.done : theme.text)};
  transition: color 0.2s ease;
  word-break: break-word;
`

export const RemoveButton = styled.button`
  background-color: transparent;
  color: ${({ theme }) => theme.danger};
  font-size: 1.1rem;
  width: 32px;
  height: 32px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: ${({ theme }) => theme.danger};
    color: #fff;
  }
`

export const EmptyMessage = styled.p`
  text-align: center;
  color: ${({ theme }) => theme.done};
  padding: 24px 0;
`

export const Contador = styled.p`
  margin-top: 16px;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.done};
  text-align: center;
`
