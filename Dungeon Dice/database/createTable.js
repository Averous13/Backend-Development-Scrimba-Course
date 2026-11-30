import path from 'node:path'
import sqlite3 from 'sqlite3'
import { open } from 'sqlite'
import { getDBConnection } from './getDBConnection.js'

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
        );
    `)

    await db.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            email TEXT UNIQUE NOT NULL,
            username TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
    `)

    await db.exec(`
        CREATE TABLE IF NOT EXISTS runs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER DEFAULT 1 REFERENCES users(id),
            total_battles INTEGER DEFAULT 0,
            wins INTEGER DEFAULT 0,
            losses INTEGER DEFAULT 0
        );
    `)

    await db.close()
    console.log('table heroes & runs created') 
}

createTable()