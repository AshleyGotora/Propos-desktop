import { residenceRepository } from "../repositories/ResidenceRepository.js";


export class ListResidenceService {
    async execute() {
        return residenceRepository.find()
    }
}