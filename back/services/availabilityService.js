import Availability from "../models/availability.js";

// Criar disponibilidade
const createAvailability = async (driverId, data) => {
    const { regions, dayWeek, schedules } = data;

    if (
        !Array.isArray(regions) || regions.length === 0 ||
        !Array.isArray(dayWeek) || dayWeek.length === 0 ||
        !Array.isArray(schedules) || schedules.length === 0
    ) {
        const error = new Error("Informe regiões, dias e horários");
        error.statusCode = 400;
        throw error;
    }

    const availability = await Availability.create({
        driverId,
        regions,
        dayWeek,
        schedules,
        active: true
    });

    return availability;
};

// Listar disponibilidades ativas
const getAllAvailabilty = async () => {
    return Availability.find({ active: true });
};

// Listar minhas disponibilidades
const getMyAvailability = async (driverId) => {
    return Availability.find({ driverId });
};

// Buscar disponibilidade pelo ID
const getAvailabilityById = async (id, userId) => {
    const availability = await Availability.findById(id);

    if (!availability) {
        const error = new Error("Disponibilidade não encontrada");
        error.statusCode = 404;
        throw error;
    }

    if (
        availability.active === false &&
        availability.driverId.toString() !== userId.toString()
    ) {
        const error = new Error("Disponibilidade não encontrada");
        error.statusCode = 404;
        throw error;
    }

    return availability;
};

// Atualizar minha disponibilidade
const updateAvailability = async (id, driverId, data) => {
    const availability = await Availability.findById(id);

    if (!availability) {
        const error = new Error("Disponibilidade não encontrada");
        error.statusCode = 404;
        throw error;
    }

    if (availability.driverId.toString() !== driverId.toString()) {
        const error = new Error("Você não pode alterar esta disponibilidade");
        error.statusCode = 403;
        throw error;
    }

    const { regions, dayWeek, schedules, active } = data;

    if (regions !== undefined) {
        availability.regions = regions;
    }

    if (dayWeek !== undefined) {
        availability.dayWeek = dayWeek;
    }

    if (schedules !== undefined) {
        availability.schedules = schedules;
    }

    if (active !== undefined) {
        availability.active = active;
    }

    await availability.save();

    return availability;
};

// Desativar minha disponibilidade
const deleteAvaibility = async (id, driverId) => {
    const availability = await Availability.findById(id);

    if (!availability) {
        const error = new Error("Disponibilidade não encontrada");
        error.statusCode = 404;
        throw error;
    }

    if (availability.driverId.toString() !== driverId.toString()) {
        const error = new Error("Você não pode excluir esta disponibilidade");
        error.statusCode = 403;
        throw error;
    }

    availability.active = false;

    await availability.save();

    return availability;
};

export default {
    createAvailability,
    getAllAvailabilty,
    getMyAvailability,
    getAvailabilityById,
    updateAvailability,
    deleteAvaibility
};