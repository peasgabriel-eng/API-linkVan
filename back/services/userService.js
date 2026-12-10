import User from "../models/user.js";

const createUser = async (data) => {
    const { name, email, password, telephone, typeUser } = data

    if (!name || !email || !password || !telephone || !typeUser) {
        const error = new Error("Todos os campos são obrigatorios")
        error.statusCode = 400
        throw error
    }

    const userExists = await User.findOne({ email })
 
    if (userExists) {
        const error = new Error("email já utilizado")
        error.statusCode = 400
        throw error
    }

    const user = await User.create({
        name,
        email,
        password,
        telephone,
        typeUser,
    })

    return user
};

const getAllUsers = async () => {
    return User.find()
}

const getUserById = async (id) => {
    const user = await User.findById(id);

    if (!user) {
        const error = new Error("Usuário não encontrado")
        error.statusCode = 404
        throw error
    }
    return user
}

const updateUser = async (id, data) => {
    const user = await User.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true
    })

    if (!user) {
        const error = new Error("Usuário não encontrado")
        error.statusCode = 404
        throw error
    }

    return user
}


const deleteUser = async (id) => {
    const user = await User.findByIdAndDelete(id)

    if (!user) {
        const error = new Error("Usuário não encontrado")
        error.statusCode = 404
        throw error
    }

    return user
}


export default {
    createUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
}