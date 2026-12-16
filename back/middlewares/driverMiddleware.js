const driverMiddleware = (req, res, next) => {
    if (req.user.typeUser !== "motorista") {
        return res.status(403).json({
            error: "Acesso permitido somente para motoristas"
        });
    }

    next();
};

export default driverMiddleware;