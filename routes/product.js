const router = require("express").Router();
const c = require("../controllers/productController");
const auth = require("../middleware/auth");
const role = require("../middleware/role");

router.post("/", auth, role("admin"), c.addProduct);
router.get("/", c.getProducts);
router.put("/:id", auth, role("admin"), c.updateProduct);
router.delete("/:id", auth, role("admin"), c.deleteProduct);

module.exports = router;