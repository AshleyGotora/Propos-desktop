import { Profile } from "../entities/profile.js";
import { AppDataSource } from "../database/data-source.js";

export const profileRepository = AppDataSource.getRepository(Profile);