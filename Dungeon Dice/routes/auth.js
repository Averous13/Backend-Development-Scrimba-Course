import express from "express";
import bcrypt from "bcryptjs";
import { createUser, findUserById, findUserByUsername } from "../database/auth.js";


const authRouter = express.Router()

authRouter.get('/me', async (req, res) => {
    if (!req.session.userId) {
        return res.status(200).json({ isLoggedIn: false })
    }

    try {
        const user = await findUserById(req.session.userId)
        return res.status(200).json({ isLoggedIn: true, name: user.username })

    } catch (err) {
        console.error('Error profile:', err)
        return res.status(500).json({ error: "Internal server error" })
    }
})

authRouter.post('/register', async (req, res) => {
    let { name, username, password } = req.body
    
    if (!name || !username || !password ) {
        return res.status(400).json({ error: "All fields are required." })
    }

    name = name.trim()
    username = username.trim()
    password = password.trim()

    if (!/^[a-zA-Z0-9_-]{1,20}$/.test(username)) {
        return res.status(400).json({ error: "Username must be 1–20 characters, using letters, numbers, _ or -." })
    }

    
    try {
        const isExisting = await findUserByUsername(username)
    
        if (isExisting) {
            return res.status(400).json({ error: "Username already in use." })
        }

        const hashed = await bcrypt.hash(password, 10)
        const result = await createUser(name, username, hashed)

        req.session.userId = result.lastID

        return res.status(201).json({ message: "User registered" })

    } catch (err) {
        console.error('Error registering user:', err)
        return res.status(500).json({ error: "Registration failed. Please try again." })
    }
})

authRouter.post('/login', async (req, res) => {
    const { username, password } = req.body

    if(!username || !password) {
        return res.status(400).json({ error: "All fields are required" })
    }
    try {
        const user = await findUserByUsername(username)

        if (!user) {
            return res.status(401).json({ error: "Invalid Credentials" })
        }

        const isValid = await bcrypt.compare(password, user.password)

        if (!isValid) {
            return res.status(401).json({ error: "Invalid Credentials" })
        }

        req.session.userId = user.id
        return res.status(200).json({ message: "Logged in" })
    } catch(err) {
        console.error('Error login:', err)
        return res.status(500).json({ error: "Login failed. Please try again." })
    }

})

authRouter.post('/logout', (req, res) => {
    req.session.destroy( () => {
        res.status(200).json({ message: "Logged out" })
    })
})

export default authRouter