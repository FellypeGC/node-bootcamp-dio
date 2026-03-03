# Nome do Aplicativo
Podcast Manager

# Descrição
Um app ao estilo Netflix, que possa centralizar diferentes episódios de podcasts separados por categorias

### Domínio
Podcasts feitos em vídeo

### Features
- Listar os episódios de podcasts em seções de categorias
  - [saúde, fitness, mentalidade, humor]
- Filtrar episódios por nome de podcast

## Como

#### Feature:
- Listar os episódios de podcasts em seções de categorias

### Como vou implementar:
Vou retornar em uma API REST o nome podcast, nome do episódio, imagem de capa, link, category

```js
[
  {
    podcastName: "flow",
    episode: "CBUM - Flow #319",
    videoId: "pQSuQmUfS30",
    cover: "https://i.ytimg.com/vi/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=pQSuQmUfS30",
    category: ["saúde", "esporte", "bodybuilder"]
  },
  {
    podcastName: "flow",
    episode: "CBUM - Flow #319",
    videoId: "4KDGTdi0V4I",
    cover: "https://i.ytimg.com/vi/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=4KDGTdi0V4I",
    category: ["esporte", "corrida"]
  },
]

```