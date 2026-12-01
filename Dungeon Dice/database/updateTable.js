import { getDBConnection } from "./getDBConnection.js";

async function updateTable() {
    const db = await getDBConnection()
    try {

        await db.exec(`
            DROP TABLE users
            `)

        console.log('restart user table')
        
    } catch (err) {
        console.error('Error altering table', err)
    } finally {
        await db.close()
    }

}

updateTable()