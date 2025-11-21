import { Router } from "express";
import playlistController from "../controllers/playlist.controller.js";

const router = Router();

router.get("/", playlistController.traerPlaylists); 
router.get("/:id", playlistController.traerPlaylistPorId);

export default router;
