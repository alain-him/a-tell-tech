const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());


const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "", 
    database: "kigali_innovation_db",
    port: 3307
});

db.connect((err) => {
    if (err) {
        console.log("Database connection failed:", err);
    } else {
        console.log("Connected to MySQL database");
    }
});



app.post("/clients", (req, res) => {
    const { names, sex, address, phone, email } = req.body;

    const sql = "INSERT INTO client (names, sex, address, phone, email) VALUES (?, ?, ?, ?, ?)";

    db.query(sql, [names, sex, address, phone, email], (err, result) => {
        if (err) {
            res.status(500).json(err);
        } else {
            res.json({ message: "Client inserted successfully", id: result.insertId });
        }
    });
});



app.get("/clients", (req, res) => {
    const sql = "SELECT * FROM client";

    db.query(sql, (err, result) => {
        if (err) {
            res.status(500).json(err);
        } else {
            res.json(result);
        }
    });
});



app.put("/clients/:id", (req, res) => {
    const id = req.params.id;
    const { names, sex, address, phone, email } = req.body;

    const sql = "UPDATE client SET names=?, sex=?, address=?, phone=?, email=? WHERE id=?";

    db.query(sql, [names, sex, address, phone, email, id], (err, result) => {
        if (err) {
            res.status(500).json(err);
        } else {
            res.json({ message: "Client updated successfully" });
        }
    });
});



app.delete("/clients/:id", (req, res) => {
    const id = req.params.id;

    const sql = "DELETE FROM client WHERE id=?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            res.status(500).json(err);
        } else {
            res.json({ message: "Client deleted successfully" });
        }
    });
});



app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});













app.post("/register", (req, res) => {
    const { username, email, password } = req.body;

    const sql = "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";

    db.query(sql, [username, email, password], (err, result) => {
        if (err) {
            res.status(500).json({ message: "User already exists or error" });
        } else {
            res.json({ message: "User registered successfully" });
        }
    });
});





app.post("/login", (req, res) => {
    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email = ? AND password = ?";

    db.query(sql, [email, password], (err, result) => {
        if (err) {
            res.status(500).json({ message: "Server error" });
        } 
        else if (result.length > 0) {
            res.json({ message: "Login successful" });
        } 
        else {
            res.status(401).json({ message: "Invalid email or password" });
        }
    });
});
