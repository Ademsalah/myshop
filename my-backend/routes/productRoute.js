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

router.get("/products", getProducts);
router.get("/products/:id", getOneProduct);
router.get("/products/condition/:condition", getByCondition);
router.get("/products/category/:category", getByGategory);
router.post("/products", addProduct);

router.put("/products/:id", update);
router.delete("/products/:id", remove);

module.exports = router;
