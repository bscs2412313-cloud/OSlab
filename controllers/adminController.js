const Product = require('../models/productModel');
const Order = require('../models/orderModel');

exports.getDashboard = (req, res) => {
  const products = Product.getAll();
  const orders = Order.getAll();
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  res.render('dashboard', { title: 'Dashboard', products, orders, totalRevenue });
};

exports.addProduct = (req, res) => {
  const { name, category, price, stock } = req.body;
  if (name && price) {
    Product.create({ name, category, price, stock });
  }
  res.redirect('/dashboard');
};

exports.deleteProduct = (req, res) => {
  Product.deleteById(req.params.id);
  res.redirect('/dashboard');
};
