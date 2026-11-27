import { userRepository } from "../repositories/UserRepository.js";
import type { IAuthUser } from "../Schemas/ZodSchema.js";
import { compare } from "bcrypt"
import jwt from "jsonwebtoken"
import "dotenv/config"


export class AuthenticationService {
    async execute({ username, password }: IAuthUser) {
        const useRepository = userRepository;
        const jwtscretkey = process.env.JWT_SECRET_KEY;

        if (!jwtscretkey) {
            throw new Error("JWT_SECRET não foi definido no .env");
        }

        const user = await useRepository.findOne({
            where: { username },
            relations: { profileId: true }
        });

        if (!user) {
            throw new Error("Username ou senha incorrecta!");
        }

        const passwordHash = await compare(password, user.password);

        if (!passwordHash) {
            throw new Error("Username ou senha incorrecta!");
        }

        const token = jwt.sign({
            username: user.username, 
        }, jwtscretkey , {
            subject: user.id,
            expiresIn: "1d"
        });

        return { token, must_change_password: user.must_change_password, profile: user.profileId.name};
    } 
}