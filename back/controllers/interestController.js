import interestService from "../services/interestService.js";

const createInterest = async (req, res, next) => {
    try {
        const interest = await interestService.createInterest(
            req.params.id,
            req.user._id,
            req.body
        );

        return res.status(201).json({
            message: "Interesse registrado com sucesso!",
            data: interest
        });

    } catch (error) {
        next(error);
    }
};

const getRequestInterests = async (req, res, next) => {
    try {
        const interests = await interestService.getRequestInterests(
            req.params.id,
            req.user._id
        );

        return res.status(200).json({
            message: "Interesses encontrados com sucesso!",
            data: interests
        });

    } catch (error) {
        next(error);
    }
};

const getMyInterests = async (req, res, next) => {
    try {
        const interests = await interestService.getMyInterests(
            req.user._id
        );

        return res.status(200).json({
            message: "Seus interesses foram encontrados com sucesso!",
            data: interests
        });

    } catch (error) {
        next(error);
    }
};

const acceptInterest = async (req, res, next) => {
    try {
        const contract = await interestService.acceptInterest(
            req.params.id,
            req.user._id
        );

        return res.status(200).json({
            message: "Interesse aceito e contrato criado com sucesso!",
            data: contract
        });

    } catch (error) {
        next(error);
    }
};

const rejectInterest = async (req, res, next) => {
    try {
        const interest = await interestService.rejectInterest(
            req.params.id,
            req.user._id
        );

        return res.status(200).json({
            message: "Interesse recusado com sucesso!",
            data: interest
        });

    } catch (error) {
        next(error);
    }
};

const withdrawInterest = async (req, res, next) => {
    try {
        const interest = await interestService.withdrawInterest(
            req.params.id,
            req.user._id
        );

        return res.status(200).json({
            message: "Interesse retirado com sucesso!",
            data: interest
        });

    } catch (error) {
        next(error);
    }
};

export default {
    createInterest,
    getRequestInterests,
    getMyInterests,
    acceptInterest,
    rejectInterest,
    withdrawInterest
};