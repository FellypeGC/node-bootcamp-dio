# ⚽ Champions League API

API REST desenvolvida em **Node.js + Express + TypeScript** para gerenciar informações relacionadas à Champions League, como jogadores e clubes.

Este projeto foi desenvolvido como parte de um **bootcamp de Node.js**, com foco na criação de APIs REST organizadas utilizando boas práticas de arquitetura.

------------------------------------------------------------------------

# 📌 Funcionalidades

-   Listar jogadores
-   Buscar jogador por ID
-   Criar novo jogador
-   Atualizar informações de jogador
-   Remover jogador
-   Listar clubes
-   Buscar clube por ID

A API segue os princípios de **arquitetura RESTful**, permitindo
realizar operações CRUD (Create, Read, Update, Delete).

------------------------------------------------------------------------

# Tecnologias utilizadas

* [Node.js](https://nodejs.org/) – Ambiente de execução JavaScript no servidor  
* [Express](https://expressjs.com/) – Framework web minimalista para criação de APIs e aplicações no Node.js  
* [TypeScript](https://www.typescriptlang.org/) – Superset do JavaScript com tipagem estática  
* [TSX](https://www.npmjs.com/package/tsx) – Executor de arquivos TypeScript para desenvolvimento  
* [REST API](https://restfulapi.net/) – Arquitetura para desenvolvimento de APIs baseada em HTTP  
* [ECMAScript Modules](https://nodejs.org/api/esm.html) – Sistema moderno de módulos do JavaScript

------------------------------------------------------------------------

# 📂 Estrutura do Projeto

  src
    ├── controllers
    │    ├── clubs-controller.ts
    │    └── players-controller.ts
    │
    ├── services
    │    ├── clubs-service.ts
    │    └── players-service.ts
    │
    ├── repositories
    │    ├── clubs-repository.ts
    │    └── players-repository.ts
    │
    ├── models
    │    ├── club-model.ts
    │    └── player-model.ts
    │
    ├── routes
    │    ├── clubs-routes.ts
    │    └── players-routes.ts
    │
    └── server.ts

### Camadas da aplicação

**Routes** - Define os endpoints da API.

**Controllers** - Responsáveis por receber requisições HTTP.

**Services** - Contêm a lógica de negócio.

**Repositories** - Responsáveis pelo acesso aos dados.

**Models** - Definem as estruturas de dados utilizadas pela aplicação.

------------------------------------------------------------------------

# 🚀 Como executar o projeto

### 1 - Clonar o repositório

``` bash
git clone https://github.com/FellypeGC/node-bootcamp-dio.git
```

### 2 - Entrar na pasta do projeto

``` bash
cd node-bootcamp-dio/17_api_champions_league
```

### 3️3 - Instalar dependências

``` bash
npm install
```

### 4️4 - Executar a aplicação

``` bash
npm run dev
```

ou

``` bash
npm start
```

------------------------------------------------------------------------

# Endpoints principais

## Players

  Método   Endpoint       Descrição
  -------- -------------- --------------------------
  GET      /players       Lista todos os jogadores
  GET      /players/:id   Busca jogador por ID
  POST     /players       Cria novo jogador
  PUT      /players/:id   Atualiza jogador
  DELETE   /players/:id   Remove jogador

## Clubs

  Método   Endpoint     Descrição
  -------- ------------ -----------------------
  GET      /clubs       Lista todos os clubes
  GET      /clubs/:id   Busca clube por ID

------------------------------------------------------------------------

# Conceitos aplicados

-   Arquitetura em camadas
-   API RESTful
-   CRUD
-   Separação de responsabilidades
-   Organização de projetos Node.js
-   Tipagem com TypeScript

------------------------------------------------------------------------

# Autor

**Fellype Gabriel**

-   Linkedin: https://www.linkedin.com/in/fllpdev/
