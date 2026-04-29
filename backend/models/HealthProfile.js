const mongoose = require('mongoose');

const healthProfileSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    age: { type: Number, required: true },
    gender: { type: String, required: true },
    height_cm: { type: Number, required: true },
    weight_kg: { type: Number, required: true },
    bmi: { type: Number, required: true },
    disease_type: { type: String, required: true },
    severity: { type: String, required: true },
    physical_activity_level: { type: String, required: true },
    clinical_markers: {
        cholesterol_mg_dL: { type: Number, required: true },
        glucose_mg_dL: { type: Number, required: true }
    },
    updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('HealthProfile', healthProfileSchema);
