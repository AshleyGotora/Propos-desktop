import type { FastifyRequest, FastifyReply } from "fastify";
import { ListProductService } from "../service/ListProductService.js";

export class ListProductController {
    async handler(request: FastifyRequest, reply: FastifyReply) {
        const product = await new ListProductService().execute();

        return reply.send(product);
    }
}