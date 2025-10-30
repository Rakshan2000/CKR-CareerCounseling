const express = require('express');
require('./database'); 
const candidateRoutes = require('./routes/candidate-routes');
const paymentRoutes = require('./routes/payment-routes');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(cors());

app.use(express.json());

app.use('/api/candidateRoute',candidateRoutes);
app.use('/api/paymentRoute',paymentRoutes);

app.use('/api', (req,res)=>{
    res.status(200).json({message: 'API is working'});
});

app.listen(process.env.PORT, ()=> console.log(`Server started on port ${process.env.PORT}`));