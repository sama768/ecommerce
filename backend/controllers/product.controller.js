const Product = require('../models/product.model.js');

const getAllProducts = async (req, res) => {

    try {

        const products = await Product.find(
            {},
            { __v: false }
        );

        res.json(products);

    } catch (error) {

        res.status(500).json({
            error: 'Server error'
        });

    }
};


const getProductById = async (req, res) => {

    try {

        const product = await Product.findById(
            req.params.id
        );

        if (!product) {

            return res.status(404).json({
                error: 'Product not found'
            });

        }

        res.json(product);

    } catch (error) {

        res.status(500).json({
            error: 'Server error'
        });

    }
};


const addProduct = async (req, res) => {

    try {

        const product = new Product(req.body);

        await product.save();

        res.status(201).json({
            msg: 'Product created successfully',
            product
        });

    } catch (error) {

        res.status(500).json({
            error: 'Server error'
        });

    }
};


const updateProduct = async (req, res) => {

    try {

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true }
        );

        if (!product) {

            return res.status(404).json({
                error: 'Product not found'
            });

        }

        res.json({
            msg: 'Product updated successfully',
            product
        });

    } catch (error) {

        res.status(500).json({
            error: 'Server error'
        });

    }
};


const deleteProduct = async (req, res) => {

    try {

        const product = await Product.findByIdAndDelete(
            req.params.id
        );

        if (!product) {

            return res.status(404).json({
                error: 'Product not found'
            });

        }

        res.json({
            msg: 'Product deleted successfully'
        });

    } catch (error) {

        res.status(500).json({
            error: 'Server error'
        });

    }
};


module.exports = {
    getAllProducts,
    getProductById,
    addProduct,
    updateProduct,
    deleteProduct
};