import Contrato from "../models/contrato.js";

const getMyContrato = async (userId) => {
    const services = await Contrato.find({
        $or: [
            { passengerId: userId },
            { driverId: userId }
        ]
    })

    return services
}

const getContractById = async (contractId) => {
    const contract = await Contrato.findById(contractId);

    if (!contract) {
        const error = new Error("Contrato não encontrado.");
        error.statusCode = 404;
        throw error;
    }

    return contract;
};

const completeContract = async (contractId) => {
    const contract = await Contrato.findById(contractId);

    if (!contract) {
        const error = new Error("Contrato não encontrado.");
        error.statusCode = 404;
        throw error;
    }

    if (contract.status !== "ativa") {
        const error = new Error("Somente contratos ativos podem ser concluídos.");
        error.statusCode = 400;
        throw error;
    }

    contract.status = "concluída";

    await contract.save();

    return contract;
};

const cancelContract = async (contractId) => {
    const contract = await Contrato.findById(contractId);

    if (!contract) {
        const error = new Error("Contrato não encontrado.");
        error.statusCode = 404;
        throw error;
    }

    if (contract.status !== "ativa") {
        const error = new Error("Somente contratos ativos podem ser cancelados.");
        error.statusCode = 400;
        throw error;
    }

    contract.status = "cancelada";

    await contract.save();

    return contract;
};

export default {
    getMyContrato,
    getContractById,
    completeContract,
    cancelContract
}