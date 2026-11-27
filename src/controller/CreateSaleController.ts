import { FastifyReply, FastifyRequest } from "fastify";
import { createSaleSchema } from "../Schemas/ZodSchema.js";
import { CreateSaleService } from "../service/CreateSaleService.js";

export class CreateSaleController {
	async handler(request: FastifyRequest, reply: FastifyReply) {
		const result = createSaleSchema.safeParse(request.body);

		if (!result.data) {
			return reply.code(400).send({ errors: result.error.issues });
		}

		try {
			const sale = await new CreateSaleService().execute({
                ...result.data,
                user_id: request.user_id
            });
            
            return reply.code(201).send(sale)
		} catch (err) {
            const message = err instanceof Error ? err.message : "Erro no servidor";
            return reply.code(400).send({ error: message });
        }
	}
}
