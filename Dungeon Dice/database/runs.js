import { getDBConnection } from "./getDBConnection.js";

export async function createRun(userId) {
    const db = await getDBConnection()

    try {
        const result = await db.run(`
            INSERT INTO runs (user_id)
            VALUES (?)
            `, userId)

        return result.lastID

    } catch (err) {
        console.err('Error create run:', err)
    } finally {
        await db.close()
    }
}

export async function updateRunStats(runId, outcome){
    const db = await getDBConnection()
    let win = 0
    let lost = 0

    try {
        if (outcome === 'player_win') {
            win = 1
        } else if (outcome === 'player_loss') {
            lost = 1
        }

        await db.run(`
            UPDATE runs
            SET total_battles = total_battles + 1,
                wins = wins + ?,
                losses = losses + ?
            WHERE id = ?
            `, [win, lost, runId])

    } catch (err) {
        console.error('Error updating run:', err)
    } finally {
        await db.close()
    }
} 