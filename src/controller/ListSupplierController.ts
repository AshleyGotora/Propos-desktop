import type { FastifyRequest, FastifyReply } from "fastify";
import { ListSupplierService } from "../service/ListSupplierService.js";

export class ListSupplierController {
    async handler(request: FastifyRequest, reply: FastifyReply) {
        const supplier = await new ListSupplierService().execute();

        return reply.send(supplier);
    }
}