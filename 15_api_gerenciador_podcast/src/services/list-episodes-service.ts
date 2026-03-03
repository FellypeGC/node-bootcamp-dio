import { type PodcastTransferModel } from "../models/podcast-transfer-model";
import { repositoryPodcast } from "../repositories/podcasts-repository";
import { StatusCode } from "../utils/status-code";

export const serviceListEpisodes = async (): Promise<PodcastTransferModel> => {
  let responseFormat: PodcastTransferModel = {
    statusCode: 0,
    body: [],
  };

  const data = await repositoryPodcast();

  responseFormat = {
    statusCode: data.length !== 0 ? StatusCode.OK : StatusCode.NO_CONTENT,
    body: data,
  }

  return responseFormat;
}

/* 
  cover: "https://i.ytimg.com/vi/maxresdefault.jpg",
  link: "https://www.youtube.com/watch?v=pQSuQmUfS30",

  cover: "https://i.ytimg.com/vi/maxresdefault.jpg",
  link: "https://www.youtube.com/watch?v=4KDGTdi0V4I",
*/ 