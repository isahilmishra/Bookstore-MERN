require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');

console.log(process.env.MONGO_URI);

// Connect to Database
connectDB();

const app = express();

const bookRoutes = require('./routes/bookRoutes');
const userRoutes = require('./routes/userRoutes');


//MiddleWare
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Server is running');
});

app.use('/api/books', bookRoutes);
app.use('/api/users', userRoutes);

app.listen(5000, () => {
    console.log('Server Started');
});