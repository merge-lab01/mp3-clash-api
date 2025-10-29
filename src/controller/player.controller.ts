import { NextFunction, Response, Request } from "express";
import { BaseController } from "./base.controller.js";
import { PlayerService } from "../services/player.service.js";

export class PlayerController extends BaseController {
  constructor(private playerService: PlayerService) {
    super();
  }

  getAll = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      return await this.playerService.getAllPlayers();
    });
  };

  getPlayer = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      const { id } = req.params;

      if (!id) {
        throw new Error("Player ID is required");
      }

      return await this.playerService.getPlayerById(id);
    });
  };

  create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      return await this.playerService.createPlayer(req.body);
    });
  };

  update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const { id } = req.params;

    if (!id) {
      throw new Error("Player ID is required");
    }

    await this.handleRequest(req, res, next, async () => {
      return await this.playerService.updatePlayer(id, req.body);
    });
  };

  delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      const { id } = req.params;

      if (!id) {
        throw new Error("Player ID is required");
      }

      await this.playerService.deletePlayer(id);
      return null;
    });
  };
}
