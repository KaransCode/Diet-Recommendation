const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const axios = require('axios');
const User = require('./models/User');
const HealthProfile = require('./models/HealthProfile');
const DietPlan = require('./models/DietPlan');

const app = express();
const PORT = process.env.PORT || 5000;
const ML_SERVICE_URL = 'http://localhost:8000/predict';

app.use(cors());
app.use(express.json());

// MongoDB Connection (Update with your Atlas URI if needed)
mongoose.connect('mongodb://127.0.0.1:27017/vitaflow', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Test Route
app.get('/api/health', (req, res) => {
    res.json({ status: 'VitaFlow Backend is running' });
});

// Create/Update Health Profile and Generate Diet Plan
app.post('/api/generate-diet', async (req, res) => {
    try {
        const { userId, ...profileData } = req.body;
        
        // 1. Call Python ML Service
        const mlResponse = await axios.post(ML_SERVICE_URL, profileData);
        const dietData = mlResponse.data;

        // 2. Save Diet Plan to MongoDB (Skipping User/Profile save for simplicity in this demo, but you can add it)
        /*
        const newDietPlan = new DietPlan({
            userId: userId,
            recommended_diet: dietData.recommended_diet,
            total_target_calories: dietData.total_target_calories,
            meals: dietData.meals,
            macro_distribution: dietData.macro_distribution
        });
        await newDietPlan.save();
        */

        // 3. Return generated plan to frontend
        res.json({
            message: "Diet plan generated successfully",
            plan: dietData
        });

    } catch (error) {
        console.error("Error generating diet:", error.message);
        res.status(500).json({ error: "Failed to generate diet plan. Make sure ML service is running on port 8000." });
    }
});

app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});
