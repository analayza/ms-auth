import findUserService from "../auth/FindUser.js";
import loginService from "../auth/Login.js";
import recoverPasswordService from "../auth/RecoverPassword.js";
import registerService from "../auth/Register.js";
import LogoutService from "../auth/Logout.js";

export async function registerController(req, res) {
    try {
        const { email, doc_number, password, username, full_name, loggedin } = req.body
        const create = await registerService(email, doc_number, password, username, full_name, loggedin)
        return res.status(201).json({
            create
        })
    } catch (error) {
        return res.status(500).json({
            error: "Erro interno no servidor. " + error
        })
    }
}

export async function loginController(req, res) {
    try {
        const { email,password} = req.body
        const login = await loginService(email,password);
        return res.status(200).json({
            login
        })
    } catch (error) {
        return res.status(401).json({
            error: "Credenciais invalidas. " + error
        })
    }
}


export async function recoverPasswordController(req, res) {
    try {
        const { email, doc_number, newPassword} = req.body
        const recoverPassword = await recoverPasswordService(email, doc_number, newPassword);
        return res.status(200).json({
            recoverPassword
        })
    } catch (error) {
        return res.status(404).json({
            error: "Os dados não existem ou não pertencem a esse usuário. " + error
        })
    }
}

export async function findUserController(req, res) {
    try {
        const authHeader = req.headers['authorization'];

        if (!authHeader) {
            return res.status(400).json({ error: "Token não fornecido." });
        }

        const token = authHeader.replace("SDWork ", "");
        const user = await findUserService(token);

        return res.status(200).json(user);

    } catch (error) {
        const status = error.status || 500;
        const message = error.message || "Erro interno no servidor.";
        return res.status(status).json({ error: message });
    }
}

export async function LogoutController(req, res) {
    try {
        const authHeader = req.headers['authorization'];
        if (!authHeader) {
            return res.status(400).json({ erro: "Token não fornecido" });
        }

        const token = authHeader.replace("SDWork ", "").trim();

        await LogoutService(token);

        return res.status(200).json({ success: "Logout realizado com sucesso" });
    } catch (error) {
        console.log(error)
        res.status(500).json({
            erro: "Erro ao realizar logout"
        })
    }
}