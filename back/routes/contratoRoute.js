import express from "express";
import contratoController from "../controllers/contratoController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import driverMiddleware from "../middlewares/driverMiddleware.js";

const router = express.Router();

router.get(
    "/mine",
    authMiddleware,
    contratoController.getMyContrato
);

router.get(
    "/:id",
    authMiddleware,
    contratoController.getContractById
);

router.patch(
    "/:id/complete",
    authMiddleware,
    driverMiddleware,
    contratoController.completeContract
);

router.patch(
    "/:id/cancel",
    authMiddleware,
    contratoController.cancelContract
);

export default router;