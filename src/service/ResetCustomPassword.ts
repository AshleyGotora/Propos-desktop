import { hash } from "bcrypt";
import { userRepository } from "../repositories/UserRepository";
import "dotenv/config"

type IResetCustomPassword = {
    user_id: string
}


export class ResetCustomPassword {
    async execute({ user_id }: IResetCustomPassword ) {
        const user = await userRepository.findOne({
            where: {
                id: user_id
            }
        });

        if (!user) {
            throw new Error("Usuário não encontrado");
        };

        const default_password = process.env.DEFAULT_PASSWORD;

        if (!default_password) {
            throw new Error("DEFAULT_PASSWORD não foi definido no .env")
        };

        const defaultPasswordHash = await hash(default_password, 12);

        user.must_change_password = true;
        user.password = defaultPasswordHash;

        await userRepository.save(user);
    }
}