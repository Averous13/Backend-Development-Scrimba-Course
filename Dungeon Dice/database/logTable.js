import { getDBConnection } from './getDBConnection.js'

async function logTable() {
  const db = await getDBConnection()

  // const tableName = 'heroes'
  const tableName = 'users'
  // const tableName = 'runs'

  try { 
    const table = await db.all(`SELECT * FROM ${tableName}`)
    console.table(table)

  } catch (err) {

    console.error('Error fetching table:', err.message)

  } finally {

    await db.close()

  }
}

logTable()