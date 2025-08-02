const express = require('express');
const app = express();
require("dotenv").config();
const port = process.env.PORT || 5000;
const mongoose = require('mongoose');

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));

// Middleware
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Audify Cloud backend server is running on port " + port);
})

// Routes
app.use('/api/auth', require('./routes/auth'));

app.listen(port, () => {
    console.log("Audify Cloud backend server is running on port " + port);
})