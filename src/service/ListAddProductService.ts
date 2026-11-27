import { stockMovementRepository } from "../repositories/StockMovementRepository";
import { STOCK_TYPES } from "../types/stock";

export class ListAddProductService {
    async execute() {
        return stockMovementRepository.find({
            where: {
                stock_type: STOCK_TYPES[0],
            },
            relations: { productId: true, userId: true },
            order: { created_at: "DESC" },
        });
    }
}