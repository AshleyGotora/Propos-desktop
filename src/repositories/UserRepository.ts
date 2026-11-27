import { User } from "../entities/user.js";
import { AppDataSource } from "../database/data-source.js";

export const userRepository = AppDataSource.getRepository(User).extend({
    async findByUsername(username: string) {
        return this.findOneBy({ username });
    }
})