import express from "express";
import availabilityController from "../controllers/availabilityController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import driverMiddleware from "../middlewares/driverMiddleware.js";

const router = express.Router();

router.post(
    "/",
    authMiddleware,
    driverMiddleware,
    availabilityController.createAvailability
);

router.get(
    "/",
    authMiddleware,
    availabilityController.getAllAvailabilty
);

router.get(
    "/mine",
    authMiddleware,
    driverMiddleware,
    availabilityController.getMyAvailability
);

router.get(
    "/:id",
    authMiddleware,
    availabilityController.getAvailabilityById
);

router.patch(
    "/:id",
    authMiddleware,
    driverMiddleware,
    availabilityController.updateAvailability
);

router.delete(
    "/:id",
    authMiddleware,
    driverMiddleware,
    availabilityController.deleteAvaibility
);

export default router;