import Request from "../models/request.js";

const createRequest = async (data) => {
    const { passengerId, regions, daysWeek, departureSchedule, scheduleReturn, description, status } = data

    if (!passengerId || !regions || !daysWeek || !departureSchedule) {
        const error = new Error("PassageiroId, regiões, dias e horários são obrigatórios")
        error.statusCode = 400
        throw error
    }

    const request = await Request.create({
        passengerId,
        regions,
        daysWeek,
        departureSchedule,
        scheduleReturn,
        description,
        status
    })

    return {
        _id: request._id,
        passengerId: request.passengerId,
        regions: request.regions,
        daysWeek: request.daysWeek,
        departureSchedule: request.departureSchedule,
        scheduleReturn: request.scheduleReturn,
        description: request.description,
        createdAt: request.createdAt,
        updatedAt: request.updatedAt
    }
}

const getAllRequest = async () => {
    return Request.find()
}

const getAvailableRequests = async () => {
    const requests = await Request.find({ status: "aberta" });

    return requests;
};

const getMyRequests = async (passengerId) => {
    const requests = await Request.find({ passengerId });

    return requests;
};

const getRequestById = async (id) => {
    const request = await Request.findById(id);

    if (!request) {
        const error = new Error("Pedido não encontrado")
        error.statusCode = 404
        throw error
    }
    return request
}


const updateRequest = async (id, data) => {
    const request = await Request.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true
    })

    if (!request) {
        const error = new Error("Pedido não encontrado")
        error.statusCode = 404
        throw error
    }

    return request
}

const deleteRequest = async (id) => {
    const request = await Request.findByIdAndDelete(id)

    if (!request) {
        const error = new Error("Solicitação não encontrada")
        error.statusCode = 404
        throw error
    }

    return request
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
