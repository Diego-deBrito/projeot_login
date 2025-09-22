# Sistema de Gerenciamento de Chamados

Um projeto Full-Stack desenvolvido para gerenciar chamados de suporte técnico. A aplicação permite a autenticação de usuários e o gerenciamento completo (CRUD - Create, Read, Update, Delete) de chamados, com uma interface limpa e responsiva construída em Next.js e uma API RESTful robusta em Node.js com Express.

---

## Índice

- [Visão Geral da Arquitetura](#visão-geral-da-arquitetura)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Funcionalidades](#funcionalidades)
- [Como Executar o Projeto Localmente](#como-executar-o-projeto-localmente)
- [Estrutura de Pastas](#estrutura-de-pastas)
- [Endpoints da API](#endpoints-da-api)
- [Autor](#autor)

---

## Visão Geral da Arquitetura

Este projeto segue uma arquitetura cliente-servidor desacoplada, onde o Frontend e o Backend são duas aplicações independentes que se comunicam através de uma API.

-   **Frontend (Cliente):** Uma Single Page Application (SPA) construída com Next.js e React. É responsável por toda a interface do usuário, renderização de componentes e gerenciamento de estado no lado do cliente. As interações do usuário disparam requisições HTTP para a API do backend.

-   **Backend (Servidor):** Uma API RESTful desenvolvida com Node.js e Express. É responsável por toda a lógica de negócio, processamento de dados e comunicação com o (futuro) banco de dados. Atualmente, os dados são persistidos em memória para fins de demonstração. O backend expõe endpoints que o frontend consome para manipular os dados dos chamados.

---

## Tecnologias Utilizadas

### Frontend
-   **Next.js:** Framework React para renderização no lado do servidor e geração de sites estáticos.
-   **React:** Biblioteca para construção de interfaces de usuário componentizadas.
-   **TypeScript:** Superset do JavaScript que adiciona tipagem estática ao código.
-   **CSS Global com Variáveis:** Para estilização consistente e personalizável.

### Backend
-   **Node.js:** Ambiente de execução JavaScript no lado do servidor.
-   **Express.js:** Framework minimalista para a criação da API RESTful.
-   **CORS:** Middleware para permitir requisições de origens diferentes (neste caso, do frontend).

### Ferramentas de Desenvolvimento
-   **Git & GitHub:** Para versionamento de código.
-   **ESLint:** Ferramenta para análise estática de código e padronização.

---

## Funcionalidades

-   **Autenticação de Usuário:** Tela de login para acesso ao sistema.
-   **Dashboard Principal:** Visualização rápida dos últimos chamados abertos.
-   **Criação de Chamados:** Formulário para registrar novos chamados com título, descrição e status.
-   **Visualização de Chamados:** Listagem de todos os chamados em uma tabela organizada.
-   **Atualização de Chamados:** Edição das informações e do status de um chamado existente.
-   **Exclusão de Chamados:** Remoção de chamados do sistema.

---

## Como Executar o Projeto Localmente

Siga as instruções abaixo para configurar e executar o projeto em sua máquina local.

### Pré-requisitos

-   [Node.js](https://nodejs.org/) (versão 18 ou superior)
-   [Git](https://git-scm.com/)

### Passo a Passo

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/seu-usuario/projetov3.git](https://github.com/seu-usuario/projetov3.git)
    cd projetov3
    ```

2.  **Configure e inicie o Backend:**
    Abra um terminal e execute os seguintes comandos:
    ```bash
    # Navegue até a pasta do backend
    cd backend

    # Instale as dependências
    npm install

    # Inicie o servidor da API
    node server.js
    ```
    O servidor backend estará rodando em `http://localhost:3001`.

3.  **Configure e inicie o Frontend:**
    Abra um **novo terminal** e execute os seguintes comandos:
    ```bash
    # Navegue até a pasta do frontend a partir da raiz do projeto
    cd frontend

    # Instale as dependências
    npm install

    # Inicie o servidor de desenvolvimento do Next.js
    npm run dev
    ```
    A aplicação frontend estará acessível em `http://localhost:3000`.

4.  **Acesse a aplicação:**
    Abra seu navegador e vá para `http://localhost:3000/login`.
    -   **Usuário:** `admin`
    -   **Senha:** `admin`

---

## Estrutura de Pastas

A estrutura do projeto foi organizada para separar claramente as responsabilidades do frontend e do backend.

```
projetov3/
├── backend/
│   ├── node_modules/
│   ├── package.json
│   └── server.js        # Lógica da API
└── frontend/
    ├── components/      # Componentes React reutilizáveis
    ├── node_modules/
    ├── pages/           # Rotas da aplicação Next.js (_app.tsx, login.tsx, index.tsx)
    ├── public/          # Arquivos estáticos (imagens, fontes)
    ├── styles/          # Arquivos de estilização global
    └── ...              # Outros arquivos de configuração do Next.js
```

---

## Endpoints da API

A API do backend (rodando em `http://localhost:3001`) fornece os seguintes endpoints:

| Método | Rota                | Descrição                                 |
|--------|---------------------|-------------------------------------------|
| `POST` | `/api/login`        | Autentica um usuário.                     |
| `GET`  | `/api/chamados`     | Retorna a lista de todos os chamados.     |
| `POST` | `/api/chamados`     | Cria um novo chamado.                     |
| `PUT`  | `/api/chamados/:id` | Atualiza um chamado existente pelo seu ID.|
| `DELETE`|`/api/chamados/:id` | Deleta um chamado existente pelo seu ID.  |

---

## Autor

-   **[Diego Brito]**
-   **GitHub:** [@Diego-Brito](https://github.com/Diego-deBrito)
-   **LinkedIn:** [@Diego-Brito](https://www.linkedin.com/in/diego-brito-524909200/)
