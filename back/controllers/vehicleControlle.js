import vehicleService from "../services/vehicleService.js";

const createVehicle = async (req, res, next) => {
    try {
        const userId = req.user._id;

        const veh = await vehicleService.createVehicle(
            userId,
            req.body
        );

        return res.status(201).json({
            message: "Veículo criado com sucesso",
            data: veh
        });

    } catch (error) {
        next(error);
    }
};

const getAllVeh = async (req, res, next) => {
    try {
        const veh = await vehicleService.getAllVeh();

        return res.status(200).json({
            message: "Veículos encontrados com sucesso",
            data: veh
        });

    } catch (error) {
        next(error);
    }
};

const getVehById = async (req, res, next) => {
    try {
        const veh = await vehicleService.getVehById(
            req.params.id
        );

        return res.status(200).json({
            message: "Veículo encontrado com sucesso",
            data: veh
        });

    } catch (error) {
        next(error);
    }
};

const updateVeh = async (req, res, next) => {
    try {
        const veh = await vehicleService.updateVeh(
            req.params.id,
            req.user._id,
            req.user.role,
            req.body
        );

        return res.status(200).json({
            message: "Veículo atualizado com sucesso",
            data: veh
        });

    } catch (error) {
        next(error);
    }
};

const deleteVeh = async (req, res, next) => {
    try {
        const veh = await vehicleService.deleteVeh(
            req.params.id,
            req.user._id,
            req.user.role
        );

        return res.status(200).json({
            message: "Veículo excluído com sucesso",
            data: veh
        });

    } catch (error) {
        next(error);
    }
};

export default {
    createVehicle,
    getAllVeh,
    getVehById,
    updateVeh,
    deleteVeh
};