import { AppDataSource } from "../database/data-source.js";
import { Supplier } from "../entities/supplier.js";


export const supplierRepository = AppDataSource.getRepository(Supplier).extend({
    async findSupplier(supplier_name: string) {
        return this.findOneBy({ supplier_name });
    }
})