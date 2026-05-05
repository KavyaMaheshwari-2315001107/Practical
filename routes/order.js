const router = require("express").Router();
const c = require("../controllers/orderController");
const auth = require("../middleware/auth");

router.post("/", auth, c.placeOrder);
router.get("/", auth, c.getOrders);

module.exports = router;