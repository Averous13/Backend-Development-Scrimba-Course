import { getDBConnection } from "./getDBConnection.js"

export async function getAllHeroes(){
    const db =  await getDBConnection()

    try {
        const heroes = await db.all(`
            SELECT * FROM heroes    
        `)
        
        return heroes
    } catch (err) {
        console.error('Fetch Hero error:', err)
    }
}