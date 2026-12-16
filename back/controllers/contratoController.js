import contratoService from "../services/contratoService.js";

const getMyContrato = async (req, res, next) => {
    try {
        const services = await contratoService.getMyContrato(
            req.user._id
        );

        return res.status(200).json({
            message: "Seus contratos foram encontrados com sucesso!",
            data: services
        });

    } catch (error) {
        next(error);
    }
};

const getContractById = async (req, res, next) => {
    try {
        const contract = await contratoService.getContractById(
            req.params.id,
            req.user._id,
            req.user.role
        );

        return res.status(200).json({
            message: "Contrato encontrado com sucesso!",
            data: contract
        });

    } catch (error) {
        next(error);
    }
};

const completeContract = async (req, res, next) => {
    try {
        const contract = await contratoService.completeContract(
            req.params.id,
            req.user._id
        );

        return res.status(200).json({
            message: "Contrato concluído com sucesso!",
            data: contract
        });

    } catch (error) {
        next(error);
    }
};

const cancelContract = async (req, res, next) => {
    try {
        const contract = await contratoService.cancelContract(
            req.params.id,
            req.user._id,
            req.user.role
        );

        return res.status(200).json({
            message: "Contrato cancelado com sucesso!",
            data: contract
        });

    } catch (error) {
        next(error);
    }
};

export default {
    getMyContrato,
    getContractById,
    completeContract,
    cancelContract
};