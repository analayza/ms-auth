import { existToken, findUserById, updateLoggedinToFalse } from "../repository/AuthRepository.js";


export default async function LogoutService(token){
    try{
        const existTokenResult = await existToken(token);

        if(!existTokenResult){
            throw new Error("Token inválido.");
        }

        const user = await findUserById(existTokenResult.id_user);
        await updateLoggedinToFalse(user.id)
    }catch(error){
        throw error;
    }
}