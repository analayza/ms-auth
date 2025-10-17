import { findTokenByUserId, findUserByEmail, updateLoggedinToTrue } from "../repository/AuthRepository.js"

export default async function loginService(email, password){
    try{
        const user = await findUserByEmail(email);

        if(!user){
            throw new Error("Email ou senha inválido.");
        }

        if(password !== user.password){
            throw new Error("Email ou senha inválido.")
        }

        const token = await findTokenByUserId(user.id);
        await updateLoggedinToTrue(user.id)
        return token.token;
    }catch(error){
        throw error;
    }
}