import { Router } from "express";
import { PlayerController } from "../controller/player.controller.js";
import { PlayerService } from "../services/player.service.js";
const router = Router();

const playerService = new PlayerService();
const playerController = new PlayerController(playerService);

router.get("/", playerController.getAll);
router.post("/", playerController.create);
router.delete("/:id", playerController.delete);
router.get("/:id", playerController.getPlayer);
router.patch("/:id", playerController.update);

export default router;
