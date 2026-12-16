import Request from "../models/request.js";
import Interest from "../models/interest.js";
import Contrato from "../models/contrato.js";


const createRequest = async (passengerId, data) => {
    const {
        regions,
        daysWeek,
        departureSchedule,
        scheduleReturn,
        description
    } = data;

    if (!regions || !daysWeek || !departureSchedule || !scheduleReturn) {
        const error = new Error("Regiões, dias e horários são obrigatórios");
        error.statusCode = 400;
        throw error;
    }

    const request = await Request.create({
        passengerId,
        regions,
        daysWeek,
        departureSchedule,
        scheduleReturn,
        description,
        status: "aberta"
    });

    return request;
};

const getAllRequest = async () => {
    return Request.find();
};

const getAvailableRequests = async () => {
    return Request.find({ status: "aberta" });
};

const getMyRequests = async (passengerId) => {
    return Request.find({ passengerId });
};

const getRequestById = async (id, userId, typeUser, role) => {
    const request = await Request.findById(id)
        .populate("passengerId", "name telephone");

    if (!request) {
        const error = new Error("Solicitação não encontrada");
        error.statusCode = 404;
        throw error;
    }

    const passengerId = request.passengerId?._id ?? request.passengerId;
    const isOwner = Boolean(passengerId && userId) &&
        passengerId.toString() === userId.toString();

    let isDriverAllowed = false;

    if (typeUser === "motorista") {
        if (request.status === "aberta") {
            isDriverAllowed = true;
        } else if (userId) {
            const [hasInterest, hasContract] = await Promise.all([
                Interest.exists({ requestId: request._id, driverId: userId }),
                Contrato.exists({ requestId: request._id, driverId: userId })
            ]);

            isDriverAllowed = Boolean(hasInterest || hasContract);
        }
    }

    if (!isOwner && role !== "admin" && !isDriverAllowed) {
        const error = new Error("Você não pode consultar esta solicitação");
        error.statusCode = 403;
        throw error;
    }

    return request;
};

const updateRequest = async (id, passengerId, data) => {
    const request = await Request.findById(id);

    if (!request) {
        const error = new Error("Solicitação não encontrada");
        error.statusCode = 404;
        throw error;
    }

    if (request.passengerId.toString() !== passengerId.toString()) {
        const error = new Error("Você não pode editar esta solicitação");
        error.statusCode = 403;
        throw error;
    }

    if (request.status !== "aberta") {
        const error = new Error("Somente solicitações abertas podem ser editadas");
        error.statusCode = 400;
        throw error;
    }

    const {
        regions,
        daysWeek,
        departureSchedule,
        scheduleReturn,
        description
    } = data;

    if (regions !== undefined) request.regions = regions;
    if (daysWeek !== undefined) request.daysWeek = daysWeek;
    if (departureSchedule !== undefined) request.departureSchedule = departureSchedule;
    if (scheduleReturn !== undefined) request.scheduleReturn = scheduleReturn;
    if (description !== undefined) request.description = description;

    await request.save();

    return request;
};

const deleteRequest = async (id, passengerId) => {
    const request = await Request.findById(id);

    if (!request) {
        const error = new Error("Solicitação não encontrada");
        error.statusCode = 404;
        throw error;
    }

    if (request.passengerId.toString() !== passengerId.toString()) {
        const error = new Error("Você não pode cancelar esta solicitação");
        error.statusCode = 403;
        throw error;
    }

    if (request.status !== "aberta") {
        const error = new Error("Somente solicitações abertas podem ser canceladas");
        error.statusCode = 400;
        throw error;
    }

    request.status = "cancelada";

    await request.save();

    return request;
};

const reopenRequest = async (id, passengerId) => {
    const old = await Request.findById(id);

    const fail = (message, statusCode) => {
        const error = new Error(message);
        error.statusCode = statusCode;
        throw error;
    };

    if (!old) fail("Solicitação não encontrada", 404);
    if (old.passengerId.toString() !== passengerId.toString()) {
        fail("Você não pode reabrir esta solicitação", 403);
    }
    if (!["cancelada", "concluída"].includes(old.status)) {
        fail("Somente solicitações encerradas podem ser reabertas", 400);
    }

    return createRequest(passengerId, old.toObject());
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