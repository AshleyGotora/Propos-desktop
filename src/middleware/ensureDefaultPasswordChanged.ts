import { FastifyReply, FastifyRequest } from "fastify";
import { userRepository } from "../repositories/UserRepository";


export async function ensureDefaultPasswordChanged(request: FastifyRequest, reply: FastifyReply): Promise<void> {
    const user = await userRepository.findOne({
        where: {
            id: request.user_id
        }
    });

    if (!user) {
        reply.code(404).send({ error: "Usuário não encontrado" });
        return
    };

    const verifyPasswordChanged = user.must_change_password

    if (verifyPasswordChanged) {
        reply.code(403).send({ error: "Altere a senha padrão primeiro antes de usar o sistema"});
        return
    };
}