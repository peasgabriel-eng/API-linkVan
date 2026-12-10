import Availability from "../models/availability.js";

const createAvailability = async (data) => {
    const { driverId, regions, dayWeek, schedules } = data

    if (!driverId || !regions || !dayWeek || !schedules) {
        const error = new Error("Motorista, regiões, dias e horários são obrigatórios")
        error.statusCode = 400
        throw error
    }

    const availability = await Availability.create({
        driverId,
        regions,
        dayWeek,
        schedules,
    })

    return {
        _id: availability._id,
        driverId: availability.driverId,
        regions: availability.regions,
        dayWeek: availability.dayWeek,
        schedules: availability.schedules,
        active: availability.active,
        createdAt: availability.createdAt,
        updatedAt: availability.updatedAt
    }
}

const getAllAvailabilty = async () => {
    return Availability.find()
}

const getAvailabilityById = async (id) => {
    const availability = await Availability.findById(id);

    if (!availability) {
        const error = new Error("Disponibilidade não encontrado")
        error.statusCode = 404
        throw error
    }
    return availability
}


const updateAvailability = async (id, data) => {
    const availability = await Availability.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true
    })

    if (!availability) {
        const error = new Error("Disponibilidade não encontrado")
        error.statusCode = 404
        throw error
    }

    return availability
}

const deleteAvaibility = async (id) => {
    const availability = await Availability.findByIdAndDelete(id)

    if (!availability) {
        const error = new Error("Disponibilidade não encontrada")
        error.statusCode = 404
        throw error
    }

    return availability
}



export default {
    createAvailability,
    getAllAvailabilty,
    getAvailabilityById,
    updateAvailability,
    deleteAvaibility
}
