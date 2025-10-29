import axios from "axios";
import { logger } from "../config/logger.js";
import { AppError } from "../utils/appError.js";

interface DeezerTrack {
  id: number;
  title: string;
  preview: string;
  artist: {
    name: string;
  };
}

interface DeezerTrackResponse {
  data: DeezerTrack[];
}

export class DeezerService {
  private baseUrl = "https://api.deezer.com";

  async getRandomTrack(playlistId: string) {
    try {
      const response = await axios.get<DeezerTrackResponse>(
        `${this.baseUrl}/playlist/${playlistId}/tracks`
      );

      const tracks = response.data.data;

      if (!tracks || tracks.length === 0) {
        throw new AppError("Playlist do Deezer não contém músicas ou não foi encontrada.");
      }

      const tracksWithPreview = tracks.filter((track) => track.preview);

      if (tracksWithPreview.length === 0) {
        logger.warn(playlistId, "Nenhuma música nesta playlist do Deezer possui prévia.");
        throw new AppError("Nenhuma música nesta playlist possui uma prévia de áudio.");
      }

      const randomTrack = tracksWithPreview[Math.floor(Math.random() * tracksWithPreview.length)]!;

      return {
        trackId: randomTrack.id,
        trackName: randomTrack.title,
        artistName: randomTrack.artist.name,
        previewUrl: randomTrack.preview,
      };
    } catch (error) {
      logger.error("Falha ao buscar música aleatória no Deezer.");

      // se a playlist não for encontrada
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        throw new AppError(`Playlist do Deezer com ID ${playlistId} não encontrada.`);
      }

      throw new AppError("Não foi possível obter uma música do Deezer.");
    }
  }
}
