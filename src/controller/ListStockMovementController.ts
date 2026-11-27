import type { FastifyRequest, FastifyReply } from "fastify";
import { ListStockMovementsService } from "../service/ListStockMovementService.js";

export class ListStockMovementController {
	async handler(request: FastifyRequest, reply: FastifyReply) {
		const movements = await new ListStockMovementsService().execute();
		return reply.send(movements);
	}
}
