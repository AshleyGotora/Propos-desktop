import { AppDataSource } from "../database/data-source.js";
import { Products } from "../entities/products.js";
import { ProductSold } from "../entities/productSold.js";
import { Sale } from "../entities/sale.js";
import { StockMovement } from "../entities/stockMovement.js";
import { STOCK_TYPES } from "../types/stock.js";

type ISaleItem = {
    product_id: string,
    quantity: number
}

type ICreateSale = {
    user_id: string,
    payment_method_id: string,
    items: ISaleItem[];
}

export class CreateSaleService {
    async execute({user_id, payment_method_id, items}: ICreateSale) {
        return AppDataSource.transaction(async (manager) => {
            let total  = 0;

            const sale = manager.create(
                Sale,
                {
                    id_users: user_id,
                    payment_method_id,
                    total: 0
                }
            );
            await manager.save(sale);

            for (const item of items) {
                const product = await manager.findOne(
                    Products,
                    {
                        where: { id: item.product_id }
                    }
                )
                if (!product) throw new Error("Produto não encontrado");
                if (product.quantity < item.quantity) throw new Error("Stock insuficiente para efectuar a venda");

                total += product.price * item.quantity;

                await manager.save(manager.create(ProductSold, {
                    product_id: product.id,
                    sale_id: sale.id,
                    quantity: item.quantity,
                    price: product.price
                }));

                product.quantity -= item.quantity;
                await manager.save(product);

                await manager.save(manager.create(StockMovement, {
                    product_id: product.id,
                    user_id,
                    stock_type: STOCK_TYPES[1],
                    quantity: item.quantity,
                }));
            };

            sale.total = Math.round(total * 100) / 100
            await manager.save(sale);
            return sale;
        });
    }
}