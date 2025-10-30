const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://ckrakshan_db_user:ckrakshan_db_user@cluster0.b09njxg.mongodb.net/').then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));