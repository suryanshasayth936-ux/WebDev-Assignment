const express = require("express");
const router = express.Router();
const bookController = require("../controllers/bookController");


router.get("/", bookController.renderHomePage);
router.get("/add-book", bookController.renderAddBookPage);
router.get("/edit-book/:id", bookController.renderEditBookPage);


router.post("/add-book", bookController.addBook);
router.post("/update-book/:id", bookController.updateBook);
router.post("/delete-book/:id", bookController.deleteBook);
router.get("/search", bookController.searchBook); 

module.exports = router;