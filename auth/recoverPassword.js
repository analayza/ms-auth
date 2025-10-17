import { findUserByEmail, recoverPasswordRepository } from "../repository/authRepository.js";

export default async function recoverPasswordService(email, doc_number, newPassword) {
    try {
        const user = await findUserByEmail(email);

        if (!user) {
            throw new Error("Email não encontrado.");
        }

        if (user.email !== email) {
            throw new Error("Email inválido.");
        }

        if (doc_number !== user.doc_number) {
            throw new Error("doc_number inválido.")
        }

        const recover = await recoverPasswordRepository(email, doc_number, newPassword, user.id);
        return recover;
    } catch (error) {
        throw error;
    }
}