import mongoose from "mongoose";

const interestSchema = new mongoose.Schema({
    requestId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Request",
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
    proposedPrice: {
        type: Number,
        required: true,
        min: 0.01
    },
    message: {
        type: String,
        trim: true
    },
    status: {
        type: String,
        enum: ["pendente", "aceito", "recusado", "encerrado"],
        default: "pendente"
    },
    dateInterest: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

interestSchema.index(
    { requestId: 1, driverId: 1 },
    { unique: true }
);

const Interest = mongoose.model("Interest", interestSchema);

export default Interest;