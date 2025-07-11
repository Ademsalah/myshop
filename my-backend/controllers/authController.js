const db = require("../database/index.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
/*const {editUser} = require*/
const { JWT_SECRET } = require("../config.js");

async function login(req, res) {
  const { username, email, password } = req.body;
  try {
    const user = await db.User.findOne({ where: { username, email } });
    const seller = await db.Seller.findOne({ where: { username, email } });
    const admin = await db.admin.findOne({ where: { username, email } });

    if (user) {
      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ message: "invalid password" });
      }
      const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, {
        expiresIn: "1h",
      });
      return res.status(200).json({ token, user });
    } else if (seller) {
      const isValidPassword = await bcrypt.compare(password, seller.password);
      if (!isValidPassword) {
        return res.status(401).json({ message: "invalid password" });
      }
      const tokenSeller = jwt.sign(
        { sellerId: seller.id, role: seller.role },
        JWT_SECRET,
        { expiresIn: "1h" }
      );
      return res.status(200).json({ tokenSeller, seller });
    } else if (admin) {
      const isValidPassword = await bcrypt.compare(password, admin.password);
      if (!isValidPassword) {
        return res.status(401).json({ message: "invalid password" });
      }
      const tokenadmin = jwt.sign(
        { adminId: admin.id, role: admin.role },
        JWT_SECRET,
        {
          expiresIn: "1h",
        }
      );
      return res.status(200).json({ tokenadmin, admin });
    } else {
      return res.status(404).json({ message: "not found" });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "error" });
  }
}
async function register(req, res) {
  const { username, email, password, role } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    if (role === "user") {
      await db.User.create({
        username,
        email,
        password: hashedPassword,
        role: "user",
      });
    } else if (role === "admin") {
      await db.admin.create({
        username,
        email,
        password: hashedPassword,
        role: "admin",
      });
    } else {
      await db.Seller.create({
        username,
        email,
        password: hashedPassword,
        role: "seller",
      });
    }

    return res.status(201).json({ message: "Created successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Error occurred" });
  }
}
async function updateUser(req, res) {
  const { id } = req.params;
  const { username, email, password } = req.body;
  if (!username && !email && !password) {
    return res.status(400).json({ message: "no data to update" });
  }
  try {
    const updateField = {};
    if (username) {
      const { id } = req.params;
      const { username, email, password } = req.body;
      if (!username && !email && !password) {
        return res.status(400).json({ message: "NO DATA TO UPDATE" });
      }
      try {
        const updateFields = {};
        if (username) {
          updateFields.username = username;
        }
        if (email) {
          updateFields.email = email;
        }
        if (password) {
          const salt = await bcrypt.genSalt(10);
          const hashedPassword = await bcrypt.hash(password, salt);
          updateFields.password = hashedPassword;
        }
        const result = await db.User.update(updateFields, { where: { id } });
        if (result[0] === 0) {
          return res
            .status(404)
            .json({ message: "User not found or no change detected" });
        }
        return res
          .status(200)
          .json({ message: "Profile updated successfylly" });
      } catch (error) {
        console.error("error updating profile :", error.message);
        return res.status(500).json({ error: "server error" });
      }
    }
  } catch (err) {
    console.error(err);
  }
}
module.exports = { login, register, updateUser };
