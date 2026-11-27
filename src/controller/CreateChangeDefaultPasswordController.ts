import type { FastifyReply, FastifyRequest } from "fastify";
import { createChangeDefaultPasswordSchema } from "../Schemas/ZodSchema.js";
import { CreateChangeDefaultPasswordService } from "../service/CreateChangeDefaultPasswordService.js";

export class CreateChangeDefaultPasswordController {
	async handler(request: FastifyRequest, reply: FastifyReply) {
		const result = createChangeDefaultPasswordSchema.safeParse(request.body);

		if (!result.success) {
			return reply.code(400).send(result.error.issues);
		}

		try {
			await new CreateChangeDefaultPasswordService().execute({
				...result.data,
				user_id: request.user_id,
			});

			return reply.code(201).send({ send: "Senha alterada com sucesso" });
		} catch (err) {
			const message = err instanceof Error ? err.message : "Erro no servidor";
			if (message === "Senha já foi alterada") {
				return reply.code(409).send({ error: message });
			}
			return reply.code(500).send({ error: message });
		}
	}
}
