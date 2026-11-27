import type { FastifyRequest, FastifyReply } from "fastify";
import { createUserSchema } from "../Schemas/ZodSchema.js";
import { CreateUserService } from "../service/CreateUserService.js";

export class CreateUserController {
	async handle(request: FastifyRequest, reply: FastifyReply) {
		const result = createUserSchema.safeParse(request.body);

		if (!result.success) {
			return reply.code(400).send({ errors: result.error.issues });
		}

		try {
			const createUserService = new CreateUserService();

			const user = await createUserService.execute(result.data);

			return reply.code(201).send(user);
		} catch (err) {
            const message = err instanceof Error ? err.message : "Erro interno"
            
            return reply.code(500).send({ error: message });
        }
	}
}
