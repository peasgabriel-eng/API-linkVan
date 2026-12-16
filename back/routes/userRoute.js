import express from "express";
import userController from "../controllers/userController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import adminMiddleware from "../middlewares/adminMiddleware.js";

const router = express.Router();

router.get(
    "/me",
    authMiddleware,
    userController.getMe
);

router.put(
    "/me",
    authMiddleware,
    userController.updateUser
);

router.get(
    "/",
    authMiddleware,
    adminMiddleware,
    userController.getAllUser
);

router.get(
    "/:id",
    authMiddleware,
    adminMiddleware,
    userController.getUserById
);

router.delete(
    "/:id",
    authMiddleware,
    adminMiddleware,
    userController.deleteUser
);

export default router;