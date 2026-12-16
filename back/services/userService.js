import User from "../models/user.js";

const getAllUsers = async () => {
    return User.find();
};

const getUserById = async (id) => {
    const user = await User.findById(id);

    if (!user) {
        const error = new Error("Usuário não encontrado");
        error.statusCode = 404;
        throw error;
    }

    return user;
};

const updateUser = async (userId, data) => {
    const { name, email, telephone } = data;

    if (email) {
        const emailExists = await User.findOne({
            email,
            _id: { $ne: userId }
        });

        if (emailExists) {
            const error = new Error("Email já utilizado");
            error.statusCode = 400;
            throw error;
        }
    }

    const user = await User.findByIdAndUpdate(
        userId,
        {
            name,
            email,
            telephone
        },
        {
            new: true,
            runValidators: true
        }
    );

    if (!user) {
        const error = new Error("Usuário não encontrado");
        error.statusCode = 404;
        throw error;
    }

    return user;
};

const deleteUser = async (id) => {
    const user = await User.findByIdAndUpdate(
        id,
        { active: false },
        { new: true }
    );

    if (!user) {
        const error = new Error("Usuário não encontrado");
        error.statusCode = 404;
        throw error;
    }

    return user;
};

export default {
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
};