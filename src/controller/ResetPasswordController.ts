import { FastifyReply, FastifyRequest } from "fastify";
import { ResetCustomPassword } from "../service/ResetCustomPassword";


export class ResetPasswordController {
    async handler(request:  FastifyRequest, reply: FastifyReply) {
        const { id } = request.params as { id: string }

        await new ResetCustomPassword().execute({ user_id: id});

        return reply.code(200).send({ message: "Senha reposta com sucesso"});
    }
}