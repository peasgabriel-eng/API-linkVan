import Contrato from "../models/contrato.js";
import Request from "../models/request.js";

// Consultar meus contratos
const getMyContrato = async (userId) => {
    const services = await Contrato.find({
        $or: [
            { passengerId: userId },
            { driverId: userId }
        ]
    });

    return services;
};

// Consultar contrato pelo ID
const getContractById = async (contractId, userId, role) => {
    const contract = await Contrato.findById(contractId);

    if (!contract) {
        const error = new Error("Contrato não encontrado");
        error.statusCode = 404;
        throw error;
    }

    const isPassenger =
        contract.passengerId.toString() === userId.toString();

    const isDriver =
        contract.driverId.toString() === userId.toString();

    if (!isPassenger && !isDriver && role !== "admin") {
        const error = new Error("Você não pode consultar este contrato");
        error.statusCode = 403;
        throw error;
    }

    return contract;
};

// Concluir contrato
const completeContract = async (contractId, userId) => {
    const contract = await Contrato.findById(contractId);

    if (!contract) {
        const error = new Error("Contrato não encontrado");
        error.statusCode = 404;
        throw error;
    }

    if (contract.driverId.toString() !== userId.toString()) {
        const error = new Error("Você não pode concluir este contrato");
        error.statusCode = 403;
        throw error;
    }

    if (contract.status !== "ativa") {
        const error = new Error("Somente contratos ativos podem ser concluídos");
        error.statusCode = 400;
        throw error;
    }

    contract.status = "concluída";
    await contract.save();

    await Request.findByIdAndUpdate(
        contract.requestId,
        { status: "concluída" }
    );

    return contract;
};

// Cancelar contrato
const cancelContract = async (contractId, userId, role) => {
    const contract = await Contrato.findById(contractId);

    if (!contract) {
        const error = new Error("Contrato não encontrado");
        error.statusCode = 404;
        throw error;
    }

    const isPassenger =
        contract.passengerId.toString() === userId.toString();

    const isDriver =
        contract.driverId.toString() === userId.toString();

    if (!isPassenger && !isDriver && role !== "admin") {
        const error = new Error("Você não pode cancelar este contrato");
        error.statusCode = 403;
        throw error;
    }

    if (contract.status !== "ativa") {
        const error = new Error("Somente contratos ativos podem ser cancelados");
        error.statusCode = 400;
        throw error;
    }

    contract.status = "cancelada";
    await contract.save();

    await Request.findByIdAndUpdate(
        contract.requestId,
        { status: "cancelada" }
    );

    return contract;
};

export default {
    getMyContrato,
    getContractById,
    completeContract,
    cancelContract
};