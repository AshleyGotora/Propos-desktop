import { residenceRepository } from "../repositories/ResidenceRepository.js";
import { supplierRepository } from "../repositories/SupplierRepository.js";
import type { ICreateSupplier } from "../Schemas/ZodSchema.js";

export class CreateSupplierService {
	async execute({
		supplier_name,
		residence_id,
		contact,
		email,
	}: ICreateSupplier) {
		const supplierAlreadyExists = await supplierRepository.findOne({
			where: { supplier_name },
		});

		if (supplierAlreadyExists) {
			throw new Error("Fornecedor já cadastrado");
		}

		const residenceAlreadyExists = await residenceRepository.findOne({
			where: {
				id: residence_id,
			},
		});

		if (!residenceAlreadyExists) {
			throw new Error("A residencia selecionada não existe");
		}

		if (email) {
			const supplierEmailAlreadyRegisted = await supplierRepository.findOne({
				where: { email },
			});
			if (supplierEmailAlreadyRegisted) {
				throw new Error("O email digitado já existe");
			}
		}

		const supplierContactAlreadyRegisted = await supplierRepository.findOne({
			where: { contact },
		});

		if (supplierContactAlreadyRegisted) {
			throw new Error("O contacto digitado já existe");
		}

		const supplier = supplierRepository.create({
			supplier_name,
			residence_id,
			contact,
			email,
		});

		await supplierRepository.save(supplier);

		return supplier;
	}
}
