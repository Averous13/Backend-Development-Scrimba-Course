import { createDiceGameEngine } from '../domain/diceGameEngine.js'
import { getAllHeroes } from '../database/heroes.js';
import express from 'express';

const engine = createDiceGameEngine(await getAllHeroes());

const gameRouter = express.Router()

gameRouter.get('/heroes', (req, res) => {
    const heroes = engine.getHeroes()
    res.status(200).json({ heroes: heroes})
})

gameRouter.post('/battle/start', (req, res) => {
    const { heroId } = req.body

    if (!heroId) {
        return res.status(400).json({ error: 'Hero ID is required'})
    }

    const battle = engine.startBattle(heroId)

    res.status(200).json({
        playerHero: battle.playerHero,
        computerHero: battle.computerHero,
        playerHp: battle.playerHp,
        computerHp: battle.computerHp,
        message:  "Battle started. Roll to attack!"
    })
})

gameRouter.post('/battle/round', (req, res) => {
    const round = engine.playRound()

    if(!round) {
        res.status(400).json({ message: 'Battle invalid'})
    }

    res.status(200).json({
        playerHero: round.playerHero,
        computerHero: round.computerHero,
        playerAttackRoll: round.playerAttackRoll,
        playerDefenseRoll: round.playerDefenseRoll,
        computerAttackRoll: round.computerAttackRoll,
        computerDefenseRoll: round.computerDefenseRoll,
        playerHp: round.playerHp,
        computerHp: round.computerHp,
        outcome: round.outcome,
        message: 'Battle started. Roll to attack!'
    })
})

gameRouter.post('/battle/reset', (req, res) => {
    engine.resetBattle()
    res.status(200).json({ message: "Battle reset."})
})



export default gameRouter



