const express = require('express');
require('dotenv').config();
const db = require('./config/db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

const reviewRoutes = require('./routes/reviewRoutes');
app.use('/api', reviewRoutes);

app.get('/test-db', async (req, res) => {
    try{
        const result = await db.query('SELECT NOW()');
        res.json({
            message: "Database connection successful!",
            databaseTime: result.rows[0].now
        });
    } catch (err) {
        console.error("Database connection error:", err);
        res.status(500).json({ error: 'Failed to connect to the database' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running live on http://localhost:${PORT}`);
});