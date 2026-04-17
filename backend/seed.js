const mysql = require('mysql2');
const bcrypt = require('bcryptjs');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', 
    database: 'bitdevs_db'
});

const seedUser = async () => {
    const username = "Admin";
    const email = "admin@bitdevsgtga.org";
    const password = "123456"; 
    
    // On hache le mot de passe avant de l'enregistrer
    const hashedPassword = await bcrypt.hash(password, 10);

    const sql = "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";
    db.query(sql, [username, email, hashedPassword], (err, result) => {
        if (err) {
            console.error("❌ Erreur :", err.message);
        } else {
            console.log("✅ Utilisateur créé avec succès !");
            console.log("📧 Email :", email);
            console.log("🔑 Mot de passe :", password);
        }
        process.exit();
    });
};

seedUser();