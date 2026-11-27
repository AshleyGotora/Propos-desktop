import { AppDataSource } from "../database/data-source.js";
import { Residence } from "../entities/residence.js";


export const residenceRepository = AppDataSource.getRepository(Residence).extend({
    async findResidence(residence_name: string) {
        return this.findOneBy({ residence_name });
    }
})