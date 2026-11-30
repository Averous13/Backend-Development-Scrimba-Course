import path from 'node:path'
import sqlite3 from 'sqlite3'
import { open } from 'sqlite'

async function createTable() {
    const db = await getDBConnection()

    await db.exec(`
        CREATE TABLE IF NOT EXISTS heroes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            attackPower INTEGER NOT NULL,
            defensePower INTEGER NOT NULL,
            maxHp INTEGER NOT NULL,
            imageUrl TEXT NOT NULL
        )
    `)

    await db.close()
    console.log('table heroes created') 
}

createTable()