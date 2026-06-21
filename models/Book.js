const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
    BookName: { type: String, required: true },
    AuthorName: { type: String, required: true, minlength: 3 },
    Category: { type: String },
    Price: { type: Number },
    Quantity: { type: Number }
});

module.exports = mongoose.model("Book", bookSchema);