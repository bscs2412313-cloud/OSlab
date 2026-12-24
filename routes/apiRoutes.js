const express = require('express');
const router = express.Router();
const Product = require('../models/productModel');
const Order = require('../models/orderModel');

router.get('/products', (req, res) => res.json(Product.getAll()));
router.get('/orders', (req, res) => res.json(Order.getAll()));
router.get('/health', (req, res) => res.json({ status: 'OK', timestamp: new Date() }));

module.exports = router;
