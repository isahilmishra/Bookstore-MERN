const Book = require('../models/Book');
const getBooks = async (req, res) => {

    try {

        const keyword = req.query.keyword;

        let books;

        if (keyword) {

            books = await Book.find({
                title: {
                    $regex: keyword,
                    $options: 'i'
                }
            });

        } else {

            books = await Book.find();

        }

        res.json(books);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
const createBook = async (req, res) => {

    try {

        const { title, author, price } = req.body;

        const book = await Book.create({
            title,
            author,
            price
        });

        res.status(201).json(book);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
const getBookById = async (req, res) => {
    try {

        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.json(book);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
const updateBook = async (req, res) => {

    const book = await Book.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(book);
};

const deleteBook = async (req, res) => {

    await Book.findByIdAndDelete(req.params.id);

    res.json({
        message: "Book deleted"
    });
};

module.exports = {
    getBooks,
    createBook,
    getBookById,
    updateBook,
    deleteBook
};
