import requestService from "../services/requestService.js"

const createRequest = async (req, res) => {
    try {
        const request = await requestService.createRequest(req.body)

        res.status(201).json({
            message: "Solicitação criada com sucesso!",
            data: request
        })

    } catch (error) {
        res.status(error.statusCode || 500).json({
            message: error.message || "Erro ao criar solicitação"
        })
    }
}

const getAllRequest = async (req, res, next) => {
    try {
        const request = await requestService.getAllRequest()

        res.status(200).json({
            message: "Disponibilidades encontradas com sucesso",
            total: request.length,
            data: request
        })

    } catch (error) {
        next(error)
    }
}

const getAvailableRequests = async (req, res, next) => {
    try {
        const requests = await requestService.getAvailableRequests();

        res.status(200).json({
            message: "Solicitações disponíveis encontradas com sucesso!",
            total: requests.length,
            data: requests
        });

    } catch (error) {
        next(error);
    }
};

const getMyRequests = async (req, res, next) => {
    try {
        const requests = await requestService.getMyRequests(req.params.passengerId);

        res.status(200).json({
            message: "Suas solicitações foram encontradas com sucesso!",
            total: requests.length,
            data: requests
        });

    } catch (error) {
        next(error);
    }
};

const getRequestById = async (req, res, next) => {
    try {

        console.log("ola")
        const request = await requestService.getRequestById(req.params.id)

        res.status(200).json({
            message: "Solicitação encontrado com sucesso",
            data: request
        })
    } catch (error) {
        next(error)
    }
}


const updateRequest = async (req, res, next) => {
    try { 
        const request = await requestService.updateRequest(req.params.id, req.body)

        res.status(200).json({
            message: "Solicitação editado com sucesso",
            data: request
        })
    } catch (error) {
        next(error)
    }
}

const deleteRequest = async (req, res) => {
    try {
        await requestService.deleteRequest(req.params.id)

        return res.status(200).json({
            message: "Solicitação excluída com sucesso!"
        })
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            error: error.message
        })
    }
}

export default {
    createRequest,
    getAllRequest,
    getAvailableRequests,
    getMyRequests,
    getRequestById,
    updateRequest,
    deleteRequest
}
