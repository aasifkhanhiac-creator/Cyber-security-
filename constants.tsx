// This file contains the source code strings that will be displayed in the "Project Files" section
// for the student to copy/paste for their actual Node.js assignment.

export const BACKEND_SERVER_JS = `/**
 * Cyber Security Toolkit - Backend Server
 * 
 * Demonstrates:
 * 1. Secure Session Management
 * 2. SQL Injection Prevention (Parameterized Queries)
 * 3. Password Hashing (bcrypt)
 * 4. XSS Prevention (Input Sanitization)
 */

const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcrypt');
const session = require('express-session');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public')); // Serve frontend files

// SECURE: Session configuration
app.use(session({
    secret: 'super-secret-key-change-this-in-production',
    resave: false,
    saveUninitialized: false,
    cookie: { 
        secure: false, // Set to true if using HTTPS
        httpOnly: true, // Prevents XSS attacks from stealing cookies
        maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
}));

// Database Setup
const db = new sqlite3.Database('./cybersecurity.db', (err) => {
    if (err) console.error(err.message);
    console.log('Connected to the SQLite database.');
});

// Create Users Table if not exists
db.run(\`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT
)\`);

// --- ROUTES ---

// 1. SECURE REGISTRATION
app.post('/register', async (req, res) => {
    const { username, password } = req.body;

    try {
        // SECURITY: Hash password before storing
        // Salt rounds = 10 (Good balance of security/performance)
        const hashedPassword = await bcrypt.hash(password, 10);

        // SECURITY: Use Parameterized Query (?) to prevent SQL Injection
        const sql = 'INSERT INTO users (username, password) VALUES (?, ?)';
        
        db.run(sql, [username, hashedPassword], function(err) {
            if (err) {
                return res.status(400).json({ error: 'User already exists or invalid data' });
            }
            res.json({ message: 'User registered successfully' });
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

// 2. SECURE LOGIN
app.post('/login', (req, res) => {
    const { username, password } = req.body;

    const sql = 'SELECT * FROM users WHERE username = ?';
    
    db.get(sql, [username], async (err, user) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        if (!user) return res.status(401).json({ error: 'Invalid credentials' });

        // SECURITY: Compare hashed password
        const match = await bcrypt.compare(password, user.password);
        
        if (match) {
            req.session.userId = user.id;
            req.session.username = user.username;
            res.json({ message: 'Login successful' });
        } else {
            res.status(401).json({ error: 'Invalid credentials' });
        }
    });
});

// 3. DASHBOARD (Protected Route)
app.get('/dashboard', (req, res) => {
    if (!req.session.userId) {
        return res.status(403).json({ error: 'Unauthorized' });
    }
    // SECURITY: XSS Prevention relies on Frontend (React) or escaping output
    // Here we just return JSON, which is generally safe from Reflected XSS
    res.json({ message: \`Welcome to the secure dashboard, \${req.session.username}!\` });
});

app.post('/logout', (req, res) => {
    req.session.destroy();
    res.json({ message: 'Logged out' });
});

app.listen(PORT, () => {
    console.log(\`Server running on http://localhost:\${PORT}\`);
});
`;

export const PACKAGE_JSON = `{
  "name": "cyber-security-toolkit",
  "version": "1.0.0",
  "description": "BCA Cyber Security Project",
  "main": "server.js",
  "scripts": {
    "start": "node server.js"
  },
  "dependencies": {
    "bcrypt": "^5.1.0",
    "express": "^4.18.2",
    "express-session": "^1.17.3",
    "sqlite3": "^5.1.6"
  }
}`;

export const README_MD = `# Cyber Security Toolkit

## Project Overview
This project demonstrates secure web application development practices. It implements secure user registration/login, prevents SQL Injection using parameterized queries, and discusses XSS prevention.

## Tech Stack
- **Backend:** Node.js, Express
- **Database:** SQLite
- **Security:** bcrypt (hashing), express-session (secure cookies)

## How to Run
1. Install Node.js
2. Open terminal in this folder
3. Run \`npm install\` to install dependencies
4. Run \`npm start\`
5. Open browser at \`http://localhost:3000\`

## Security Features
1. **Password Hashing:** Uses bcrypt with 10 rounds of salt.
2. **SQL Injection:** Uses SQLite parameterized queries (e.g., \`VALUES (?, ?)\`) instead of string concatenation.
3. **Session Management:** HTTPOnly cookies to prevent session theft via XSS.
`;
