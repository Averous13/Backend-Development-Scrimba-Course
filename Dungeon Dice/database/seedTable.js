import sqlite3 from 'sqlite3'
import { open } from 'sqlite'
import path from 'node:path'
import { heroes } from '../data/heroes.js'
import { getDBConnection } from './getDBConnection.js'

async function seedTable() {
    const db = await getDBConnection()

    try {
        await db.exec('BEGIN TRANSACTION')

        for (const {name, attackPower, defensePower, maxHp, imageUrl} of heroes) {
            await db.run(`
                INSERT INTO heroes (name, attackPower, defensePower, maxHp, imageUrl)
                VALUES (?, ?, ?, ?, ?)
                `, [name, attackPower, defensePower, maxHp, imageUrl])
        }

        const users = {
            name: 'adib syambudi',
            email: 'syambudiadib@gmail.com',
            username: 'aDibsyam25',
            password: '12345'
        }
        await db.run(`
            INSERT INTO users (name, email, username, password)
            VALUES(?, ?, ?, ?)
            `, [users.name, users.email, users.username, users.password])

        await db.exec('COMMIT')
        console.log('Heroes record added 12 rows & 1 user')
    } catch(err) {
        await db.exec('ROLLBACK')
        console.error('Failed seeding data heroes:', err)
    } finally {
        await db.close()
        console.log('Database connection closed')
    }
}

seedTable()