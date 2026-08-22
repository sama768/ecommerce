const User = require('../models/user.model.js');

const { validationResult } = require('express-validator');

const bcrypt = require('bcryptjs');

const jwt = require('jsonwebtoken');


const getAllUsers = async (req, res) => {
    try {
        const users = await User.find(
            {},
            {
                password: false,
                __v: false
            }
        );

        res.json(users);

    } catch (error) {
        console.log(error);

        res.status(500).json({
            error: 'Server error'
        });
    }
};


const register = async (req, res) => {
    try {

        // Get validation errors from express-validator
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                errors: errors.array()
            });
        }


        const {
            firstName,
            lastName,
            email,
            password
        } = req.body;


        // Check if this email is already registered
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                error: 'Email already exists'
            });
        }


        // Hash password before saving it
        const hashedPassword = await bcrypt.hash(
            password,
            10
        );


        // Create user
        const newUser = new User({
            firstName,
            lastName,
            email,
            password: hashedPassword
        });


        // Save to MongoDB
        await newUser.save();


        res.status(201).json({
            message: 'User registered successfully'
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            error: 'Server error'
        });
    }
};


const login = async (req, res) => {
    try {

        // Validation
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                errors: errors.array()
            });
        }


        const {
            email,
            password
        } = req.body;


        // Find user
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                error: 'Invalid email or password'
            });
        }


        // Compare entered password with hashed password
        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );


        if (!passwordMatch) {
            return res.status(401).json({
                error: 'Invalid email or password'
            });
        }


        // Create login token
        const token = jwt.sign(
            {
                userId: user._id,
                email: user.email,
                role: user.role
            },

            process.env.JWT_SECRET || 'ecommerce_training_secret',

            {
                expiresIn: '1d'
            }
        );


        // Return token + basic user information
        res.json({
            message: 'Login successful',

            token,

            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            error: 'Server error'
        });
    }
};


module.exports = {
    getAllUsers,
    register,
    login
};