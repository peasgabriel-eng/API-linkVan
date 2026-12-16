import Vehicle from "../models/vehicle.js";

const createVehicle = async (userId, data) => {
    const { model, mark, year, color, plate, capacity } = data;

    if (!model || !mark || !year || !plate || !capacity) {
        const error = new Error("Preencha os campos obrigatórios");
        error.statusCode = 400;
        throw error;
    }

    const vehicleExists = await Vehicle.findOne({
        plate: plate.trim().toUpperCase()
    });

    if (vehicleExists) {
        const error = new Error("Placa já utilizada");
        error.statusCode = 400;
        throw error;
    }

    const veh = await Vehicle.create({
        driverId: userId,
        model,
        mark,
        year,
        color,
        plate,
        capacity
    });

    return veh;
};

const getAllVeh = async () => {
    return Vehicle.find().populate("driverId", "nome");
};

const getVehById = async (id) => {
    const veh = await Vehicle.findById(id);

    if (!veh) {
        const error = new Error("Veículo não encontrado");
        error.statusCode = 404;
        throw error;
    }

    return veh;
};

const updateVeh = async (id, userId, role, data) => {
    const veh = await Vehicle.findById(id);

    if (!veh) {
        const error = new Error("Veículo não encontrado");
        error.statusCode = 404;
        throw error;
    }

    if (veh.driverId.toString() !== userId.toString() && role !== "admin") {
        const error = new Error("Você não pode alterar este veículo");
        error.statusCode = 403;
        throw error;
    }

    const { model, mark, year, color, plate, capacity, active } = data;

    const updates = {};

    if (model !== undefined) updates.model = model;
    if (mark !== undefined) updates.mark = mark;
    if (year !== undefined) updates.year = year;
    if (color !== undefined) updates.color = color;
    if (plate !== undefined) updates.plate = plate.trim().toUpperCase();
    if (capacity !== undefined) updates.capacity = capacity;
    if (active !== undefined) updates.active = active;

    const updatedVeh = await Vehicle.findByIdAndUpdate(
        id,
        updates,
        {
            new: true,
            runValidators: true
        }
    );

    return updatedVeh;
};

const deleteVeh = async (id, userId, role) => {
    const veh = await Vehicle.findById(id);

    if (!veh) {
        const error = new Error("Veículo não encontrado");
        error.statusCode = 404;
        throw error;
    }

    if (veh.driverId.toString() !== userId.toString() && role !== "admin") {
        const error = new Error("Você não pode excluir este veículo");
        error.statusCode = 403;
        throw error;
    }

    await Vehicle.findByIdAndDelete(id);

    return veh;
};

export default {
    createVehicle,
    getAllVeh,
    getVehById,
    updateVeh,
    deleteVeh
};