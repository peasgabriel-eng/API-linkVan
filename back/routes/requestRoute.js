import express from "express";
import requestController from "../controllers/resquestController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import passengerMiddleware from "../middlewares/passengerMiddleware.js";
import driverMiddleware from "../middlewares/driverMiddleware.js";
import adminMiddleware from "../middlewares/adminMiddleware.js";

const router = express.Router();

router.post(
    "/",
    authMiddleware,
    passengerMiddleware,
    requestController.createRequest
);

router.get(
    "/",
    authMiddleware,
    adminMiddleware,
    requestController.getAllRequest
);

router.get(
    "/available",
    authMiddleware,
    driverMiddleware,
    requestController.getAvailableRequests
);

router.get(
    "/mine",
    authMiddleware,
    passengerMiddleware,
    requestController.getMyRequests
);

router.get(
    "/:id",
    authMiddleware,
    requestController.getRequestById
);

router.put(
    "/:id",
    authMiddleware,
    passengerMiddleware,
    requestController.updateRequest
);

router.delete(
    "/:id",
    authMiddleware,
    passengerMiddleware,
    requestController.deleteRequest
);

router.post("/:id/reopen", authMiddleware, passengerMiddleware, requestController.reopenRequest);

export default router;