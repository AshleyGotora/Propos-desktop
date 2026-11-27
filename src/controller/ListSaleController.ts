import { FastifyReply, FastifyRequest } from "fastify";
import { ListSaleService } from "../service/ListSaleService.js";


export class ListSaleController {
    async handler(request: FastifyRequest, reply: FastifyReply) {
        const sales = await new ListSaleService().execute();

        return reply.send(sales);
    }
}