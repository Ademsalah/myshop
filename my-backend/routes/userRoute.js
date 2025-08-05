const userRoute = require("express").Router();

const {
  getAllUsers,
  getOneUser,
  deleteOneUser,
} = require("../controllers/userController.js");

const verifyRole = require("../middlewares/verifyRole.js");

userRoute.get("/user", verifyRole("admin"), getAllUsers);
userRoute.get("/user/:id", verifyRole("admin"), getOneUser);
userRoute.delete("/user/:id", verifyRole("admin"), deleteOneUser);

module.exports = userRoute;
