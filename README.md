
# KillTheDay

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)

> Cada tarefa é um inimigo. Elimine todos!

## Sobre

KillTheDay é uma aplicação de gerenciamento de tarefas
com elementos de gamificação, desenvolvida em React.

A ideia do projeto é tornar a organização de atividades
mais interessante através de um sistema de experiência,
níveis e conquistas.

O projeto começou como uma forma de praticar React e
vem sendo aprimorado com novas funcionalidades, melhorias
na interface e organização do código.

**[Acessar aplicação](https://e-danillo.github.io/dashboard-de-tarefas-gamificado-react/)**

## Preview

![Dashboard do KillTheDay](./dashboard-preview.png)

## Funcionalidades

- Criação, edição e exclusão de tarefas.
- Definição de prioridades e prazos.
- Identificação de tarefas atrasadas.
- Filtros por status e prioridade.
- Sistema de XP, níveis e conquistas.
- Estatísticas de produtividade.
- Persistência de dados com LocalStorage.
- Interface responsiva.
- Tela de login demonstrativa.

## Gamificação

Ao concluir uma tarefa, o usuário recebe XP de acordo
com a prioridade definida.

| Prioridade | XP |
|------------|----|
| Alta       | 100 |
| Média      | 50 |
| Baixa      | 25 |

A quantidade de experiência necessária para subir de
nível aumenta progressivamente.

Além do XP recebido pelas tarefas, existem conquistas
que concedem recompensas adicionais.

| Conquista | Requisito | XP |
|-----------|-----------|----|
| Novo eu! | Concluir a primeira tarefa | 200 |
| Está muito fácil! | Concluir 10 tarefas de prioridade alta | 500 |
| Aprendiz das tarefas | Alcançar o nível 10 | 1000 |

## Tecnologias

- React
- JavaScript
- CSS3 e CSS Modules
- Vite
- Lucide React
- LocalStorage
- Git e GitHub
- GitHub Pages

## Estrutura do projeto

```text
src/
├── components/
│   ├── Achievements.jsx
│   ├── LevelProgress.jsx
│   ├── Sidebar.jsx
│   ├── TaskForm.jsx
│   ├── TaskItem.jsx
│   ├── TaskList.jsx
│   └── TaskStats.jsx
├── pages/
│   ├── Login.jsx
│   └── Login.module.css
├── App.jsx
├── App.css
└── main.jsx
```

## Executando localmente

É necessário ter Node.js, npm e Git instalados.

```bash
git clone https://github.com/E-Danillo/dashboard-de-tarefas-gamificado-react.git

cd dashboard-de-tarefas-gamificado-react

npm install

npm run dev
```

Para gerar a build de produção:

```bash
npm run build
```

## Conceitos aplicados

- Componentização com React.
- Gerenciamento de estado com useState e useEffect.
- Comunicação entre componentes através de props.
- Operações CRUD.
- Manipulação de arrays.
- Renderização condicional.
- Validação de dados.
- Persistência local.
- Flexbox e CSS Grid.
- Versionamento de código.

## Próximas implementações

- [ ] Refatoração da lógica de negócio.
- [ ] API REST com Node.js e Express.
- [ ] Integração com PostgreSQL.
- [ ] Cadastro e autenticação de usuários.
- [ ] Gerenciamento de tarefas por usuário.
- [ ] Testes automatizados.
- [ ] Deploy da aplicação Full Stack.

## Status

O projeto está em desenvolvimento.

Atualmente, os dados são armazenados no navegador
através do LocalStorage. O login é demonstrativo e
não possui autenticação real.

## Autor

Emerson Danillo — Estudante de Ciência da Computação.

[GitHub](https://github.com/E-Danillo) |
[Portfólio](https://e-danillo.github.io/danillo-portfolio/)
