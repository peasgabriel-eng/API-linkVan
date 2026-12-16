import mongoose from "mongoose";

const requestSchema = new mongoose.Schema({
    passengerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    regions: {
        type: String,
        required: true,
        trim: true
    },
    daysWeek: {
        type: String,
        required: true,
        trim: true
    },
    departureSchedule: {
        type: String,
        required: true
    },
    scheduleReturn: {
        type: String,
        required: true
    },
    description: {
        type: String,
        trim: true
    },
    status: {
        type: String,
        enum: [
            "aberta",
            "em negociação",
            "contratada",
            "cancelada",
            "concluída"
        ],
        default: "aberta"
    }
}, {
    timestamps: true
});

const Request = mongoose.model("Request", requestSchema);

export default Request;