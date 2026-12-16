import mongoose from "mongoose";

const availabilitySchema = new mongoose.Schema({
    driverId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    regions: {
        type: [String],
        required: true,
        validate: {
            validator: (value) => value.length > 0,
            message: "Informe pelo menos uma região"
        }
    },
    dayWeek: {
        type: [String],
        required: true,
        validate: {
            validator: (value) => value.length > 0,
            message: "Informe pelo menos um dia da semana"
        }
    },
    schedules: {
        type: [String],
        required: true,
        validate: {
            validator: (value) => value.length > 0,
            message: "Informe pelo menos um horário"
        }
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