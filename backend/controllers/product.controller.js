const Product = require('../models/product.model.js');

const getAllProducts = async (req, res) => {

    try {

        const {
            search,
            category,
            brand,
            minPrice,
            maxPrice,
            sort,
            page,
            limit
        } = req.query;

        const filter = {};

        if (search) {
            filter.$or = [
                { title: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }

        if (category) {
            filter.category = category;
        }

        if (brand) {
            filter.brand = brand;
        }

        if (minPrice || maxPrice) {
            filter.price = {};

            if (minPrice) {
                filter.price.$gte = Number(minPrice);
            }

            if (maxPrice) {
                filter.price.$lte = Number(maxPrice);
            }
        }

        const sortOptions = {
            'price-asc': { price: 1 },
            'price-desc': { price: -1 },
            'rating-desc': { rating: -1 },
            'title-asc': { title: 1 }
        };

        const sortBy = sortOptions[sort] || {};

        let query = Product.find(filter, { __v: false }).sort(sortBy);

        const pageNum = Number(page) || 0;
        const limitNum = Number(limit) || 0;

        if (limitNum > 0) {
            query = query.skip(pageNum > 0 ? (pageNum - 1) * limitNum : 0).limit(limitNum);
        }

        const [products, total] = await Promise.all([
            query,
            Product.countDocuments(filter)
        ]);

        res.json({
            products,
            total
        });

    } catch (error) {

        res.status(500).json({
            error: 'Server error'
        });

    }
};


const getCategories = async (req, res) => {

    try {

        const categories = await Product.distinct('category', {
            category: { $nin: [null, ''] }
        });

        res.json(categories);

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
    getCategories,
    getProductById,
    addProduct,
    updateProduct,
    deleteProduct
};