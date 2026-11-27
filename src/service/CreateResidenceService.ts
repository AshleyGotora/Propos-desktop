import { residenceRepository } from "../repositories/ResidenceRepository.js";
import { ICreateResidence } from "../Schemas/ZodSchema.js";


export class CreateResidenceService {
    async execute({ residence_name }: ICreateResidence) {
        const residenceAlreadyExists = await residenceRepository.findOne({
            where: { residence_name }
        });

        if (residenceAlreadyExists) {
            throw new Error("Residencia já cadastrada");
        };

        const residence = residenceRepository.create({
            residence_name
        });

        await residenceRepository.save(residence);

        return residence;
    }
}