import express from "express";
import availabilityController from "../controllers/availabilityController.js";


const router = express.Router();

router.post("/", availabilityController.createAvailability)

router.get("/", availabilityController.getAllAvailabilty)

router.get("/:id", availabilityController.getAvailabilityById)

router.patch("/:id", availabilityController.updateAvailability)

router.delete("/:id", availabilityController.deleteAvaibility)


export default router;