import { Router } from "express";
import { MatchService } from "../services/match.service.js";
import { MatchController } from "../controller/match.controller.js";
import { RoundService } from "../services/round.service.js";
import { DeezerService } from "../services/deezer.service.js";
const router = Router();

const deezerService = new DeezerService();
const roundService = new RoundService(deezerService);

const matchService = new MatchService(roundService);
const matchController = new MatchController(matchService);

/**
 * @swagger
 * tags:
 *   name: Matches
 *   description: Match management endpoints
 */

router.get("/", matchController.getAll);
router.post("/", matchController.create);
router.post("/join", matchController.joinMatch);
router.post("/:matchId/start", matchController.startMatch);
router.post("/:matchId/next", matchController.proceedMatch);

export default router;
