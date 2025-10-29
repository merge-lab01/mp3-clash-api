import { Router } from "express";
import { RoundController } from "../controller/router.controller.js";
import { RoundService } from "../services/round.service.js";
import { DeezerService } from "../services/deezer.service.js";
import { MatchService } from "../services/match.service.js";

const router = Router();

const deezerService = new DeezerService();

const roundService = new RoundService(deezerService);
const matchService = new MatchService(roundService);

const roundController = new RoundController(roundService, matchService);

router.post("/:roundId/guess", roundController.submitGuess);

export default router;
