const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

// Connexion à MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      // Votre utilisateur MySQL
    password: '',      // Votre mot de passe
    database: 'bitdevs_db'
});

// Route d'inscription (pour créer le premier utilisateur)
app.post('/api/register', async (req, res) => {
    const { username, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const query = "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";
    db.query(query, [username, email, hashedPassword], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: "Utilisateur créé !" });
    });
});

// Route de Login
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    const query = "SELECT * FROM users WHERE email = ?";
    
    db.query(query, [email], async (err, results) => {
        if (err || results.length === 0) return res.status(401).json({ message: "Utilisateur non trouvé" });
        
        const user = results[0];
        const isMatch = await bcrypt.compare(password, user.password);
        
        if (!isMatch) return res.status(401).json({ message: "Mot de passe incorrect" });
        
        const token = jwt.sign({ id: user.id }, 'SECRET_KEY', { expiresIn: '1h' });
        res.json({ token, username: user.username });
    });
});

app.listen(5000, () => console.log("Serveur lancé sur le port 5000"));