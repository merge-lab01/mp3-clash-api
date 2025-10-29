import { Response, Request, NextFunction } from "express";
import { RoundService } from "../services/round.service.js";
import { MatchService } from "../services/match.service.js";
import { BaseController } from "./base.controller.js";
import { AppError } from "../utils/appError.js";

export class RoundController extends BaseController {
  private roundService: RoundService;
  private matchService: MatchService;

  constructor(roundService: RoundService, matchService: MatchService) {
    super();
    this.roundService = roundService;
    this.matchService = matchService;
  }

  submitGuess = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const { roundId } = req.params;

    if (!roundId) {
      throw new AppError("Round ID is required");
    }

    await this.handleRequest(req, res, next, async () => {
      const result = await this.roundService.submitGuess(roundId, req.body);

      // se o round NÃO acabou
      if (!result.isRoundOver) {
        return { guessResult: result };
      }

      // se o round ACABOU
      const nextRound = await this.matchService.proceedToNextRound(result.matchId);

      return {
        guessResult: result,
        nextRound,
      };
    });
  };
}
