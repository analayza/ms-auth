import { findUserByToken } from "../repository/AuthRepository.js";

export default async function findUserService(token){
    const user = await findUserByToken(token);

    if (!user) {
        throw new Error("Token inválido.")
    }
    return user;
}