import express from "express";
import vehicleControlle from "../controllers/vehicleControlle.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import driverMiddleware from "../middlewares/driverMiddleware.js";

const router = express.Router();

router.post(
    "/",
    authMiddleware,
    driverMiddleware,
    vehicleControlle.createVehicle
);

router.get(
    "/",
    authMiddleware,
    vehicleControlle.getAllVeh
);

router.get(
    "/:id",
    authMiddleware,
    vehicleControlle.getVehById
);

router.patch(
    "/:id",
    authMiddleware,
    vehicleControlle.updateVeh
);

router.delete(
    "/:id",
    authMiddleware,
    vehicleControlle.deleteVeh
);

export default router;