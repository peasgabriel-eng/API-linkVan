import Review from "../models/review.js";
import Contrato from "../models/contrato.js";

const createReview = async (contractId, data) => {
    const { passengerId, rating, comment } = data;

    
    const contract = await Contrato.findById(contractId);

    if (!contract) {
        const error = new Error("Contrato não encontrado.");
        error.statusCode = 404;
        throw error;
    }

    
    if (contract.status !== "concluída") {
        const error = new Error("Só é possível avaliar contratos concluídos.");
        error.statusCode = 400;
        throw error;
    }

    
    if (String(contract.passengerId) !== String(passengerId)) {
        const error = new Error("Você não pode avaliar este contrato.");
        error.statusCode = 403;
        throw error;
    }

    
    const existingReview = await Review.findOne({ contractId });

    if (existingReview) {
        const error = new Error("Este contrato já possui uma avaliação.");
        error.statusCode = 400;
        throw error;
    }

    
    const review = await Review.create({
        contractId,
        passengerId,
        driverId: contract.driverId,
        rating,
        comment
    });

    return review;
};

const getUserReviews = async (userId) => {
    const reviews = await Review.find({
        driverId: userId
    }).sort({ createdAt: -1 });

    return reviews;
};

const deleteReview = async (reviewId, passengerId) => {
    const review = await Review.findById(reviewId);

    if (!review) {
        const error = new Error("Avaliação não encontrada.");
        error.statusCode = 404;
        throw error;
    }

    if (String(review.passengerId) !== String(passengerId)) {
        const error = new Error("Você não pode excluir esta avaliação.");
        error.statusCode = 403;
        throw error;
    }

    await Review.findByIdAndDelete(reviewId);

    return review;
};

export default {
    createReview,
    getUserReviews,
    deleteReview
};