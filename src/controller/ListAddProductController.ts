import { FastifyReply, FastifyRequest } from "fastify";
import { ListAddProductService } from "../service/ListAddProductService";

export class ListAddProductController {
    async handler(request: FastifyRequest, reply: FastifyReply) {
        const listAddProductService = new ListAddProductService();
        const products = await listAddProductService.execute();

        return reply.send(products);
    }
}