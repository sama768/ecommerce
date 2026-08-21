const mongoose = require('mongoose');

const connection = () => {
    mongoose
        .connect('mongodb://localhost:27017/ecommerceApp')
        .then(() => {
            console.log('DB connected');
        })
        .catch((error) => {
            console.log('DB connection error:', error);
        });
};

module.exports = connection;