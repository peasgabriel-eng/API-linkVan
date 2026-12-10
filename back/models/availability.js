import mongoose from "mongoose";

const availabilitySchema = new mongoose.Schema({
    driverId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    regions: {
        type: [String],
        required: true
    },
    dayWeek: {
        type: [String],
        required: true
    },
    schedules: {
        type: [String],
        required: true
    },
    active: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

const Availability = mongoose.model("Availability", availabilitySchema);

export default Availability;