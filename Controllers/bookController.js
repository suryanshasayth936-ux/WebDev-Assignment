const Book = require("../models/Book");

const renderHomePage = async (req, res) => {
    try {
        const allBooks = await Book.find();
        res.render("index", { books: allBooks });
    } catch (err) {
        res.send("Failed to fetch books.");
    }
};

const renderAddBookPage = (req, res) => {
    res.render("add-book");
};

const renderEditBookPage = async (req, res) => {
    try {
        const foundBook = await Book.findById(req.params.id);
        res.render("edit-book", { book: foundBook });
    } catch (err) {
        res.send("Failed to find book for editing.");
    }
};


const addBook = async (req, res) => {
    try {
        const newBook = new Book(req.body);
        await newBook.save();
        res.redirect("/");
    } catch (err) {
        res.send("Failed to save book.");
    }
};

const updateBook = async (req, res) => {
    try {
        await Book.findByIdAndUpdate(req.params.id, req.body);
        res.redirect("/");
    } catch (err) {
        res.send("Failed to update book.");
    }
};

const deleteBook = async (req, res) => {
    try {

        await Book.findByIdAndDelete(req.params.id);
        res.redirect("/");
    } catch (err) {
        res.send("Failed to delete book.");
    }
};

const searchBook = async (req, res) => {
    try {
        const searchName = req.query.name;
        const foundBooks = await Book.find({ BookName: { $regex: searchName, $options: "i" } });
        res.render("index", { books: foundBooks }); 
    } catch (err) {
        res.send("Search failed.");
    }
};

module.exports = { 
    renderHomePage, renderAddBookPage, renderEditBookPage, 
    addBook, updateBook, deleteBook, searchBook 
};