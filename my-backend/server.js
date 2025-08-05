const express = require("express");
const cors = require("cors");
require("dotenv").config();
const db = require("./database/index");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
const productRoute = require("./routes/productRoute.js");
const authRoute = require("./routes/authRoute.js");
const sellerRoute = require("./routes/sellerRoute.js");
const userRoute = require("./routes/userRoute.js");
const panierRoute = require("./routes/panierRoute.js");

app.use("/api/products", productRoute); // for product routes
app.use("/api/auth", authRoute); // for auth (login/register)
app.use("/api/seller", sellerRoute); // for seller features
app.use("/api/user", userRoute);
app.use("/api/cart", panierRoute);
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
