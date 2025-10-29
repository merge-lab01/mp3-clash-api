import { PrismaClient } from "@prisma/client";
import { AppError } from "../utils/appError.js";

const prisma = new PrismaClient();

export class PlayerService {
  async getAllPlayers() {
    return await prisma.player.findMany();
  }

  async getPlayerById(id: string) {
    const player = await prisma.player.findUnique({ where: { id } });

    if (!player) {
      throw new AppError("Jogador não encontrado", 404);
    }

    return player;
  }

  async createPlayer(data: { nickname: string; email: string }) {
    return prisma.player.create({
      data,
    });
  }

  async updatePlayer(id: string, data: Partial<{ nickname: string; email: string }>) {
    return prisma.player.update({
      where: { id },
      data,
    });
  }

  async deletePlayer(id: string) {
    await prisma.player.delete({ where: { id } });
  }
}
