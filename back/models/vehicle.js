import mongoose from "mongoose";

const vehicleSchema = new mongoose.Schema({
    driverId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    model: {
        type: String,
        required: true,
        trim: true
    },
    mark: {
        type: String,
        required: true,
        trim: true
    },
    color: {
        type: String,
        trim: true
    },
    plate: {
        type: String,
        required: true,
        unique: true,
        uppercase: true,
        trim: true
    },
    year: {
        type: Number,
        required: true
    },
    capacity: {
        type: Number,
        required: true,
        min: 1
    },
    active: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

const Vehicle = mongoose.model("Vehicle", vehicleSchema);

export default Vehicle;