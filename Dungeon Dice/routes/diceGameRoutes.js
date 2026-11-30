import { createDiceGameEngine } from '../domain/diceGameEngine.js'
import express from 'express';

const engine = createDiceGameEngine();

const gameRouter = express.Router()

gameRouter.get('/heroes', (req, res) => {
    const heroes = engine.getHeroes()
    res.json({ heroes: heroes})
})

export default gameRouter



