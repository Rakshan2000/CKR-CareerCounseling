const joi = require('joi');
const Candidate = require('../models/candidate');

const candidateSchema = joi.object({
    FirstName: joi.string().required(),
    LastName: joi.string().required(),
    Email: joi.string().email().allow("").optional(),
    Phone: joi.string().required().max(10),
    DateofBirth: joi.date().iso().required(),
    Grade: joi.string().required(),
    College: joi.string().required(),
    FieldOfInterest: joi.string().required(),
    CareerGoal: joi.string().required(),
    Notes: joi.string().allow("").optional(),
    Terms: joi.boolean().required(),
    PaymentID: joi.string().required(),
});

const CreateCandidate = async (req, res, next) => {
    console.log("Received candidate details:", req.body); // Debugging log
    let { FirstName, LastName, Email, Phone, DateofBirth, Grade, College, FieldOfInterest, CareerGoal, Notes, Terms, PaymentID } = req.body;

    // Typecast Terms to boolean
    Terms = Terms === 'true';

    try {
        await candidateSchema.validateAsync({ FirstName, LastName, Email, Phone, DateofBirth, Grade, College, FieldOfInterest, CareerGoal, Notes, Terms, PaymentID });
    } catch (error) {
        return res.status(400).json({ error: error.details[0].message });
    }

    try {
        const isCandidateExist = await Candidate.findOne({ Phone: Phone });
        if (isCandidateExist) {
            console.log("Candidate exists");
            return res.status(400).json({ success: false, error: 'Candidate with this phone number already exists' });
        } else {
            const newlyCandidate = await Candidate.create({
                FirstName,
                LastName,
                Email,
                Phone,
                DateofBirth,
                Grade,
                College,
                FieldOfInterest,
                CareerGoal,
                Notes,
                Terms,
                PaymentID
            });

            if (newlyCandidate) {
                return res.status(201).json({ success: true, message: 'Candidate registered successfully' });
            }
        }
    } catch (error) {
        if (error.response) {
            // The request was made, and the server responded with a status code outside the 2xx range
            console.error("Error response data:", error.response.data);
            console.error("Error response status:", error.response.status);
            console.error("Error response headers:", error.response.headers);
        } else if (error.request) {
            // The request was made, but no response was received
            console.error("No response received:", error.request);
        } else {
            // Something else happened while setting up the request
            console.error("Error message:", error.message);
        }

        return res.status(500).json({ success: false, error: 'Server error' });
    }
};

const CandidateDetails = async (req, res, next) => {
    try {

        const totalCandidates = await Candidate.find({});
        return res.status(200).json({ success: true, totalCandidates: totalCandidates });
    } catch (error) {
        return res.status(500).json({ success: false, error: 'Server error - Unable to fetch data' });
    }
}
module.exports = { CreateCandidate, CandidateDetails };