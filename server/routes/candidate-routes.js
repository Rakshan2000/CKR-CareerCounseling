const express = require('express'); 
const candidateRouter = express.Router();

const { CandidateDetails } = require('../controllers/candidate-controller');

candidateRouter.post('/candidate-details', CandidateDetails);

module.exports = candidateRouter;