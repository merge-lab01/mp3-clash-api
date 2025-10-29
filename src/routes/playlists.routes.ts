import { Router } from "express";
import { PlaylistController } from "../controller/playlists.controller.js";
const router = Router();

const playlistController = new PlaylistController();

router.get("/", playlistController.getAll);

export default router;
