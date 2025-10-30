const express = require('express');
const paymentRouter = express.Router();
const {processPayment, verifyPayment} = require('../controllers/payment-controller');

// Placeholder controller function
paymentRouter.post('/process-payment', processPayment);
paymentRouter.post('/verify-payment', verifyPayment);
module.exports = paymentRouter;