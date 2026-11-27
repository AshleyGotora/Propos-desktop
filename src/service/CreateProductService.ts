import { productRepository } from "../repositories/ProductRepository.js";
import { supplierRepository } from "../repositories/SupplierRepository.js";
import { ICreatProduct } from "../Schemas/ZodSchema.js";


export class CreateProductService {
    async execute({ product, category, price, quantity, less_quantity, supplier_id}: ICreatProduct) {
        const productAlreadyExists = await productRepository.findOne({
            where: { product }
        });

        if (productAlreadyExists) {
            throw new Error("Produto já cadastrado");
        }

        const supplier = await supplierRepository.findOne({
            where: {
                id: supplier_id
            }
        });

        if (!supplier) {
            throw new Error("O fornecedor selecionado não existe");
        };

        const productSave = productRepository.create({
            product,
            category,
            price,
            quantity,
            less_quantity,
            supplier_id
        });

        await productRepository.save(productSave);

        return productSave;

    }
}