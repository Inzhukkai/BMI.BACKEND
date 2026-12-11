
const express = require('express');
const path = require('path');

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));

// Connect CSS folder
app.use(express.static(path.join(__dirname, 'public')));

// GET: Show HTML page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// POST: Calculate BMI
app.post('/calculate-bmi', (req, res) => {

    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    // Validate input
    if (
        !Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight <= 0 ||
        height <= 0
    ) {
        return res.send(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>BMI Error</title>
                <link rel="stylesheet" href="/style.css">
            </head>
            <body>
                <div class="container">
                    <h1>Error</h1>
                    <p>Please enter positive valid numbers.</p>
                    <a href="/">Go Back</a>
                </div>
            </body>
            </html>
        `);
    }

    // Calculate BMI
    const bmi = weight / (height **2);

    // Determine BMI category
    let category;
    let categoryClass;

    if (bmi < 18.5) {
        category = 'Underweight';
        categoryClass = 'underweight';
    } else if (bmi < 25) {
        category = 'Normal weight';
        categoryClass = 'normal';
    } else if (bmi < 30) {
        category = 'Overweight';
        categoryClass = 'overweight';
    } else {
        category = 'Obese';
        categoryClass = 'obese';
    }

    // Display BMI result
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>BMI Result</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>

            <div class="container">
                <h1>Your BMI Result</h1>

                <div class="result ${categoryClass}">
                    <p>Your BMI:</p>
                    <div class="bmi-number">
                        ${bmi.toFixed(2)}
                    </div>
                    <h2>${category}</h2>
                </div>

                <a href="/">Calculate Again</a>
            </div>

        </body>
        </html>
    `);
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log('================================');
    console.log('BMI Calculator Server Started!');
    console.log(`Website: http://localhost:${PORT}`);
    console.log('================================');
});
