import type { FastifyRequest, FastifyReply } from "fastify";
import { createResidenceSchema } from "../Schemas/ZodSchema.js";
import { CreateResidenceService } from "../service/CreateResidenceService.js";

export class CreateResidenceController {
    async handler(request: FastifyRequest, reply: FastifyReply) {
        const result = createResidenceSchema.safeParse(request.body);

        if (!result.success) {
            return reply.code(400).send({ errors: result.error.issues});
        }

        try {
            const createResidenceService = new CreateResidenceService();

            const residence = await createResidenceService.execute(result.data);

            return reply.code(201).send(residence);
        } catch (err) {
            const message = err instanceof Error ? err.message : "Erro interno"
            return reply.code(500).send({ error: message });
        }
    }
}