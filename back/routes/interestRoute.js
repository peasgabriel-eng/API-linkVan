import express from "express";
import interestController from "../controllers/interestController.js";


const router = express.Router();


router.post("/requests/:id/interests", interestController.createInterest)

router.get("/requests/:id/interests",interestController.getRequestInterests)

router.get("/interests/mine", interestController.getMyInterests)

router.patch("/interests/:id/accept", interestController.acceptInterest)

router.patch("/interests/:id/reject", interestController.rejectInterest)

router.patch("/interests/:id/withdraw", interestController.withdrawInterest)


export default router;