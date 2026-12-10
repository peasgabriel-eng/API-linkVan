import availabilityService from "../services/availabilityService.js"

const createAvailability = async (req, res) => {
    try {
        const availability = await availabilityService.createAvailability(req.body)

        res.status(201).json({
            message: "Disponibilidade cadastrada com sucesso!",
            data: availability
        })

    } catch (error) {
        res.status(error.statusCode || 500).json({
            message: error.message || "Erro ao cadastrar disponibilidade"
        })
    }
}

const getAllAvailabilty = async (req, res, next) => {
    try {
        const availability = await availabilityService.getAllAvailabilty()

        res.status(200).json({
            message: "Disponibilidades encontradas com sucesso",
            total: availability.length,
            data: availability
        })

    } catch (error) {
        next(error)
    }
}


const getAvailabilityById = async (req, res, next) => {
    try {
        const availability = await availabilityService.getAvailabilityById(req.params.id)

        res.status(200).json({
            message: "Diisponibilidade encontrado com sucesso",
            data: availability
        })
    } catch (error) {
        next(error)
    }
}

const updateAvailability = async (req, res, next) => {
    try { 
        const availability = await availabilityService.updateAvailability(req.params.id, req.body)

        res.status(200).json({
            message: "Disponbilidade editada com sucesso",
            data: availability
        })
    } catch (error) {
        next(error)
    }
}

const deleteAvaibility = async (req, res, next) => {
    try {
        const availability = await availabilityService.deleteAvaibility(req.params.id)

        res.status(200).json({
            message: "Disponibilidade deletado com sucesso",
            data: availability
        })

    } catch (error) {
        next(error)
    }
}

export default {
    createAvailability,
    getAllAvailabilty,
    getAvailabilityById,
    updateAvailability,
    deleteAvaibility
}
