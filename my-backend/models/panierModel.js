module.exports = (sequelize, Database) => {
  const Panier = sequelize.define("Panier", {});
  return Panier;
};
