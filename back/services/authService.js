import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.js";

const register = async (data) => {
    const { name, email, password, telephone, typeUser } = data;

    if (!name || !email || !password || !telephone || !typeUser) {
        throw new Error("Todos os campos são obrigatórios");
    }

    if (!["passageiro", "motorista"].includes(typeUser)) {
        throw new Error("Tipo de usuário inválido");
    }

    const userExists = await User.findOne({ email });

    if (userExists) {
        throw new Error("Email já utilizado");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        telephone,
        typeUser,
        role: "user",
        active: true
    });

    return {
        _id: user._id,
        name: user.name,
        email: user.email,
        telephone: user.telephone,
        typeUser: user.typeUser,
        role: user.role,
        active: user.active
    };
};

const login = async (data) => {
    const { email, password } = data;

    if (!email || !password) {
        throw new Error("Email e senha são obrigatórios");
    }

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
        throw new Error("Email ou senha inválidos");
    }

    if (user.active === false) {
        throw new Error("Usuário inativo");
    }

    const passwordIsCorrect = await bcrypt.compare(
        password,
        user.password
    );

    if (passwordIsCorrect === false) {
        throw new Error("Email ou senha inválidos");
    }

    const token = jwt.sign(
        {
            id: user._id
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || "1d"
        }
    );

    return {
        user: {
            _id: user._id,
            name: user.name,
            email: user.email,
            telephone: user.telephone,
            typeUser: user.typeUser,
            role: user.role,
            active: user.active
        },
        token
    };
};

export default {
    register,
    login
};