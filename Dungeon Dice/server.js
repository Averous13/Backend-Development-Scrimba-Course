import "dotenv/config";
import express from "express";
import gameRouter from "./routes/diceGameRoutes.js";
import session from "express-session";
import authRouter from "./routes/auth.js";

const app = express()
const PORT = process.env.PORT 
const secret = process.env.SECRET

app.use(express.json())

app.use(session({
    secret: secret,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: false,
        sameSite: 'lax'
    }
}))

app.use(express.static('public'))

app.use('/api', gameRouter)
app.use('/api/auth', authRouter)


app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`)
}).on('error', (error) => {
    console.error(`Failed to start server: ${error}`)
})
