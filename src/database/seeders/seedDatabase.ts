import { connectDB, sequelize } from "../config/database";
import { User, Post, Comment } from "../models";


//Manera interesante de crear los seeds en la DB
const seedDatabase = async () => {
    await connectDB();

    try {
        // Crea tablas desde cero (force: true)
        await sequelize.sync({ force: true });
        console.log("✅ Tablas creadas");

        // Usuarios de prueba
        const user1 = await User.create({ name: "Cristian", email: "cristian@test.com", password: "123456" });
        const user2 = await User.create({ name: "Admin", email: "admin@test.com", password: "admin123" });

        // Posts de prueba
        const post1 = await Post.create({ title: "Primer Post", content: "Contenido de prueba", userId: user1.id });
        const post2 = await Post.create({ title: "Segundo Post", content: "Contenido Admin", userId: user2.id });

        // Comentarios de prueba
        await Comment.create({ text: "Comentario de Cristian", userId: user1.id, postId: post1.id });
        await Comment.create({ text: "Comentario de Admin", userId: user2.id, postId: post2.id });

        console.log("🌱 Datos de prueba insertados correctamente.");
        process.exit(0);
    } catch (error) {
        console.error("❌ Error al insertar datos de prueba:", error);
        process.exit(1);
    }
};

seedDatabase();
