import type { FastifyRequest, FastifyReply } from "fastify";
import { createSupplierSchema } from "../Schemas/ZodSchema.js";
import { CreateSupplierService } from "../service/CreateSupplierService.js";

export class CreateSupplierController {
    async handler(request: FastifyRequest, reply: FastifyReply) {
        const result = createSupplierSchema.safeParse(request.body);

        if (!result.success) {
            return reply.code(400).send({ errors: result.error.issues });
        };

        try {
            const createSupplierService = new CreateSupplierService();

            const supplier = await createSupplierService.execute(result.data);

            return reply.code(201).send(supplier);  
        } catch (err) {
            const message = err instanceof Error ? err.message : "Erro interno"
            return reply.code(500).send({ error: message })

        }
    }
}