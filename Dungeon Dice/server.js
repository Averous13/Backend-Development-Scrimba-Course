import "dotenv/config";
import express from "express";
import gameRouter from "./routes/diceGameRoutes.js";

const app = express()
const PORT = process.env.PORT 

app.use(express.json())

app.use(express.static('public'))

app.use('/api', gameRouter)

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`)
}).on('error', (error) => {
    console.error(`Failed to start server: ${error}`)
})
