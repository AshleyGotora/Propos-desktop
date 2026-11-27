import { hash } from "bcrypt";
import { userRepository } from "../repositories/UserRepository";
import { ICreateChangeDefaultPasssword } from "../Schemas/ZodSchema";
import "dotenv/config"


export class CreateChangeDefaultPasswordService {
    async execute({ user_id ,custom_password }: ICreateChangeDefaultPasssword & { user_id: string }) {
        const user =  await userRepository.findOne({
            where: {
                id: user_id
            }
        });

        if (!user) {
            throw new Error("Usuário não encontrado");
        };

        if (!user.must_change_password) {
            throw new Error("Senha já foi alterada");
        };

        const default_password = process.env.DEFAULT_PASSWORD;

        if (!default_password) {
            throw new Error("DEFAULT_PASSWORD não foi definido no .env")
        };

        if (custom_password === default_password) {
            throw new Error("A senha padrão já não é válida. Digite sua senha")
        }

        const customPasswordHash = await hash(custom_password, 12);
        
        user.password = customPasswordHash;
        user.must_change_password = false

        await userRepository.save(user);
    }
}