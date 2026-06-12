# Lista de Tarefas com Tema Dinâmico

Projeto desenvolvido em React utilizando Styled Components como atividade prática da disciplina de Front-End.

## Funcionalidades

* Adicionar novas tarefas
* Marcar tarefas como concluídas
* Remover tarefas da lista
* Filtrar tarefas por status:

  * Todas
  * Ativas
  * Concluídas
* Alternar entre tema claro e escuro
* Contador de tarefas ativas
* Mensagem informativa quando não houver tarefas para exibir

## Tecnologias Utilizadas

* React
* Vite
* Styled Components

## Estrutura do Projeto

```text
src/
├── components/
│   ├── Header.jsx
│   ├── FormularioTarefa.jsx
│   ├── Filtros.jsx
│   └── TarefaItem.jsx
│
├── styles/
│   ├── GlobalStyle.js
│   ├── themes.js
│   └── components/
│       ├── Header.styles.js
│       └── Tarefa.styles.js
│
├── App.jsx
└── main.jsx
```

## Como Executar

1. Clone o repositório:

```bash
git clone <url-do-repositorio>
```

2. Acesse a pasta do projeto:

```bash
cd trabalho-frontend
```

3. Instale as dependências:

```bash
npm install
```

4. Execute o projeto:

```bash
npm run dev
```

5. Abra o navegador no endereço informado pelo Vite.

## Objetivo

Aplicar conceitos de React e Styled Components para criar uma aplicação de lista de tarefas com gerenciamento de estado, componentes reutilizáveis e suporte a temas dinâmicos.
