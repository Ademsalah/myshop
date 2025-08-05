const panierRoute = require("express").Router();

const {
  getUserCart,
  addToPanier,
  remove,
} = require("../controllers/panierController.js");

panierRoute.get("/panier/:userId", getUserCart);
panierRoute.post("/panier", addToPanier);
panierRoute.delete("/panier/:productId", remove);

module.exports = panierRoute;
