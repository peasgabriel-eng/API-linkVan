import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
        type: String,
        required: true,
        select: false
    },

    telephone: {
        type: String,
        required: true
    },

    typeUser: {
        type: String,
        enum: ["passageiro", "motorista"],
        required: true
    },

    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    },

    active: {
        type: Boolean,
        default: true
    }

}, {
    timestamps: true
});

const User = mongoose.model("User", userSchema);

export default User;