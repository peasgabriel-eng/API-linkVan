import vehicleService from "../services/vehicleService.js";
import userService from "../services/vehicleService.js";

const createVehicle = async (req, res, next) => {
    try {
        const veh = await vehicleService.createVehicle(req.body)

        res.status(201).json({
            message: "Veiulo criado com sucesso",
            data: veh,
        })
    } catch (error) {
        next(error)
    }
}

const getAllVeh = async (req, res, next) => {
    try {
        const veh = await vehicleService.getAllVeh()

        res.status(200).json({
            message: "Veiculos achados com sucesso",
            data: veh,
        })
    } catch (error) {
        next(error)
    }
}

const getVehById = async (req, res, next) => {
    try {
        const veh = await vehicleService.getVehById(req.params.id)

        res.status(200).json({
            message: "Veiculo achado com sucesso",
            data: veh,
        })
    } catch (error) {
        next(error)
    }
}

const updateVeh = async (req, res, next) => {
    try {
        const veh = await vehicleService.updateVeh(req.params.id, req.body)

        res.status(200).json({
            message: "Veiculo atualizado",
            data: veh
        })
    } catch (error) {
        next(error)
    }
}

const deleteVeh = async (req, res, next) => {
    try {
        const veh = await vehicleService.deleteVeh(req.params.id)

        res.status(200).json({
            message: "Veiculo atualizado",
            data: veh
        })
    } catch (error) {
        next(error)
    }
}

export default {
createVehicle,
getAllVeh,
getVehById,
updateVeh,
deleteVeh
};