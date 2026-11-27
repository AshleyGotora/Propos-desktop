import { saleRepository } from "../repositories/SaleRepository.js";

export class ListSaleService {
  async execute() {
    const sales = await saleRepository.find({
      relations: { idUsers: true, paymentMethodId: true },
      order: { sale_date: "DESC" },
    });

    return sales.map(({ idUsers, id_users: _idUsers, ...sale }) => ({
      ...sale,
      user: { id: idUsers.id, fullname: idUsers.fullname },
    }));
  }
}