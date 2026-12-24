const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/products.json');

const readData = () => JSON.parse(fs.readFileSync(filePath, 'utf-8'));
const writeData = (data) => fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

module.exports = {
  getAll: () => readData(),
  getById: (id) => readData().find((p) => p.id === Number(id)),
  create: (product) => {
    const products = readData();
    const newProduct = {
      id: products.length ? Math.max(...products.map((p) => p.id)) + 1 : 1,
      name: product.name,
      category: product.category,
      price: Number(product.price),
      stock: Number(product.stock)
    };
    products.push(newProduct);
    writeData(products);
    return newProduct;
  },
  deleteById: (id) => {
    const products = readData();
    const filtered = products.filter((p) => p.id !== Number(id));
    if (products.length === filtered.length) return false;
    writeData(filtered);
    return true;
  }
};
