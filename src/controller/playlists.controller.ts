import { NextFunction, Request, Response } from "express";
import { BaseController } from "./base.controller.js";
import { AVALIABLE_PLAYLISTS } from "../config/playlists.config.js";

export class PlaylistController extends BaseController {
  constructor() {
    super();
  }
  getAll = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      return res.json(AVALIABLE_PLAYLISTS);
    });
  };
}
