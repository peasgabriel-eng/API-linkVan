import express from "express";
import reviewController from "../controllers/reviewController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import passengerMiddleware from "../middlewares/passengerMiddleware.js";

const router = express.Router();

router.post(
    "/contracts/:id/reviews",
    authMiddleware,
    passengerMiddleware,
    reviewController.createReview
);

router.get(
    "/users/:id/reviews",
    reviewController.getUserReviews
);

router.delete(
    "/reviews/:id",
    authMiddleware,
    reviewController.deleteReview
);

export default router;