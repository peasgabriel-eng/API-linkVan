import express from "express";
import userController from "../controllers/vehicleControlle.js";
import vehicleControlle from "../controllers/vehicleControlle.js";

const router = express.Router();

router.post("/",vehicleControlle.createVehicle)

router.get("/",vehicleControlle.getAllVeh)

router.get("/:id",vehicleControlle.getVehById)

router.patch("/:id",vehicleControlle.updateVeh)

router.delete("/:id",vehicleControlle.deleteVeh)

export default router;