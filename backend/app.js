const express = require('express');
const cors = require('cors');

const connection = require('./db/connection');

const productRoute = require('./routes/product.route');
const userRoute = require('./routes/user.route');
const orderRoute = require('./routes/order.route');

const app = express();

app.use(cors());
app.use(express.json());

connection();

app.use('/users', userRoute);
app.use('/products', productRoute);
app.use('/orders', orderRoute);

app.get('/', (req, res) => {
    res.json({
        message: 'E-Commerce API is running'
    });
});

app.listen(4000, () => {
    console.log('Server running on port 4000');
});