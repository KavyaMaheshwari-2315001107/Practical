const { calculateTotal } = require("../utils/calculateTotal");

let orders = [];

exports.placeOrder = (req, res) => {
  try {
    const total = calculateTotal(req.body.products);

    const order = {
      id: orders.length + 1,
      userId: req.user.id,
      products: req.body.products,
      totalAmount: total,
      status: "placed",
      createdAt: new Date()
    };

    orders.push(order);
    res.json(order);

  } catch (e) {
    res.status(400).json({ msg: e.message });
  }
};

exports.getOrders = (req, res) => {
  const userOrders = orders.filter(o => o.userId === req.user.id);
  res.json(userOrders);
};