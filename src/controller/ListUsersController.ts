import { ListUserService } from "../service/ListUserService.js";
import type { FastifyRequest, FastifyReply } from "fastify";


export class ListUsersController {
    async handler(request: FastifyRequest, reply: FastifyReply) {
        const users = await new ListUserService().execute();

        return reply.send(users);
    }
}