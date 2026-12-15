import contratoService from "../services/contratoService.js"

const getMyContrato = async (req, res) => {
    try {
        const { userId } = req.query

        if (!userId) {
            return res.status(400).json({
                error: "ID do usuário é obrigatório."
            })
        }

        const services = await contratoService.getMyContrato(userId)

        return res.status(200).json({
            message: "Seus serviços foram encontrados com sucesso!",
            services
        })

    } catch (error) {
        return res.status(error.statusCode || 500).json({
            error: error.message
        })
    }
}

const getContractById = async (req, res) => {
    try {
        const { id } = req.params;

        const contract = await contratoService.getContractById(id);

        return res.status(200).json({
            message: "Contrato encontrado com sucesso!",
            contract
        });

    } catch (error) {
        return res.status(error.statusCode || 500).json({
            error: error.message
        });
    }
};

const completeContract = async (req, res) => {
    try {
        const { id } = req.params;

        const contract = await contratoService.completeContract(id);

        return res.status(200).json({
            message: "Contrato concluído com sucesso!",
            contract
        });

    } catch (error) {
        return res.status(error.statusCode || 500).json({
            error: error.message
        });
    }
};

const cancelContract = async (req, res) => {
    try {
        const { id } = req.params;

        const contract = await contratoService.cancelContract(id);

        return res.status(200).json({
            message: "Contrato cancelado com sucesso!",
            contract
        });

    } catch (error) {
        return res.status(error.statusCode || 500).json({
            error: error.message
        });
    }
};

export default {
    getMyContrato,
    getContractById,
    completeContract,
    cancelContract
}