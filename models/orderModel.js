const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/orders.json');

const readData = () => JSON.parse(fs.readFileSync(filePath, 'utf-8'));
const writeData = (data) => fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

module.exports = {
  getAll: () => readData(),
  create: (order) => {
    const orders = readData();
    const newOrder = {
      id: orders.length ? Math.max(...orders.map((o) => o.id)) + 1 : 101,
      customer: order.customer,
      items: order.items,
      total: Number(order.total),
      status: 'Pending'
    };
    orders.push(newOrder);
    writeData(orders);
    return newOrder;
  }
};
