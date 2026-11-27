import { AppDataSource } from "../database/data-source.js";
import { ProductSold } from "../entities/productSold.js";


export const productSoldRepository = AppDataSource.getRepository(ProductSold);