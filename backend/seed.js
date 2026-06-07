require('dotenv').config();

const mongoose = require('mongoose');
const Book = require('./models/Book');
const books = require('./data/books');

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {

    await Book.deleteMany();

    await Book.insertMany(books);

    console.log('Books Added Successfully');

    process.exit();

  })
  .catch((error) => {

    console.log(error);

    process.exit(1);

  });