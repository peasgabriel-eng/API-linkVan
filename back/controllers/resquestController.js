import requestService from "../services/requestService.js";

const createRequest = async (req, res, next) => {
    try {
        const request = await requestService.createRequest(
            req.user._id,
            req.body
        );

        return res.status(201).json({
            message: "Solicitação criada com sucesso",
            data: request
        });

    } catch (error) {
        next(error);
    }
};

const getAllRequest = async (req, res, next) => {
    try {
        const requests = await requestService.getAllRequest();

        return res.status(200).json({
            message: "Solicitações encontradas com sucesso",
            total: requests.length,
            data: requests
        });

    } catch (error) {
        next(error);
    }
};

const getAvailableRequests = async (req, res, next) => {
    try {
        const requests = await requestService.getAvailableRequests();

        return res.status(200).json({
            message: "Solicitações disponíveis encontradas",
            total: requests.length,
            data: requests
        });

    } catch (error) {
        next(error);
    }
};

const getMyRequests = async (req, res, next) => {
    try {
        const requests = await requestService.getMyRequests(
            req.user._id
        );

        return res.status(200).json({
            message: "Suas solicitações foram encontradas",
            total: requests.length,
            data: requests
        });

    } catch (error) {
        next(error);
    }
};

const getRequestById = async (req, res, next) => {
    try {
        const request = await requestService.getRequestById(
            req.params.id,
            req.user._id,
            req.user.typeUser,
            req.user.role
        )
        .populate("passengerId", "name telephone");

        return res.status(200).json({
            message: "Solicitação encontrada com sucesso",
            data: request
        });

    } catch (error) {
        next(error);
    }
};

const updateRequest = async (req, res, next) => {
    try {
        const request = await requestService.updateRequest(
            req.params.id,
            req.user._id,
            req.body
        );

        return res.status(200).json({
            message: "Solicitação atualizada com sucesso",
            data: request
        });

    } catch (error) {
        next(error);
    }
};

const deleteRequest = async (req, res, next) => {
    try {
        const request = await requestService.deleteRequest(
            req.params.id,
            req.user._id
        );

        return res.status(200).json({
            message: "Solicitação cancelada com sucesso",
            data: request
        });

    } catch (error) {
        next(error);
    }
};

const reopenRequest = async (req, res, next) => {
    try {
        const request = await requestService.reopenRequest(req.params.id, req.user._id);
        return res.status(201).json({ message: "Solicitação reaberta", data: request });
    } catch (error) {
        next(error);
    }
};

export default {
    createRequest,
    getAllRequest,
    getAvailableRequests,
    getMyRequests,
    getRequestById,
    updateRequest,
    deleteRequest,
    reopenRequest
};