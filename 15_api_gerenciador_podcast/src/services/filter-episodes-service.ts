import type { PodcastTransferModel } from "../models/podcast-transfer-model";
import { repositoryPodcast } from "../repositories/podcasts-repository";
import { StatusCode } from '../utils/status-code';


export const serviceFilterEpisodes = async (podcastName: string | undefined): Promise<PodcastTransferModel> => {
  // Define o contrato
  let responseFormat: PodcastTransferModel = {
    statusCode: 0,
    body: [],
  };

  // Busco os dados
  const queryString = podcastName?.split("?p=")[1] || "";
  const data = await repositoryPodcast(queryString);

  // Verifica o tipo de resposta
  responseFormat = {
    statusCode: data.length !== 0 ? StatusCode.OK : StatusCode.NO_CONTENT,
    body: data,
  }

  return responseFormat;
}