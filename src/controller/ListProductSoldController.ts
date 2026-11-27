import type { FastifyRequest, FastifyReply } from "fastify";
import { ListProductSoldService } from "../service/ListProductSoldService.js";

export class ListProductSoldController {
	async handler(request: FastifyRequest, reply: FastifyReply) {
		const { saleId } = request.params as { saleId: string };
		const items = await new ListProductSoldService().execute(saleId);
		return reply.send(items);
	}
}
