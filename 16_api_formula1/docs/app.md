# 🏎️ Formula 1 API

API REST desenvolvida em **Node.js + Fastify + TypeScript** para gerenciar informações relacionadas à **Fórmula 1**, como pilotos e equipes.

Este projeto foi desenvolvido durante um **bootcamp de Node.js**, com o objetivo de praticar a criação de APIs REST com Fastify.

------------------------------------------------------------------------

# 📌 Funcionalidades

-   Listar pilotos
-   Buscar piloto por ID
-   Listar equipes
-   Buscar equipe por ID

A API segue os princípios de **arquitetura RESTful** para consulta de dados de pilotos e equipes.

------------------------------------------------------------------------

# 🧰 Tecnologias utilizadas

* [Node.js](https://nodejs.org/) – Ambiente de execução JavaScript no servidor
* [Fastify](https://fastify.dev/docs/latest/) – Framework web de alta performance para criação de APIs no Node.js
* [TypeScript](https://www.typescriptlang.org/) – Superset do JavaScript com tipagem estática
* [TSX](https://www.npmjs.com/package/tsx) – Executor de arquivos TypeScript para desenvolvimento
* [TSUP](https://tsup.egoist.dev/) – Bundler para build e geração de arquivos de distribuição
* [REST API](https://restfulapi.net/) – Arquitetura para desenvolvimento de APIs baseada em HTTP

------------------------------------------------------------------------

# 🚀 Como executar o projeto

### 1 - Clonar o repositório

``` bash
git clone https://github.com/FellypeGC/node-bootcamp-dio.git
```

### 2 - Entrar na pasta do projeto

``` bash
cd node-bootcamp-dio/16_api_formula1
```

### 3 - Instalar as dependências

``` bash
npm install
```

### 4 - Executar a aplicação

``` bash
npm run dev
```

ou

``` bash
npm start
```

------------------------------------------------------------------------

# Endpoints

## Drivers

  Método   Endpoint       Descrição
  -------- -------------- ------------------------
  GET      /drivers       Lista todos os pilotos
  GET      /drivers/:id   Busca piloto por ID

## Teams

  Método   Endpoint     Descrição
  -------- ------------ ------------------------
  GET      /teams       Lista todas as equipes
  GET      /teams/:id   Busca equipe por ID

------------------------------------------------------------------------

# 📖 Conceitos aplicados

-   API RESTful
-   Tipagem com TypeScript
-   Estruturação de rotas com Fastify

------------------------------------------------------------------------

# Autor

**Fellype Gabriel**

-   Linkedin: https://www.linkedin.com/in/fllpdev/
