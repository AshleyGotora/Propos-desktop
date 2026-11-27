import type { FastifyRequest, FastifyReply } from "fastify";
import { createPaymentMethodSchema } from "../Schemas/ZodSchema";
import { CreatePaymentMethodService } from "../service/CreatePaymentMethodService";

export class CreatePaymentMethodController {
    async handler(request: FastifyRequest, reply: FastifyReply) {
        const result = createPaymentMethodSchema.safeParse(request.body);

        if (!result.success) {
           return reply.code(400).send({ errors: result.error.issues});
        };

        try {
            const createPaymentMethodService = new CreatePaymentMethodService();

            const paymentMethod = await createPaymentMethodService.execute(result.data);

            return reply.code(201).send(paymentMethod);
        } catch (err) {
            const message = err instanceof Error ? err.message : "Erro interno";
            
            return reply.code(500).send({ error: message });
        }
        
    }
}