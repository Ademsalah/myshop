const { Sequelize, DataTypes } = require("sequelize");
const mysql2 = require("mysql2"); // add mysql2 import
require("dotenv").config();

const { DB_NAME, DB_USER, DB_PASSWORD, DB_HOST, DB_DIALECT, DB_PORT } =
  process.env;

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
  host: DB_HOST,
  port: DB_PORT || 3306,
  dialect: DB_DIALECT,
  dialectModule: mysql2,
  logging: false,
});

const db = {};
db.sequelize = sequelize;

// import your models here, example:

db.Product = require("../models/productModel")(sequelize, DataTypes);
db.User = require("../models/userModel")(sequelize, DataTypes);

db.admin = require("../models/adminModel")(sequelize, DataTypes);
db.Seller = require("../models/sellerModel")(sequelize, DataTypes);

db.Seller.hasMany(db.Product);
db.Product.belongsTo(db.Seller);
db.Panier = require("../models/panierModel")(sequelize, DataTypes);

db.User.belongsToMany(db.Product, { through: db.Panier });
db.Product.belongsToMany(db.User, { through: db.Panier });

// Setup relations as you did

sequelize
  .authenticate()
  .then(() => {
    console.log("DB connected successfully");
  })
  .catch((err) => {
    console.error("Unable to connect to the database:", err);
  });

// Uncomment to sync tables, careful on production!

//  sequelize
//   .sync({ alter: true })
//   .then(() => {
//     console.log("Database & tables synchronized!");
//   })
//   .catch((error) => {
//     console.error("Error synchronizing database & tables:", error);
// }); 

module.exports = db;
