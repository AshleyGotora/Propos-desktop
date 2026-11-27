import { AppDataSource } from "../database/data-source.js";
import { Sale } from "../entities/sale.js";

export const saleRepository = AppDataSource.getRepository(Sale)