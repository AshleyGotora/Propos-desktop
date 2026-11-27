import { AppDataSource } from "../database/data-source.js";
import { Products } from "../entities/products.js";
import { StockMovement } from "../entities/stockMovement.js";
import type { IAddProduct } from "../Schemas/ZodSchema.js";
import { STOCK_TYPES } from "../types/stock";

export class AddProductService {
  async execute({ user_id, product_id, quantity }: IAddProduct & { user_id: string }) {
    return AppDataSource.transaction(async (manager) => {
      const product = await manager.findOne(Products, {
        where: { id: product_id },
      });

      if (!product) {
        throw new Error("Produto não encontrado");
      }

      product.quantity += quantity;
      await manager.save(product);

      await manager.save(
        manager.create(StockMovement, {
          product_id: product.id,
          user_id,
          stock_type: STOCK_TYPES[0],
          quantity,
        })
      );

      return { id: product.id, product: product.product, quantity: product.quantity };
    });
  }
}