const express = require('express');

const userController =
    require('../controllers/user.controller.js');

const {
    registerValidation,
    loginValidation
} = require('../middlewares/user.validation.js');


const router = express.Router();


router.route('/')
    .get(userController.getAllUsers);


router.route('/register')
    .post(
        registerValidation,
        userController.register
    );


router.route('/login')
    .post(
        loginValidation,
        userController.login
    );


module.exports = router;