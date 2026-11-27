import type { FastifyRequest, FastifyReply } from "fastify";
import { CreateProductService } from "../service/CreateProductService.js";
import { createProductSchema } from "../Schemas/ZodSchema.js";

export class CreateProductController {
	async handler(request: FastifyRequest, reply: FastifyReply) {
		const result = createProductSchema.safeParse(request.body);

		if (!result.success) {
			return reply.code(400).send({ errors: result.error.issues });
		}

		try {
			const createProductService = new CreateProductService();
			const product = await createProductService.execute(result.data);

			return reply.code(201).send(product);
		} catch (err) {
            const message = err instanceof Error ? err.message : "Erro Interno"
            
            return reply.code(500).send({ error: message });
        }
	}
}
