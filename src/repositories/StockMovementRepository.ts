import { AppDataSource } from "../database/data-source.js";
import { StockMovement } from "../entities/stockMovement.js";


export const stockMovementRepository = AppDataSource.getRepository(StockMovement);