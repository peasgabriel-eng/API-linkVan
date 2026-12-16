import Interest from "../models/interest.js";
import Request from "../models/request.js";
import Vehicle from "../models/vehicle.js";
import Contrato from "../models/contrato.js";

// Criar interesse
const createInterest = async (requestId, driverId, data) => {
    const { vehicleId, proposedPrice, message } = data;

    if (!vehicleId || proposedPrice === undefined) {
        const error = new Error("Veículo e valor proposto são obrigatórios");
        error.statusCode = 400;
        throw error;
    }

    if (
        typeof proposedPrice !== "number" ||
        !Number.isFinite(proposedPrice) ||
        proposedPrice <= 0
    ) {
        const error = new Error("Valor proposto inválido");
        error.statusCode = 400;
        throw error;
    }

    const request = await Request.findById(requestId);

    if (!request) {
        const error = new Error("Solicitação não encontrada");
        error.statusCode = 404;
        throw error;
    }

    if (request.status !== "aberta") {
        const error = new Error("Esta solicitação não está disponível");
        error.statusCode = 400;
        throw error;
    }

    const vehicle = await Vehicle.findById(vehicleId);

    if (!vehicle) {
        const error = new Error("Veículo não encontrado");
        error.statusCode = 404;
        throw error;
    }

    if (vehicle.driverId.toString() !== driverId.toString()) {
        const error = new Error("Este veículo não pertence a você");
        error.statusCode = 403;
        throw error;
    }

    if (vehicle.active === false) {
        const error = new Error("Veículo inativo");
        error.statusCode = 400;
        throw error;
    }

    const interestExists = await Interest.findOne({
        requestId,
        driverId
    });

    if (interestExists) {
        const error = new Error("Você já demonstrou interesse nesta solicitação");
        error.statusCode = 400;
        throw error;
    }

    const interest = await Interest.create({
        requestId,
        driverId,
        vehicleId,
        proposedPrice,
        message,
        status: "pendente"
    });

    return interest;
};

// Consultar interesses de uma solicitação
const getRequestInterests = async (requestId, passengerId) => {
    const request = await Request.findById(requestId);

    if (!request) {
        const error = new Error("Solicitação não encontrada");
        error.statusCode = 404;
        throw error;
    }

    if (request.passengerId.toString() !== passengerId.toString()) {
        const error = new Error("Esta solicitação não pertence a você");
        error.statusCode = 403;
        throw error;
    }

    const interests = await Interest.find({ requestId });

    return interests;
};

// Consultar meus interesses
const getMyInterests = async (driverId) => {
    const interests = await Interest.find({ driverId });

    return interests;
};

// Aceitar interesse
const acceptInterest = async (interestId, passengerId) => {
    const interest = await Interest.findById(interestId);

    if (!interest) {
        const error = new Error("Interesse não encontrado");
        error.statusCode = 404;
        throw error;
    }

    const request = await Request.findById(interest.requestId);

    if (!request) {
        const error = new Error("Solicitação não encontrada");
        error.statusCode = 404;
        throw error;
    }

    if (request.passengerId.toString() !== passengerId.toString()) {
        const error = new Error("Você não pode aceitar este interesse");
        error.statusCode = 403;
        throw error;
    }

    if (interest.status !== "pendente") {
        const error = new Error("Este interesse não está mais pendente");
        error.statusCode = 400;
        throw error;
    }

    if (request.status !== "aberta") {
        const error = new Error("Esta solicitação não está mais disponível");
        error.statusCode = 400;
        throw error;
    }

    const contract = await Contrato.create({
        requestId: request._id,
        passengerId: request.passengerId,
        driverId: interest.driverId,
        vehicleId: interest.vehicleId,
        interestId: interest._id
    });

    interest.status = "aceito";
    await interest.save();

    request.status = "contratada";
    await request.save();

    await Interest.updateMany(
        {
            requestId: request._id,
            _id: { $ne: interest._id },
            status: "pendente"
        },
        {
            status: "recusado"
        }
    );

    return contract;
};

// Recusar interesse
const rejectInterest = async (interestId, passengerId) => {
    const interest = await Interest.findById(interestId);

    if (!interest) {
        const error = new Error("Interesse não encontrado");
        error.statusCode = 404;
        throw error;
    }

    const request = await Request.findById(interest.requestId);

    if (!request) {
        const error = new Error("Solicitação não encontrada");
        error.statusCode = 404;
        throw error;
    }

    if (request.passengerId.toString() !== passengerId.toString()) {
        const error = new Error("Você não pode recusar este interesse");
        error.statusCode = 403;
        throw error;
    }

    if (request.status !== "aberta" || interest.status !== "pendente") {
        const error = new Error("Este interesse não pode mais ser recusado");
        error.statusCode = 400;
        throw error;
    }

    interest.status = "recusado";

    await interest.save();

    return interest;
};

// Retirar meu interesse
const withdrawInterest = async (interestId, driverId) => {
    const interest = await Interest.findById(interestId);

    if (!interest) {
        const error = new Error("Interesse não encontrado");
        error.statusCode = 404;
        throw error;
    }

    if (interest.driverId.toString() !== driverId.toString()) {
        const error = new Error("Este interesse não pertence a você");
        error.statusCode = 403;
        throw error;
    }

    if (interest.status !== "pendente") {
        const error = new Error("Este interesse não pode mais ser retirado");
        error.statusCode = 400;
        throw error;
    }

    interest.status = "encerrado";

    await interest.save();

    return interest;
};

export default {
    createInterest,
    getRequestInterests,
    getMyInterests,
    acceptInterest,
    rejectInterest,
    withdrawInterest
};