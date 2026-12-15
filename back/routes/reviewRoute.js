import express from "express";
import reviewController from "../controllers/reviewController.js";

const router = express.Router();

router.post("/contracts/:id/reviews", reviewController.createReview);

router.get("/users/:id/reviews", reviewController.getUserReviews);

router.delete("/reviews/:id", reviewController.deleteReview);

export default router;