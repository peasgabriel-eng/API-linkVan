import express from "express";
import interestController from "../controllers/interestController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import driverMiddleware from "../middlewares/driverMiddleware.js";
import passengerMiddleware from "../middlewares/passengerMiddleware.js";

const router = express.Router();

router.post(
    "/requests/:id/interests",
    authMiddleware,
    driverMiddleware,
    interestController.createInterest
);

router.get(
    "/requests/:id/interests",
    authMiddleware,
    passengerMiddleware,
    interestController.getRequestInterests
);

router.get(
    "/interests/mine",
    authMiddleware,
    driverMiddleware,
    interestController.getMyInterests
);

router.patch(
    "/interests/:id/accept",
    authMiddleware,
    passengerMiddleware,
    interestController.acceptInterest
);

router.patch(
    "/interests/:id/reject",
    authMiddleware,
    passengerMiddleware,
    interestController.rejectInterest
);

router.patch(
    "/interests/:id/withdraw",
    authMiddleware,
    driverMiddleware,
    interestController.withdrawInterest
);

export default router;