import { productRepository } from "../repositories/ProductRepository.js";


export class ListProductService {
    async execute() {
        return productRepository.find({
            relations: { supplierId: true },
            order: { product: "ASC" }
        });
    }
}