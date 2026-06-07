require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');

console.log(process.env.MONGO_URI);

// Connect to Database
connectDB();

const app = express();

const bookRoutes = require('./routes/bookRoutes');

//MiddleWare
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Server is running');
});

app.use('/api/books', bookRoutes);

app.listen(5000, () => {
    console.log('Server Started');
});