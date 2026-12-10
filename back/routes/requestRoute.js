import express from "express";
import requestController from "../controllers/resquestController.js";


const router = express.Router();

router.post("/", requestController.createRequest);

router.get("/", requestController.getAllRequest);

router.get("/available", requestController.getAvailableRequests);

router.get("/:passengerId", requestController.getMyRequests);

router.get("/:id/id", requestController.getRequestById);

router.put("/:id",requestController.updateRequest);

router.delete("/:id", requestController.deleteRequest)

export default router;