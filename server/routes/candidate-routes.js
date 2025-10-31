const express = require('express'); 
const candidateRouter = express.Router();

const { CreateCandidate, CandidateDetails } = require('../controllers/candidate-controller');

candidateRouter.post('/candidate-details', CreateCandidate);
candidateRouter.get('/total-candidate', CandidateDetails);

module.exports = candidateRouter;