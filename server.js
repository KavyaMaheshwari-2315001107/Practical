const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const productRoutes = require("./routes/product");
const orderRoutes = require("./routes/order");

const app = express();
app.use(express.json());
app.use(cors());

app.use(rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 20
}));

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);


app.get("/", (req, res) => {
  res.send("E-Commerce API Running ");
});

app.listen(5000, () => console.log("Server running"));