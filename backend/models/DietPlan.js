const mongoose = require('mongoose');

const dietPlanSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: Date, default: Date.now },
    recommended_diet: { type: String, required: true },
    total_target_calories: { type: Number, required: true },
    meals: {
        Breakfast: { items: String, calories: Number, is_eaten: { type: Boolean, default: false } },
        Lunch: { items: String, calories: Number, is_eaten: { type: Boolean, default: false } },
        Snacks: { items: String, calories: Number, is_eaten: { type: Boolean, default: false } },
        Dinner: { items: String, calories: Number, is_eaten: { type: Boolean, default: false } }
    },
    macro_distribution: {
        Protein: String,
        Carbs: String,
        Fats: String
    }
});

module.exports = mongoose.model('DietPlan', dietPlanSchema);
