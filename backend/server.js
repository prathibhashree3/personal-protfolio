const express = require("express");
const cors = require("cors");
const db = require("./db");
const path = require("path");
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../frontend")));

// Home Route
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/landingpage.html"));
});

// Projects API
app.get("/projects", (req, res) => {

    const sql = "SELECT * FROM projects";

    db.query(sql, (err, result) => {

        if (err) {
            console.log(err);
            res.status(500).send("Database Error");
        } else {
            res.json(result);
        }

    });

});
app.post("/contact", (req, res) => {

    const { name, email, message } = req.body;

    const sql = "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)";

    db.query(sql, [name, email, message], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json({
                message: "Failed to send the message."
            });
        }

        res.json({
            message: "Message sent successfully!"
        });

    });

});


// Start Server
app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});