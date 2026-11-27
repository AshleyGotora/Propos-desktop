import type { FastifyRequest, FastifyReply } from "fastify";
import { ListPaymentMethodService } from "../service/ListPaymentMethodService.js";

export class ListPaymentMethodController {
    async handler(request: FastifyRequest, reply: FastifyReply) {
        const paymentsMethod = await new ListPaymentMethodService().execute();

        return reply.send(paymentsMethod);
    }
}