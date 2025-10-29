import { NextFunction, Response, Request } from "express";
import { BaseController } from "./base.controller.js";
import { MatchService } from "../services/match.service.js";
import { AppError } from "../utils/appError.js";

export class MatchController extends BaseController {
  constructor(private matchService: MatchService) {
    super();
  }

  getAll = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      return await this.matchService.getAllMatches();
    });
  };

  create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      return await this.matchService.createMatch(req.body);
    });
  };

  joinMatch = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      return await this.matchService.joinMatch(req.body);
    });
  };

  startMatch = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const { matchId } = req.params;

    if (!matchId) {
      throw new AppError("Match ID is required");
    }

    await this.handleRequest(req, res, next, async () => {
      return await this.matchService.startMatch(matchId, req.body);
    });
  };

  proceedMatch = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const { matchId } = req.params;

    if (!matchId) {
      throw new AppError("Match ID is required");
    }

    await this.handleRequest(req, res, next, async () => {
      return await this.matchService.proceedToNextRound(matchId);
    });
  };
}
