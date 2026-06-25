const express = require('express');
const rateLimit = require('express-rate-limit');
const app = express();

app.use(express.json());
app.use(express.static('public')); // This serves your HTML file

// The hardcoded password
const ADMIN_PASSWORD = "mysecretpassword123";

const loginLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    max: 4, 
    message: "Too many attempts! Please try again in 1 minute."
});

// Protect only the /login route
app.post('/login', loginLimiter, (req, res) => {
    const { password } = req.body;

    if (password === ADMIN_PASSWORD) {
        res.status(200).send("Login Successful! Welcome.");
    } else {
        res.status(401).send("Invalid password!");
    }
});

app.listen(3000, () => console.log('Server running at http://localhost:3000'));