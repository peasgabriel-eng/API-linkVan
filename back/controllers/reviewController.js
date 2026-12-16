import reviewService from "../services/reviewService.js";

const createReview = async (req, res, next) => {
    try {
        const review = await reviewService.createReview(
            req.params.id,
            req.user._id,
            req.body
        );

        return res.status(201).json({
            message: "Avaliação criada com sucesso",
            data: review
        });

    } catch (error) {
        next(error);
    }
};

const getUserReviews = async (req, res, next) => {
    try {
        const reviews = await reviewService.getUserReviews(
            req.params.id
        );

        return res.status(200).json({
            message: "Avaliações encontradas com sucesso",
            data: reviews
        });

    } catch (error) {
        next(error);
    }
};

const deleteReview = async (req, res, next) => {
    try {
        const review = await reviewService.deleteReview(
            req.params.id,
            req.user._id,
            req.user.role
        );

        return res.status(200).json({
            message: "Avaliação excluída com sucesso",
            data: review
        });

    } catch (error) {
        next(error);
    }
};

export default {
    createReview,
    getUserReviews,
    deleteReview
};