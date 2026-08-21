const express = require('express');

const productController =
    require('../controllers/product.controller.js');

const router = express.Router();

router.route('/')
    .get(productController.getAllProducts)
    .post(productController.addProduct);

router.route('/:id')
    .get(productController.getProductById)
    .patch(productController.updateProduct)
    .delete(productController.deleteProduct);

module.exports = router;