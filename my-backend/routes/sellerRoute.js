const sellerRoute = require("express").Router();

const {
  getAllSellers,
  getOneSeller,
  deleteOneSeller,
} = require("../controllers/sellerController.js");
const verifyRole = require("../middlewares/verifyRole.js");
sellerRoute.get("/seller", verifyRole("admin"), getAllSellers);
sellerRoute.get("/seller/:id", verifyRole("admin"), getOneSeller);
sellerRoute.delete("/seller/:id", verifyRole("admin"), deleteOneSeller);

module.exports = sellerRoute;
