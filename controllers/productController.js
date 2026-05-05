let products = [];

exports.addProduct = (req, res) => {
  const product = {
    id: products.length + 1,
    ...req.body
  };

  products.push(product);
  res.json(product);
};

exports.getProducts = (req, res) => {
  res.json(products);
};

exports.updateProduct = (req, res) => {
  const product = products.find(p => p.id == req.params.id);

  if (!product) return res.status(404).json({ msg: "Not found" });

  Object.assign(product, req.body);
  res.json(product);
};

exports.deleteProduct = (req, res) => {
  products = products.filter(p => p.id != req.params.id);
  res.json({ msg: "Deleted" });
};

// EXPORT for calculateTotal
exports.products = products;