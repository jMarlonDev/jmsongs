import express, { Router } from "express";

import { createFragmentController, getAllFragmentsController, getFragmentByIdController, updateFragmentController, deleteFragmentController, getFragmentsBySongIdController, addFragmentToSongController, removeFragmentFromSongController } from "../controllers/fragmentControllers.js";

const router = Router();

// Rutas de relación con songs (deben ir antes de /:id)
router.get("/song/:songId", getFragmentsBySongIdController);
router.post("/song/:songId/:fragmentId", addFragmentToSongController);
router.delete("/song/:songId/:fragmentId", removeFragmentFromSongController);

// CRUD de fragments
router.post("/", createFragmentController);
router.get("/", getAllFragmentsController);
router.get("/:id", getFragmentByIdController);
router.put("/:id", updateFragmentController);
router.delete("/:id", deleteFragmentController);

export default router;
