import { Router } from "express";
import playersRoutes from "./players.routes.js";
import playlistRoutes from "./playlists.routes.js";
import matchRoutes from "./match.routes.js";
import roundRoutes from "./rounds.routes.js";

const apiRouter = Router();

apiRouter.use("/players", playersRoutes);
apiRouter.use("/playlists", playlistRoutes);
apiRouter.use("/matches", matchRoutes);
apiRouter.use("/rounds", roundRoutes);

export default apiRouter;
