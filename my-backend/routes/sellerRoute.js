const sellerRoute = require("express").Router()

const {getAllSellers} = require("../controllers/sellerController.js")

sellerRoute.get("/seller",getAllSellers)

module.exports = sellerRoute