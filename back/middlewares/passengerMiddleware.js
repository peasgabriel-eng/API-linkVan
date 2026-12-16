const passengerMiddleware = (req, res, next) => {
    if (req.user.typeUser !== "passageiro") {
        return res.status(403).json({
            error: "Acesso permitido somente para passageiros"
        });
    }

    next();
};

export default passengerMiddleware;