const Razorpay = require('razorpay');
const crypto = require('crypto');
const dotenv = require('dotenv');
dotenv.config();

const processPayment = (req, res) => {

    const { amount } = req.body;
    console.log("Amount received for payment processing:", amount);
    try{
        const instance = new Razorpay({
            key_id: process.env.KEY_ID,
            key_secret: process.env.KEY_SECRET,
    });

        const options = {
            amount: Number(amount*100),  // amount in the smallest currency unit
            currency: 'INR',
            receipt: crypto.randomBytes(10).toString("hex"),
        };
        instance.orders.create(options, function(err, order) {
            if(err){
                return res.status(500).json({ success: false, message: 'Payment processing failed', error: err.message });
            } 
            res.status(200).json({ success: true, data : order, message: 'Payment processed successfully' });  
        });

    }catch(error){
        return res.status(500).json({ success: false, message: 'Payment processing failed', error: error.message });
    }
};

const verifyPayment = (req, res) => {
    // Implementation for payment verification
    console.log("Verifying payment with data:", req.body);
    try {
        const {
            razorpay_orderID,
            razorpay_paymentID,
            razorpay_signature } = req.body;
        const sign = razorpay_orderID + "|" + razorpay_paymentID;
        const resultSign = crypto
        .createHmac("sha256",process.env.KEY_SECRET)
        .update(sign.toString())
        .digest("hex");

        if (razorpay_signature == resultSign){
            return res.status(200).json({message:"Payment verified successfully"});
        }

    } catch(error) {
        console.log(error);
        res.status(500).json({message:"Internal Server Error!"});
    }
}

module.exports = {processPayment,verifyPayment};