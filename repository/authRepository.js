import dataBase from "../config.js"

export async function registerRepository(email, doc_number, password, username, full_name, loggedin) {
    const queryCreate = `INSERT INTO usuario (email, doc_number, password, username, full_name, loggedin)
        VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *`
    const values = [email, doc_number, password, username, full_name, loggedin];
    const res = await dataBase.query(queryCreate, values)

    const token = Buffer.from(email + doc_number, 'utf-8').toString('base64');

    const queryCreateToken = `INSERT INTO token (id_user, token) VALUES ($1, $2)`
    const userId = res.rows[0].id;
    const valuesToken = [userId, token];
    await dataBase.query(queryCreateToken, valuesToken)

    return token
}

export async function findUserByEmail(email) {
    try{
        const query = `select * from usuario where email = $1`
        const user = await dataBase.query(query, [email]);
        return user.rows[0];
    }catch(error){
        throw error;
    }
}

export async function findUserByDoc(doc_number) {
    try{
        const query = `select * from usuario where doc_number = $1`
        const user = await dataBase.query(query, [doc_number]);
        return user.rows[0];
    }catch(error){
        throw error;
    }
}

export async function findTokenByUserId(userId) {
    try{
        const query = `select * from token where id_user = $1`
        const token = await dataBase.query(query, [userId]);
        return token.rows[0];
    }catch(error){
        throw error;
    }
}

export async function findUserByToken(token) {
    const query = `
        SELECT usuario.id, usuario.email, usuario.doc_number, usuario.username, usuario.full_name, usuario.loggedin
        FROM usuario
        JOIN token ON usuario.id = token.id_user
        WHERE token.token = $1`;
    const res = await dataBase.query(query, [token]);
    return res.rows[0]; 
}

export async function recoverPasswordRepository(email, doc_number, newPassword, id_user) {
        const queryRecovePassword = `UPDATE usuario SET password = $1 WHERE id = $2`
        const valuesToken = [newPassword, id_user];
        await dataBase.query(queryRecovePassword, valuesToken);

        const newToken = Buffer.from(email + doc_number, 'utf-8').toString('base64');
        const queryUpdateToken = `UPDATE token SET token = $1 WHERE id_user = $2 RETURNING token`
        const valuesNewToken = [newToken, id_user ]
        const res = await dataBase.query(queryUpdateToken, valuesNewToken);
        return res.rows[0].token;
}

export async function updateLoggedinToFalse(userId) {
    try{
        const query = `update usuario set loggedin = false where id = $1`
        await dataBase.query(query, [userId]);
    }catch(error){
        throw error;
    }
}

export async function updateLoggedinToTrue(userId) {
    try{
        const query = `update usuario set loggedin = true where id = $1`
        await dataBase.query(query, [userId]);
    }catch(error){
        throw error;
    }
}

export async function existToken(token) {
    try{
        const query = `select * from token where token = $1`;
        const result = await dataBase.query(query, [token]);

        return result.rows[0];
    }catch(error){
        throw error;
    }
}

export async function findUserById(id) {
    try{
        const query = `select * from usuario where id = $1`

        const user = await dataBase.query(query, [id]);
        return user.rows[0];
    }catch(error){
        throw error;
    }
}