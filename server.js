import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import cors from "cors"

import userRoute from "./back/routes/userRoute.js";
import vehicleRoute from "./back/routes/vehicleRouter.js";
import availabilityRoute from "./back/routes/availabilityRoute.js";
import requesrRoute from "./back/routes/requestRoute.js";
import interestRoute from "./back/routes/interestRoute.js";
import contratoRouter from "./back/routes/contratoRoute.js";
import reviewRouter from "./back/routes/reviewRoute.js"
import authRoute from "./back/routes/authRoutes.js"

dotenv.config()

const app = express()
const PORT = 3232

app.use(cors())

app.use(express.json())

app.use("/auth", authRoute);
app.use("/users", userRoute);
app.use("/vehicle", vehicleRoute);
app.use("/availability", availabilityRoute)
app.use("/request", requesrRoute)
app.use("/interest", interestRoute)
app.use("/contrato", contratoRouter)
app.use("/review", reviewRouter)

app.get("/health", (req, res) =>{
    res.status(200).json({
        status: "ok",
        message: "Servidor rodando"
    })
})


app.use((error, req, res, next) => {
    console.log(error.message)

    res.status(error.statusCode || 500).json({
        error:error.message
    })
})

const startServer = async () => {
    try {
        await connectDB()

        app.listen(PORT, () => {
            console.log("Servidor rodando na porta: ", PORT)
        })
    } catch (error) {
        console.log("Erro ao iniciar o servidor: ", error.message)
    }
}

startServer()