const { products } = require("../controllers/productController");

exports.calculateTotal = (items) => {
  let total = 0;

  for (let item of items) {
    const product = products.find(p => p.id === item.productId);

    if (!product) throw new Error("Product not found");
    if (product.stock < item.qty) throw new Error("Out of stock");

    total += product.price * item.qty;
    product.stock -= item.qty;
  }

  return total;
};