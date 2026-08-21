const express = require('express');
const cors = require('cors');

const connection = require('./db/connection.js');

const productRoute =
    require('./routes/product.route.js');

const userRoute =
    require('./routes/user.route.js');

const orderRoute =
    require('./routes/order.route.js');


const app = express();

app.use(cors());

app.use(express.json());

connection();


app.use('/products', productRoute);

app.use('/users', userRoute);

app.use('/orders', orderRoute);


app.listen(4000, () => {

    console.log('Server running on port 4000');

});