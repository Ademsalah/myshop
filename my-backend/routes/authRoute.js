const router = require("express").Router();
const {
  login,
  register,
  updateUser,
} = require("../controllers/authController.js");
router.post("/login", login);
router.post("/register", register);
router.put("/update", updateUser);
module.exports = router;
