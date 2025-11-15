const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const categoryController = require('../controllers/categoryController');

router.post('/category', auth, categoryController.createCategory);
router.get('/categories', auth, categoryController.listCategories);
router.put('/category/:categoryId', auth, categoryController.updateCategory);
router.delete('/category/:categoryId', auth, categoryController.deleteCategoryIfEmpty);

module.exports = router;
