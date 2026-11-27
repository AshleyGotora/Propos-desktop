import { userRepository } from "../repositories/UserRepository.js";


export class ListUserService {
   async execute() {
        const users = await userRepository.find({
            relations: { profileId: true },
            order: { username: "ASC" }
        });

        return users.map(({ password: _password, ...user }) => user );
   } 
}