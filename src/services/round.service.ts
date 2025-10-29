import { PrismaClient, Prisma } from "@prisma/client";
import { AppError } from "../utils/appError.js";
import { DeezerService } from "./deezer.service.js";

const prisma = new PrismaClient();

export class RoundService {
  constructor(private deezerService: DeezerService) {}

  /**
   * Cria um novo round para uma partida com um número de round específico.
   */
  async createRound(
    tx: Prisma.TransactionClient,
    playlistId: string,
    matchId: string,
    roundNumber: number
  ) {
    const track = await this.deezerService.getRandomTrack(playlistId);

    if (!track) {
      throw new AppError("Não foi possível encontrar uma nova música para o round.");
    }

    return tx.round.create({
      data: {
        roundNumber,
        trackId: track.trackId.toString(),
        trackName: track.trackName,
        artistName: track.artistName,
        previewUrl: track.previewUrl,
        match: {
          connect: {
            id: matchId,
          },
        },
      },
    });
  }

  /**
   * Processa o palpite de um jogador para um round específico.
   * Retorna se o palpite estava correto e se o round terminou.
   */
  async submitGuess(roundId: string, data: { playerId: string; guess: string }) {
    const round = await prisma.round.findUnique({ where: { id: roundId } });

    if (!round || round.status !== "IN_PROGRESS") {
      throw new AppError("Round não encontrado ou já finalizado.");
    }

    const isCorrect = data.guess.trim().toLowerCase() === round.trackName.toLowerCase();

    if (isCorrect) {
      await prisma.$transaction([
        prisma.playerMatches.update({
          where: { playerId_matchId: { playerId: data.playerId, matchId: round.matchId } },
          data: { score: { increment: 100 } },
        }),

        prisma.round.update({
          where: { id: roundId },
          data: {
            status: "FINISHED",
            outcome: "CORRECT_GUESS",
            winnerId: data.playerId,
            finished: new Date(),
          },
        }),
      ]);
    }

    return {
      isCorrect,
      isRoundOver: isCorrect,
      matchId: round.matchId,
    };
  }

  async skipRound(roundId: string) {}
}
