const { body, validationResult } = require('express-validator');

const validate = (req, res, next) => {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {

        return res.status(400).json({
            errors: errors.array()
        });

    }

    next();
};


const productValidationRules = [

    body('title')
        .trim()
        .notEmpty().withMessage('Title is required')
        .isLength({ min: 2 }).withMessage('Title must be at least 2 characters'),

    body('description')
        .trim()
        .notEmpty().withMessage('Description is required'),

    body('price')
        .notEmpty().withMessage('Price is required')
        .isFloat({ min: 0 }).withMessage('Price must be a positive number'),

    body('discountPercentage')
        .optional()
        .isFloat({ min: 0, max: 100 }).withMessage('Discount must be between 0 and 100'),

    body('rating')
        .optional()
        .isFloat({ min: 0, max: 5 }).withMessage('Rating must be between 0 and 5'),

    body('stock')
        .optional()
        .isInt({ min: 0 }).withMessage('Stock must be a positive integer'),

    body('brand')
        .optional()
        .trim(),

    body('category')
        .optional()
        .trim(),

    body('thumbnail')
        .optional()
        .trim(),

    body('images')
        .optional()
        .isArray().withMessage('Images must be an array')

];


const productUpdateValidationRules = [

    body('title')
        .optional()
        .trim()
        .isLength({ min: 2 }).withMessage('Title must be at least 2 characters'),

    body('description')
        .optional()
        .trim()
        .notEmpty().withMessage('Description cannot be empty'),

    body('price')
        .optional()
        .isFloat({ min: 0 }).withMessage('Price must be a positive number'),

    body('discountPercentage')
        .optional()
        .isFloat({ min: 0, max: 100 }).withMessage('Discount must be between 0 and 100'),

    body('rating')
        .optional()
        .isFloat({ min: 0, max: 5 }).withMessage('Rating must be between 0 and 5'),

    body('stock')
        .optional()
        .isInt({ min: 0 }).withMessage('Stock must be a positive integer'),

    body('images')
        .optional()
        .isArray().withMessage('Images must be an array')

];


module.exports = {
    validate,
    productValidationRules,
    productUpdateValidationRules
};
