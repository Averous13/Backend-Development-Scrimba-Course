import { getDBConnection } from "./getDBConnection.js";

async function updateTable() {
    const db = await getDBConnection()
    try {

        await db.exec(`
            DELETE FROM runs
            `)

        console.log('restart runs table')
        
    } catch (err) {
        console.error('Error altering table', err)
    } finally {
        await db.close()
    }

}

updateTable()