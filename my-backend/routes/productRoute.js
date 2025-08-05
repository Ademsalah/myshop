const router = require("express").Router();
const {
  getProducts,
  addProduct,
  getOneProduct,
  update,
  remove,
  getByGategory,
  getByCondition,
} = require("../controllers/productsController.js");

const verifyRole = require("../middlewares/verifyRole.js");

// Public routes (accessible by anyone)
router.get("/products", getProducts);
router.get("/products/:id", getOneProduct);
router.get("/products/condition/:condition", getByCondition);
router.get("/products/category/:category", getByGategory);

// Protected routes (seller only)
router.post("/products", verifyRole("seller"), addProduct);
router.put("/products/:id", verifyRole("seller"), update);
router.delete("/products/:id", verifyRole("seller"), remove);

module.exports = router;
