const mongoose = require('mongoose');

const candidateSchema = new mongoose.Schema({
    FirstName: { type: String, required: true },
    LastName: { type: String, required: true },
    Email: { type: String, required: false},
    Phone: { type: String, required: true },
    DateofBirth: { type: Date, required: true },
    Grade: { type: String, required: true },
    College: { type: String, required: true },
    FieldOfInterest: { type: String, required: true },
    CareerGoal: { type: String, required: true },
    Notes: { type: String, required: false },
    Terms: { type: String, required: true },
    PaymentID: { type: String, required: true },
}, { timestamps: true });

const Candidate = mongoose.models.Candidate || mongoose.model('Candidate', candidateSchema);

module.exports = Candidate;