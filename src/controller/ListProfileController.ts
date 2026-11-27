import type { FastifyRequest, FastifyReply } from "fastify";
import { ListProfileService } from "../service/ListProfileService.js";

export class ListProfileController {
    async handler(request: FastifyRequest, reply: FastifyReply) {
        const profiles = await new ListProfileService().execute();

        return reply.send(profiles);
    }
}