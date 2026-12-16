import mongoose from "mongoose";

const contratoSchema = new mongoose.Schema({
    requestId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Request",
        required: true,
        unique: true
    },
    passengerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    driverId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    vehicleId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Vehicle",
        required: true
    },
    interestId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Interest",
        required: true,
        unique: true
    },
    status: {
        type: String,
        enum: ["ativa", "concluída", "cancelada"],
        default: "ativa"
    },
    hiringDate: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

const Contrato = mongoose.model("Contrato", contratoSchema);

export default Contrato;