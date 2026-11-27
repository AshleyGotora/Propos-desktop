import { productSoldRepository } from "../repositories/ProductSoldRepository.js";

export class ListProductSoldService {
	async execute(sale_id: string) {
		const items = await productSoldRepository.find({
			where: { sale_id },
			relations: { product: true },
		});

		return items.map((i) => ({
			product: i.product.product,
			quantity: i.quantity,
			price: i.price,
			subtotal: i.price * i.quantity,
		}));
	}
}
