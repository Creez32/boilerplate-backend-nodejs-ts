import { Sequelize } from "sequelize-typescript";
import { config } from "dotenv-safe";
import * as models from "../models/index";

config(); // Carga variables de entorno

export const sequelize = new Sequelize({
    database: process.env.DB_NAME as string,
    username: process.env.DB_USER as string,
    password: process.env.DB_PASS as string,
    host: process.env.DB_HOST as string,
    port: Number(process.env.DB_PORT) || 3306,
    dialect: "mysql",
    models: Object.values(models), // Todas las clases exportadas en index.ts
    logging: console.log,
});

// Función para probar la conexión
export const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log("✅ Conexión a la base de datos establecida correctamente.");
    } catch (error) {
        console.error("❌ Error al conectar a la base de datos:", error);
        process.exit(1);
    }
};
