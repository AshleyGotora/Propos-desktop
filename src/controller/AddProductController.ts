import { FastifyReply, FastifyRequest } from "fastify";
import { addProductSchema } from "../Schemas/ZodSchema";
import { AddProductService } from "../service/AddProductService";


export class AddProductController {
    async handler(request: FastifyRequest, reply: FastifyReply) {
        const result = addProductSchema.safeParse(request.body);

        if (!result.success) {
            return reply.code(400).send(result.error.issues);
        }

        try {
            const addProductService = await new AddProductService().execute({
                ...result.data,
                user_id: request.user_id
            });

            return reply.code(200).send({addProductService});

        } catch (err) {
            const message = err instanceof Error ? err.message : "Erro no servidor"
            return reply.code(500).send({message})
        }
    }
}