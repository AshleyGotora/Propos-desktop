
import { stockMovementRepository } from "../repositories/StockMovementRepository.js";

export class ListStockMovementsService {
  async execute() {
    const movements = await stockMovementRepository.find({
      relations: { productId: true, userId: true },
      order: { created_at: "DESC" },
    });

    return movements.map(({ userId, ...movement }) => ({
      ...movement,
      user: { id: userId.id, fullname: userId.fullname },
    }));
  }
}