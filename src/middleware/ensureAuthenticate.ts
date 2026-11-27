import type { FastifyRequest, FastifyReply } from "fastify";
import jwt from "jsonwebtoken";
import "dotenv/config"

interface IPayload {
    sub: string
}

export async function ensureAuthenticate(request: FastifyRequest, reply: FastifyReply) {
    const authToken = request.headers.authorization;

    if (!authToken) {
        reply.code(401).send({ error: "Acesso negado" });
        return;
    }

    const [, token] = authToken.split(" ");

    if (!token) {
        reply.code(401).send({ error: "Acesso negado" });
        return;
    }

    const secret_key = process.env.JWT_SECRET_KEY;

    if (!secret_key) {
        reply.code(500).send({ error: "Erro de configuracao"})
        return;
    }

    try {
        const { sub } = jwt.verify(token, secret_key) as IPayload

        request.user_id = sub;
    } catch {
        reply.code(500).send("Token Invalido!");
        return;
    }
}