import userService from "../services/userService.js";

const getAllUser = async (req, res, next) => {
    try {
        const users = await userService.getAllUsers();

        return res.status(200).json({
            message: "Usuários encontrados com sucesso",
            total: users.length,
            data: users
        });

    } catch (error) {
        next(error);
    }
};

const getMe = async (req, res, next) => {
    try {
        const user = await userService.getUserById(req.user._id);

        return res.status(200).json({
            message: "Usuário encontrado com sucesso",
            data: user
        });

    } catch (error) {
        next(error);
    }
};

const getUserById = async (req, res, next) => {
    try {
        const user = await userService.getUserById(req.params.id);

        return res.status(200).json({
            message: "Usuário encontrado com sucesso",
            data: user
        });

    } catch (error) {
        next(error);
    }
};

const updateUser = async (req, res, next) => {
    try {
        const user = await userService.updateUser(
            req.user._id,
            req.body
        );

        return res.status(200).json({
            message: "Usuário atualizado com sucesso",
            data: user
        });

    } catch (error) {
        next(error);
    }
};

const deleteUser = async (req, res, next) => {
    try {
        const user = await userService.deleteUser(req.params.id);

        return res.status(200).json({
            message: "Usuário desativado com sucesso",
            data: user
        });

    } catch (error) {
        next(error);
    }
};

export default {
    getAllUser,
    getMe,
    getUserById,
    updateUser,
    deleteUser
};