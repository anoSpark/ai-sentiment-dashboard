const db = require('../config/db');
const { Review, ProcessedReview } = require('../models/Review');
const { GoogleGenerativeAI } = require('@google/generative-ai');

// 1. READ: Get all reviews
const getReviews = async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM reviews ORDER BY review_date DESC');
        
        const reviews = result.rows.map(row => {
            if (row.sentiment_score) {
                return new ProcessedReview(row.id, row.customer_name, row.review_text, row.review_date, row.sentiment_score, row.ai_notes);
            }
            return new Review(row.id, row.customer_name, row.review_text, row.review_date);
        });
        
        res.json(reviews);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error retrieving reviews.' });
    }
};

// 2. CREATE: Add a new review
const createReview = async (req, res) => {
    const { customerName, text } = req.body;

    if (!customerName || !text) {
        return res.status(400).json({ error: 'Validation Error: Customer name and review text are strictly required.' });
    }

    try {
        const apiKey = process.env.GEMINI_API_KEY.trim();
        const genAI = new GoogleGenerativeAI(apiKey)

        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
        const prompt = `Analyze the sentiment of the following customer review. Respond ONLY with a valid JSON object in this exact format, nothing else: {"sentimentScore": "Positive", "aiNotes": "A one sentence summary of the review."} \n\nReview: "${text}"`;
        
        const aiResponse = await model.generateContent(prompt);
        let aiText = aiResponse.response.text();
        
        aiText = aiText.replace(/```json/g, '').replace(/```/g, '').trim();
        const aiData = JSON.parse(aiText);

        const result = await db.query(
            'INSERT INTO reviews (customer_name, review_text, sentiment_score, ai_notes) VALUES ($1, $2, $3, $4) RETURNING *',
            [customerName, text, aiData.sentimentScore, aiData.aiNotes]
        );
        
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error("Error during AI processing or DB insert:", err);
        res.status(500).json({ error: 'Failed to process and safely insert review.' });
    }
};

// 3. UPDATE: Modify a review
const updateReview = async (req, res) => {
    const { id } = req.params;
    const { customerName, text } = req.body; 
    
    try {
        const cleanApiKey = process.env.GEMINI_API_KEY.trim();
        const genAI = new GoogleGenerativeAI(cleanApiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
        const prompt = `Analyze the sentiment of the following customer review. Respond ONLY with a valid JSON object in this exact format, nothing else: {"sentimentScore": "Positive", "aiNotes": "A one sentence summary of the review."} \n\nReview: "${text}"`;
        
        const aiResponse = await model.generateContent(prompt);
        let aiText = aiResponse.response.text();
        aiText = aiText.replace(/```json/g, '').replace(/```/g, '').trim();
        const aiData = JSON.parse(aiText);

        const result = await db.query(
            'UPDATE reviews SET customer_name = $1, review_text = $2, sentiment_score = $3, ai_notes = $4 WHERE id = $5 RETURNING *',
            [customerName, text, aiData.sentimentScore, aiData.aiNotes, id]
        );
        res.json(result.rows[0]);
    } catch (err) {
        console.error("Backend Error during update:", err);
        res.status(500).json({ error: 'Failed to safely update review.' });
    }
};

// 4. DELETE: Remove a review
const deleteReview = async (req, res) => {
    const { id } = req.params;
    
    try {
        await db.query('DELETE FROM reviews WHERE id = $1', [id]);
        res.json({ message: `Review #${id} securely deleted.` });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to delete review.' });
    }
};

module.exports = { getReviews, createReview, updateReview, deleteReview };