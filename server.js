const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MongoDB Shard connection jo cloud par bina kisi network issue ke connect hoga
const dbURI = 'mongodb://publicUser:weather123@cluster0-shard-00-00.v8unm.mongodb.net:27017,cluster0-shard-00-01.v8unm.mongodb.net:27017,cluster0-shard-00-02.v8unm.mongodb.net:27017/weatherDB?ssl=true&replicaSet=atlas-9xmuu3-shard-0&authSource=admin&retryWrites=true&w=majority';

mongoose.connect(dbURI)
.then(() => console.log("Cloud Database connected successfully! 🎉"))
.catch(err => console.error("Database error:", err.message));

// User Schema
const userSchema = new mongoose.Schema({
    username: { type: String, required: true },
    password: { type: String, required: true }
});
const User = mongoose.model('User', userSchema);

// --- 1. SIGNUP ROUTE ---
app.post('/api/signup', async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) {
            return res.status(400).json({ success: false, message: "Fields khali nahi chodh sakte!" });
        }

        const cleanUsername = username.trim();
        const userExists = await User.findOne({ username: cleanUsername });
        
        if (userExists) {
            return res.status(400).json({ success: false, message: "Username pehle se liya hua h!" });
        }

        const nayaUser = new User({ username: cleanUsername, password });
        await nayaUser.save();
        res.status(201).json({ success: true, message: "Account ban gaya! Ab login karo. 🎉" });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server error: " + error.message });
    }
});

// --- 2. LOGIN ROUTE ---
app.post('/api/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const cleanUsername = username.trim();
        const user = await User.findOne({ username: cleanUsername, password });
        
        if (user) {
            res.json({ success: true, message: "Login successful!" });
        } else {
            res.status(401).json({ success: false, message: "Galat username ya password!" });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: "Server error!" });
    }
});

// Cloud environments automatically port assign karte hain, isliye process.env.PORT zaroori h
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});