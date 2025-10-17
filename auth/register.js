import { registerRepository } from "../repository/AuthRepository.js";

export default async function registerService(email, doc_number, password, username, full_name, loggedin){
    try{
        const createUser = await registerRepository(email, doc_number,password,username,full_name,loggedin)
        return createUser;
    }catch(error){
        console.log(error)
    }
}