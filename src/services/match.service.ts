import { PrismaClient } from "@prisma/client";
import { nanoid } from "nanoid";
import { AppError } from "../utils/appError.js";
import { RoundService } from "./round.service.js";
import { logger } from "../config/logger.js";

const prisma = new PrismaClient();

export class MatchService {
  constructor(private roundService: RoundService) {}

  async getAllMatches() {
    return await prisma.match.findMany();
  }

  async createMatch(data: { hostId: string; playlistId: string; maxPlayers: number }) {
    const inviteCode = nanoid(6);

    return await prisma.match.create({
      data: {
        hostID: data.hostId,
        maxPlayers: data.maxPlayers,
        inviteCode: inviteCode,
        playlistId: data.playlistId,
        playerMatches: {
          create: {
            playerId: data.hostId,
          },
        },
      },
      include: {
        playerMatches: true,
      },
    });
  }

  /**
   * Adiciona um novo jogador à partida
   */
  async joinMatch(data: { inviteCode: string; playerId: string }) {
    const match = await prisma.match.findUnique({
      where: { inviteCode: data.inviteCode },
      include: { _count: { select: { playerMatches: true } } },
    });

    if (!match) throw new AppError("Sala não encontrada", 404);

    if (match.status !== "PENDING")
      throw new AppError("Esta partida já começou ou foi finalizada.", 403);

    if (match._count.playerMatches >= match.maxPlayers)
      throw new AppError("Esta sala está cheia.", 403);

    return prisma.match.update({
      where: { id: match.id },
      data: {
        playerMatches: { create: { playerId: data.playerId } },
      },
    });
  }

  /**
   * Inicia a partida e cria o primeiro round
   */
  async startMatch(matchId: string, data: { hostId: string }) {
    // const match = await prisma.match.findUnique({
    //   where: { id: data.matchId },
    // });
    // ... verificações de anfitrião, status e número de jogadores ...

    return prisma.$transaction(async (tx) => {
      const match = await tx.match.update({
        where: { id: matchId, status: "PENDING" },
        data: { status: "IN_PROGRESS" },
      });

      const round = await this.roundService.createRound(tx, match.playlistId, matchId, 1);

      return { match, round };
    });
  }

  /**
   * Verifica o estado da partida e cria o próximo round, ou finaliza o jogo.
   */
  async proceedToNextRound(matchId: string) {
    const match = await prisma.match.findUnique({
      where: { id: matchId },
      include: { _count: { select: { rounds: true } } },
    });

    if (!match) throw new AppError("Partida não encontrada");

    // VERIFICA SE O JOGO ACABOU
    if (match._count.rounds >= match.maxRounds) {
      return this.end(matchId);
    }

    const nextRoundNumber = match._count.rounds + 1;

    // CRIA O PROXIMO ROUND
    const nextRound = this.roundService.createRound(
      prisma,
      match.playlistId,
      matchId,
      nextRoundNumber
    );
    return nextRound;
  }

  /**
   * Finaliza a partida, define o vencedor e atualiza o status
   */
  async end(matchId: string) {
    logger.info(matchId, "Finalizando partida...");

    const playersInMatch = await prisma.playerMatches.findMany({
      where: { matchId },
      orderBy: { score: "desc" },
    });

    const winnerId = playersInMatch[0]?.playerId ?? null;

    const finishedMatch = await prisma.match.update({
      where: { id: matchId },
      data: {
        status: "FINISHED",
        winnerId: winnerId,
        finishedAt: new Date(),
      },
    });

    return finishedMatch;
  }
}
