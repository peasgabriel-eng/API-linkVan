import vehicleControlle from "../controllers/vehicleControlle.js";
import Vehicle from "../models/vehicle.js";

const createVehicle = async (data) => {
    const { driverId, model, mark, year, color, plate, capacity } = data

    if (!model || !mark || !plate || !capacity) {
        const error = new Error("Modelo, marca, placa e capacidade são obrigatórios")
        error.statusCode = 400
        throw error
    }

    const vehicleExists = await Vehicle.findOne({ plate })

    if (vehicleExists) {
        const error = new Error("Placa já utilizada")
        error.statusCode = 400
        throw error
    }

    

    const veh = await Vehicle.create({
        driverId,
        model,
        mark,
        year,
        color,
        plate,
        capacity,
    })

    return veh
}

const getAllVeh = async () => {
    return Vehicle.find()
}

const getVehById = async (id) => {
    const veh = await Vehicle.findById(id);

    if (!veh) {
        const error = new Error("Veiculo não encontrado")
        error.statusCode = 404
        throw error
    }

    return veh
}

const updateVeh = async (id, data) => {
    const { model, mark, year, color, plate, capacity } = data

    const veh = await Vehicle.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true
    })

    if (!veh) {
        const error = new Error("Veiculo não encontrado")
        error.statusCode = 404
        throw error
    }

    return veh
}

const deleteVeh = async (id) => {
    const veh = await Vehicle.findByIdAndDelete(id)

       if (!veh) {
        const error = new Error("Veiculo não encontrado")
        error.statusCode = 404
        throw error
    }

    return veh
}

export default {
    createVehicle,
    getAllVeh,
    getVehById,
    updateVeh,
    deleteVeh
}