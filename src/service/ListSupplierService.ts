import { supplierRepository } from "../repositories/SupplierRepository.js";


export class ListSupplierService {
    async execute() {
        return supplierRepository.find({
            relations: { residenceId: true },
            order: { supplier_name: "ASC" }
        });
    }
}