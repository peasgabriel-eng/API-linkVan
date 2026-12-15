import Interest from "../models/interest.js";
import Request from "../models/request.js"
import Contrato from "../models/contrato.js";

const createInterest = async (requestId, data) => {
    const {
        driverId,
        vehicleId,
        proposedPrice,
        message
    } = data

    if (!driverId || proposedPrice === undefined) {
        const error = new Error("Motorista e valor proposto são obrigatórios")
        error.statusCode = 400
        throw error
    }

    const request = await Request.findById(requestId)

    if (!request) {
        const error = new Error("Solicitação não encontrada")
        error.statusCode = 404
        throw error
    }

    if (request.status !== "aberta") {
        const error = new Error("Esta solicitação não está disponível")
        error.statusCode = 400
        throw error
    }

    const interestExists = await Interest.findOne({
        requestId,
        driverId
    })

    if (interestExists) {
        const error = new Error("Você já demonstrou interesse nesta solicitação")
        error.statusCode = 400
        throw error
    }

    const interest = await Interest.create({
        requestId,
        driverId,
        vehicleId,
        proposedPrice,
        message,
        status: "pendente"
    })

    return interest
}

const getRequestInterests = async (requestId) => {
    const request = await Request.findById(requestId)

    if (!request) {
        const error = new Error("Solicitação não encontrada")
        error.statusCode = 404
        throw error
    }

    const interests = await Interest.find({
        requestId
    })

    return interests
}

const getMyInterests = async (driverId) => {
    const interests = await Interest.find({ driverId })
    
    return interests
}

const acceptInterest = async (interestId) => {
    const interest = await Interest.findById(interestId)

    if (!interest) {
        const error = new Error("Interesse não encontrado.")
        error.statusCode = 404
        throw error
    }

    if (interest.status !== "pendente") {
        const error = new Error("Este interesse não está mais pendente.")
        error.statusCode = 400
        throw error
    }

    const request = await Request.findById(interest.requestId)

    if (!request) {
        const error = new Error("Solicitação não encontrada.")
        error.statusCode = 404
        throw error
    }

    if (request.status !== "aberta") {
        const error = new Error("Esta solicitação não está disponível.")
        error.statusCode = 400
        throw error
    }

    const contract = await Contrato.create({
        requestId: request._id,
        passengerId: request.passengerId,
        driverId: interest.driverId,
        vehicleId: interest.vehicleId,
        interestId: interest._id
    })

    interest.status = "aceito"
    await interest.save()

    request.status = "contratada"
    await request.save()

    return contract
}

const rejectInterest = async (interestId) => {
    const interest = await Interest.findById(interestId)

    if (!interest) {
        const error = new Error("Interesse não encontrado.")
        error.statusCode = 404
        throw error
    }

    if (interest.status !== "pendente") {
        const error = new Error("Este interesse não está mais pendente.")
        error.statusCode = 400
        throw error
    }

    interest.status = "recusado"

    await interest.save()

    return interest
}

const withdrawInterest = async (interestId) => {
    const interest = await Interest.findById(interestId)

    if (!interest) {
        const error = new Error("Interesse não encontrado.")
        error.statusCode = 404
        throw error
    }

    if (interest.status !== "pendente") {
        const error = new Error("Este interesse não pode mais ser encerrado.")
        error.statusCode = 400
        throw error
    }

    interest.status = "encerrado"

    await interest.save()

    return interest
}

export default {
    createInterest,
    getRequestInterests,
    getMyInterests,
    acceptInterest,
    rejectInterest,
    withdrawInterest
}