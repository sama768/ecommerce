const Order = require('../models/order.model.js');

const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate('user', '-password')
            .populate('items.product');

        res.json(orders);
    } catch (error) {
        res.status(500).json({
            error: 'Server error'
        });
    }
};

const getOrderById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id)
            .populate('user', '-password')
            .populate('items.product');

        if (!order) {
            return res.status(404).json({
                error: 'Order not found'
            });
        }

        res.json(order);
    } catch (error) {
        res.status(500).json({
            error: 'Server error'
        });
    }
};

const createOrder = async (req, res) => {
    try {
        const newOrder = new Order(req.body);

        await newOrder.save();

        res.status(201).json({
            msg: 'Order created successfully',
            order: newOrder
        });
    } catch (error) {
        res.status(500).json({
            error: 'Server error'
        });
    }
};

const updateOrder = async (req, res) => {
    try {
        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true }
        );

        if (!order) {
            return res.status(404).json({
                error: 'Order not found'
            });
        }

        res.json({
            msg: 'Order updated successfully',
            order
        });
    } catch (error) {
        res.status(500).json({
            error: 'Server error'
        });
    }
};

const deleteOrder = async (req, res) => {
    try {
        const order = await Order.findByIdAndDelete(req.params.id);

        if (!order) {
            return res.status(404).json({
                error: 'Order not found'
            });
        }

        res.json({
            msg: 'Order deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            error: 'Server error'
        });
    }
};
module.exports = {
    getAllOrders,
    getOrderById,
    createOrder,
    updateOrder,
    deleteOrder
};