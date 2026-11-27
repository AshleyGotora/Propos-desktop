import type { FastifyRequest, FastifyReply } from "fastify";
import { userRepository } from "../repositories/UserRepository";

export function ensureProfile(allowed: string[]) {
	return async (request: FastifyRequest, reply: FastifyReply) => {
		const user = await userRepository.findOne({
			where: {
				id: request.user_id,
			},
			relations: { profileId: true },
		});

		if (!user || !allowed.includes(user.profileId.name)) {
			return reply.code(403).send({ error: "Acesso negado" });
		}
	};
}