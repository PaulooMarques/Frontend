import { HeaderContainer, Title, ThemeToggleButton } from '../styles/components/Header.styles'

function Header({ temaAtual, alternarTema }) {
  return (
    <HeaderContainer>
      <Title>Minhas Tarefas</Title>
      <ThemeToggleButton onClick={alternarTema} title="Alternar tema" aria-label="Alternar tema">
        {temaAtual === 'light' ? '🌙' : '☀️'}
      </ThemeToggleButton>
    </HeaderContainer>
  )
}

export default Header
