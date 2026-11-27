import { AppDataSource } from "../database/data-source.js";
import { Products } from "../entities/products.js";


export const productRepository = AppDataSource.getRepository(Products).extend({
    async getProduct(product: string) {
        return this.findOneBy({ product });
    }
});