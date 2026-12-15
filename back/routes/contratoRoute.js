import express from "express";
import contratoController from "../controllers/contratoController.js";

const router = express.Router();

router.get("/mine", contratoController.getMyContrato);

router.get("/:id", contratoController.getContractById);

router.patch("/:id/complete", contratoController.completeContract);

router.patch("/:id/cancel", contratoController.cancelContract);

export default router;