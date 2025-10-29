import { z } from "zod";

export const createMatchSchema = z.object({
  body: {
    maxPlayers: z.number().int().min(1).max(2).optional,
  },
});

export const joinMatch = z.object({
  body: {
    inviteCode: z.string(),
  },
});
