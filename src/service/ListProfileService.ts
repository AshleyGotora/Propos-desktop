import { profileRepository } from "../repositories/ProfileRepository.js";


export class ListProfileService {
    async execute() {
        return profileRepository.find();
    }
}