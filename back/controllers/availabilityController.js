import availabilityService from "../services/availabilityService.js";

const createAvailability = async (req, res, next) => {
    try {
        const availability = await availabilityService.createAvailability(
            req.user._id,
            req.body
        );

        return res.status(201).json({
            message: "Disponibilidade cadastrada com sucesso",
            data: availability
        });

    } catch (error) {
        next(error);
    }
};

const getAllAvailabilty = async (req, res, next) => {
    try {
        const availability = await availabilityService.getAllAvailabilty();

        return res.status(200).json({
            message: "Disponibilidades encontradas com sucesso",
            total: availability.length,
            data: availability
        });

    } catch (error) {
        next(error);
    }
};

const getMyAvailability = async (req, res, next) => {
    try {
        const availability = await availabilityService.getMyAvailability(
            req.user._id
        );

        return res.status(200).json({
            message: "Suas disponibilidades foram encontradas",
            total: availability.length,
            data: availability
        });

    } catch (error) {
        next(error);
    }
};

const getAvailabilityById = async (req, res, next) => {
    try {
        const availability = await availabilityService.getAvailabilityById(
            req.params.id,
            req.user._id
        );

        return res.status(200).json({
            message: "Disponibilidade encontrada com sucesso",
            data: availability
        });

    } catch (error) {
        next(error);
    }
};

const updateAvailability = async (req, res, next) => {
    try {
        const availability = await availabilityService.updateAvailability(
            req.params.id,
            req.user._id,
            req.body
        );

        return res.status(200).json({
            message: "Disponibilidade atualizada com sucesso",
            data: availability
        });

    } catch (error) {
        next(error);
    }
};

const deleteAvaibility = async (req, res, next) => {
    try {
        const availability = await availabilityService.deleteAvaibility(
            req.params.id,
            req.user._id
        );

        return res.status(200).json({
            message: "Disponibilidade desativada com sucesso",
            data: availability
        });

    } catch (error) {
        next(error);
    }
};

export default {
    createAvailability,
    getAllAvailabilty,
    getMyAvailability,
    getAvailabilityById,
    updateAvailability,
    deleteAvaibility
};