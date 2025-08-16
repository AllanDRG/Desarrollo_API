const express = require('express');
const router = express.Router();
const ctrl = require('./bookController');

router.get('/books', ctrl.listBooks);
router.get('/books/:id', ctrl.getBookById);
router.post('/books', ctrl.createBook);
router.put('/books/:id', ctrl.updateBook);
router.delete('/books/:id', ctrl.deleteBook);

module.exports = router;
