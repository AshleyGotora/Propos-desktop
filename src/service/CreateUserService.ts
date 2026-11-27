import { userRepository } from "../repositories/UserRepository.js";
import { hash } from "bcrypt"
import { ICreateUser } from "../Schemas/ZodSchema.js";
import "dotenv/config"
import { profileRepository } from "../repositories/ProfileRepository.js";

export class CreateUserService {
    async execute({ fullname, username, contact, profile_id }: ICreateUser) {
        const userAlreadyExists = await userRepository.findOne({
            where: { username }
        });

        const userMobileNumber = await userRepository.findOne({
            where: { contact }
        });

        if (userAlreadyExists) {
            throw new Error("Usuário já existe!");
        }

        if (userMobileNumber) {
            throw new Error("Número de telefone já existe!");
        };

        const userProfile = await profileRepository.findOne({
            where: {
                id: profile_id
            }
        });

        if (!userProfile) {
            throw new Error("Perfil não encontrado!")
        };

        const default_password = process.env.DEFAULT_PASSWORD;

        if (!default_password) {
            throw new Error("DEFAULT_PASSWORD não foi definido no .env")
        };

        const passwordHash = await hash(default_password, 12);

        const user = userRepository.create({
            fullname,
            username,
            password: passwordHash,
            contact,
            profile_id,
            must_change_password: true
        });

        await userRepository.save(user);

        const { password: _password, ...userWithouPassword} = user;

        return userWithouPassword;
    }
}