const express = require('express');
const router = express.Router();
const storeController = require('../controllers/storeController');
const adminController = require('../controllers/adminController');

router.get('/', storeController.getHome);
router.get('/products', storeController.getProducts);
router.post('/order', storeController.placeOrder);

router.get('/dashboard', adminController.getDashboard);
router.post('/dashboard/add-product', adminController.addProduct);
router.post('/dashboard/delete-product/:id', adminController.deleteProduct);

router.get('/about', storeController.getAbout);
router.get('/contact', storeController.getContact);
router.post('/contact', storeController.postContact);

module.exports = router;
