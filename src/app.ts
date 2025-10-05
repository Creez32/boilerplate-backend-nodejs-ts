import express from "express";
import dotenvSafe from "dotenv-safe";
import morgan from "morgan";
import routes from "./routes";
import { errorHandler } from "./middlewares/error";
import logger from "./utils/logger";
import { connectDB, sequelize } from "./database/config/database";

dotenvSafe.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(morgan("dev"));

// Rutas
app.use("/api", routes);

// Errores
app.use(errorHandler);

// Conectar DB y lanzar servidor
const startServer = async () => {
    try {
        await connectDB();
        await sequelize.sync({ force: false }); // crea tablas si no existen
        app.listen(PORT, () => {
            logger.info(`🚀 Servidor corriendo en http://localhost:${PORT}`);
        });
    } catch (err) {
        logger.error("Error al iniciar el servidor: " + err);
    }
};

startServer();

export default app;