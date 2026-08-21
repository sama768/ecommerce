const express = require('express');

const orderController = require('../controllers/order.controller.js');

const router = express.Router();

router.route('/')
    .get(orderController.getAllOrders)
    .post(orderController.addOrder);

router.route('/:id')
    .get(orderController.getOrderById)
    .patch(orderController.updateOrder)
    .delete(orderController.deleteOrder);

module.exports = router;
