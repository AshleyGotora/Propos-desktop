import fastify from "fastify";
import { userRoutes } from "./routes";
import { AppDataSource } from "./database/data-source";
import cors from "@fastify/cors"
import "dotenv/config"

const app = fastify({
    logger: true,
});

app.decorateRequest("user_id", "");

const port = Number(process.env.PORTSERVER)

app.register(userRoutes);

app.register(cors, { 
    origin: true,
    methods: ["POST", "PUT", "PATCH", "DELETE", "OPTIONS" ]
});

console.log("Rota registada com sucesso!");

const start = async() => {
    try{
        await AppDataSource.initialize();
        console.log("Base de dados inicializada!")
        await app.listen({ port })
        console.log("Server running!");
    } catch (err) {
        app.log.error(err);
        process.exit(1)
    }
};

start();