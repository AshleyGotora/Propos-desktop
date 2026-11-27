import type { FastifyRequest, FastifyReply } from "fastify";
import { ListResidenceService } from "../service/ListResidenceService.js";

export class ListResidenceController {
    async handler(request: FastifyRequest, reply: FastifyReply) {
        const residence = await new ListResidenceService().execute();

        return reply.send(residence)
    }
}