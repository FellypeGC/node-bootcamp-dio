Aqui está um **README profissional e organizado** para o seu projeto 🚀
(estruturado no padrão que recrutadores e devs internacionais esperam no GitHub)

---

# 🎙️ Podcast Manager

Uma aplicação estilo **Netflix para podcasts em vídeo**, permitindo organizar e visualizar episódios por categorias, além de possibilitar a filtragem por nome do podcast.

---

## 📌 Sobre o Projeto

O **Podcast Manager** é uma API REST desenvolvida em Node.js que centraliza episódios de podcasts em vídeo, organizando-os por categorias como:

* 🧠 Mentalidade
* 💪 Saúde
* 🏋️ Fitness
* 😂 Humor
* 🏃 Esporte

O objetivo é fornecer uma base escalável para uma aplicação frontend que consuma esses dados e apresente os episódios em formato de catálogo.

---

Aqui está a seção para você adicionar ao seu **README.md** 👇

---

## 🛠️ Tecnologias Utilizadas

Este projeto foi desenvolvido utilizando as seguintes tecnologias:

* [Node.js](https://nodejs.org/) – Ambiente de execução JavaScript no servidor
* [TypeScript](https://www.typescriptlang.org/) – Superset do JavaScript com tipagem estática
* [@types/node](https://www.npmjs.com/package/@types/node) – Definições de tipos do Node.js para TypeScript
* [TSX](https://www.npmjs.com/package/tsx) – Executor de arquivos TypeScript para desenvolvimento
* [TSUP](https://tsup.egoist.dev/) – Bundler para build e geração de arquivos de distribuição

--- 

## 🏗️ Arquitetura

O projeto segue uma estrutura organizada por responsabilidades:

```
src/
 ├── controllers/
 ├── data/
 ├── models/
 ├── repositories/
 ├── routes/
 ├── services/
 ├── utils/
 ├── app.ts
 └── server.ts
```

### Fluxo da aplicação

1. O servidor HTTP recebe a requisição.
2. A rota é identificada.
3. O controller correspondente é chamado.
4. A resposta é retornada em formato JSON.

Trecho principal da aplicação:

```ts
import * as http from "http";

import { getListEpisodes, getFilterEpisodes } from "./controllers/podcasts-controllers";
import { Routes } from "./routes/routes";
import { HttpMethod } from "./utils/http-methods";

export const app = async (request: http.IncomingMessage, response: http.ServerResponse) => {
  const baseUrl = request.url?.split("?")[0];

  if (request.method === HttpMethod.GET && baseUrl === Routes.LIST) {
    await getListEpisodes(request, response);
  }

  if (request.method === HttpMethod.GET && baseUrl === Routes.EPISODE) {
    await getFilterEpisodes(request, response);
  }
}
```

---

## 🚀 Features

### ✅ Listar episódios por categoria

A API retorna:

* Nome do podcast
* Nome do episódio
* ID do vídeo
* Imagem de capa
* Link
* Categorias relacionadas

Exemplo de resposta:

```json
[
  {
    "podcastName": "flow",
    "episode": "CBUM - Flow #319",
    "videoId": "pQSuQmUfS30",
    "cover": "https://i.ytimg.com/vi/maxresdefault.jpg",
    "link": "https://www.youtube.com/watch?v=pQSuQmUfS30",
    "category": ["saúde", "esporte", "bodybuilder"]
  },
  {
    "podcastName": "flow",
    "episode": "CBUM - Flow #319",
    "videoId": "4KDGTdi0V4I",
    "cover": "https://i.ytimg.com/vi/maxresdefault.jpg",
    "link": "https://www.youtube.com/watch?v=4KDGTdi0V4I",
    "category": ["esporte", "corrida"]
  }
]
```

---

### 🔎 Filtrar episódios por nome do podcast

Permite buscar episódios específicos utilizando query params na URL.

Exemplo:

```
GET /episodes?podcastName=flow
```

---

## 🛠️ Tecnologias Utilizadas

* Node.js
* TypeScript
* HTTP Native Module
* Arquitetura baseada em Controllers

---

## 📡 Endpoints

### 📍 Listar todos os episódios

```
GET /list
```

---

### 📍 Filtrar episódios

```
GET /episodes?podcastName=nome
```

---

## 🎯 Objetivo Técnico

Este projeto foi desenvolvido para:

* Praticar criação de API REST sem frameworks (Express)
* Trabalhar organização em camadas
* Aplicar conceitos de roteamento manual
* Estruturar respostas HTTP corretamente
* Preparar backend para integração com frontend (React, por exemplo)

---

## 🔮 Melhorias Futuras

* Refatoração do código (não está 100% funcional)
* Integração com banco de dados
* Paginação
* Autenticação
* Deploy em ambiente cloud
* Cache com Redis
* Containerização com Docker

---

## 👨‍💻 Autor

**Fellype Gabriel**

Desenvolvedor focado em Front-end (React + TypeScript) evoluindo para Full-Stack.
