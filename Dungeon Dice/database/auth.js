import { getDBConnection } from "./getDBConnection.js";


export async function findUserByUsername(username) {
    const db = await getDBConnection()

    try {
        const user = await db.get(`
            SELECT id, name, username, password FROM users
            WHERE username = ?
            `, [username])
    
        return user
    } catch (err) {
        console.error('Error get user by Id:', err)
    }
}

export async function findUserById(userId) {
    const db = await getDBConnection()

    try {
        const user = await db.get(`
            SELECT id, name, username FROM users
            WHERE id = ?
            `, [userId])
    
        return user
    } catch (err) {
        console.error('Error get user by Id:', err)
    }
}

export async function createUser(name, username, hashed) {
    const db = await getDBConnection()

    try {
        const user = await db.run(`
            INSERT INTO users (name, username, password)
            VALUES (?, ?, ?)
            `, [name, username, hashed])

        return user
    } catch(err) {
        console.err('Error create user:', err)
    }
}