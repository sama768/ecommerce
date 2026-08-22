const express = require('express');

const productController =
    require('../controllers/product.controller.js');

const {
    validate,
    productValidationRules,
    productUpdateValidationRules
} = require('../middlewares/validationSchema.js');

const router = express.Router();

router.get('/categories', productController.getCategories);

router.route('/')
    .get(productController.getAllProducts)
    .post(productValidationRules, validate, productController.addProduct);

router.route('/:id')
    .get(productController.getProductById)
    .patch(productUpdateValidationRules, validate, productController.updateProduct)
    .delete(productController.deleteProduct);

module.exports = router;