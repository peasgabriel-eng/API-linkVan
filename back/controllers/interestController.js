import interestService from "../services/interestService.js"

const createInterest = async (req, res) => {
    try {
        const { id } = req.params

        const interest = await interestService.createInterest(
            id,
            req.body
        )

        return res.status(201).json({
            message: "Interesse registrado com sucesso!",
            interest
        })
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            error: error.message
        })
    }
}

const getRequestInterests = async (req, res) => {
    try {
        const { id } = req.params

        const interests = await interestService.getRequestInterests(id)

        return res.status(200).json({
            message: "Interesses encontrados com sucesso!",
            interests
        })
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            error: error.message
        })
    }
}

const getMyInterests = async (req, res) => {
    try {
        const { driverId } = req.query

        if (!driverId) {
            return res.status(400).json({
                error: "ID do motorista é obrigatório."
            })
        }

        const interests = await interestService.getMyInterests(driverId)

        return res.status(200).json({
            message: "Seus interesses foram encontrados com sucesso!",
            interests
        })

    } catch (error) {
        return res.status(error.statusCode || 500).json({
            error: error.message
        })
    }
}

const acceptInterest = async (req, res) => {
    try {
        const { id } = req.params

        const interest = await interestService.acceptInterest(id)

        return res.status(200).json({
            message: "Interesse aceito com sucesso!",
            interest
        })

    } catch (error) {
        return res.status(error.statusCode || 500).json({
            error: error.message
        })
    }
}

const rejectInterest = async (req, res) => {
    try {
        const { id } = req.params

        const interest = await interestService.rejectInterest(id)

        return res.status(200).json({
            message: "Interesse recusado com sucesso!",
            interest
        })

    } catch (error) {
        return res.status(error.statusCode || 500).json({
            error: error.message
        })
    }
}

const withdrawInterest = async (req, res) => {
    try {
        const { id } = req.params

        const interest = await interestService.withdrawInterest(id)

        return res.status(200).json({
            message: "Interesse retirado com sucesso!",
            interest
        })

    } catch (error) {
        return res.status(error.statusCode || 500).json({
            error: error.message
        })
    }
}

export default {
    createInterest,
    getRequestInterests,
    getMyInterests,
    acceptInterest,
    rejectInterest,
    withdrawInterest
}