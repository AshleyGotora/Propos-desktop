import type { FastifyRequest, FastifyReply } from "fastify";
import { AuthenticationService } from "../service/AuthenticationService.js";
import { authenticateUserSchema } from "../Schemas/ZodSchema.js";

export class AuthenticationController {
    async handler(request: FastifyRequest, reply: FastifyReply) {
        const result = authenticateUserSchema.safeParse(request.body);

        if (!result.success) {
            return reply.code(400).send({ errors: result.error.issues })
        }

        try {
            const user = await new AuthenticationService().execute(result.data);
            return reply.send(user);
        } catch (err) {
           const message = err instanceof Error ? err.message : "Erro interno";
           return reply.code(401).send({ error: message })
        }
    }
}