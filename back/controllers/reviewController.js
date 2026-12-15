import reviewService from "../services/reviewService.js";

const createReview = async (req, res) => {
    try {
        const { id } = req.params;
        const { passengerId, rating, comment } = req.body;

        if (!passengerId || !rating) {
            return res.status(400).json({
                error: "Passageiro e nota são obrigatórios."
            });
        }

        const review = await reviewService.createReview(id, {
            passengerId,
            rating,
            comment
        });

        return res.status(201).json({
            message: "Avaliação criada com sucesso!",
            review
        });

    } catch (error) {
        return res.status(error.statusCode || 500).json({
            error: error.message
        });
    }
};

const getUserReviews = async (req, res) => {
    try {
        const { id } = req.params;

        const reviews = await reviewService.getUserReviews(id);

        return res.status(200).json({
            message: "Avaliações encontradas com sucesso!",
            reviews
        });

    } catch (error) {
        return res.status(error.statusCode || 500).json({
            error: error.message
        });
    }
};

const deleteReview = async (req, res) => {
    try {
        const { id } = req.params;
        const { passengerId } = req.body;

        if (!passengerId) {
            return res.status(400).json({
                error: "ID do passageiro é obrigatório."
            });
        }

        const review = await reviewService.deleteReview(id, passengerId);

        return res.status(200).json({
            message: "Avaliação excluída com sucesso!",
            review
        });

    } catch (error) {
        return res.status(error.statusCode || 500).json({
            error: error.message
        });
    }
};

export default {
    createReview,
    getUserReviews,
    deleteReview
};