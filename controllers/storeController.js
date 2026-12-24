const Product = require('../models/productModel');
const Order = require('../models/orderModel');

exports.getHome = (req, res) => {
  const products = Product.getAll().slice(0, 3);
  res.render('home', { title: 'Home', products });
};

exports.getProducts = (req, res) => {
  const search = (req.query.q || '').toLowerCase();
  const products = Product.getAll().filter((p) =>
    p.name.toLowerCase().includes(search) || p.category.toLowerCase().includes(search)
  );
  res.render('products', { title: 'Products', products, search: req.query.q || '' });
};

exports.getAbout = (req, res) => {
  res.render('about', { title: 'About Us' });
};

exports.getContact = (req, res) => {
  res.render('contact', { title: 'Contact Us', submitted: false });
};

exports.postContact = (req, res) => {
  res.render('contact', { title: 'Contact Us', submitted: true, sender: req.body.name });
};

exports.placeOrder = (req, res) => {
  const { customer, productId, qty } = req.body;
  const product = Product.getById(productId);
  if (!product) return res.status(404).send('Product not found');

  const quantity = Number(qty) || 1;
  Order.create({
    customer: customer || 'Walk-in Customer',
    items: `${product.name} x${quantity}`,
    total: product.price * quantity
  });

  res.redirect('/dashboard');
};
