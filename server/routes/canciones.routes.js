import { Router } from "express";
import cancionesController from "../controllers/canciones.controller.js";

const router = Router();

router.get("/", cancionesController.traerCanciones);
router.get("/:id", cancionesController.traerCancionPorId);

export default router;
