const db = require("../database/index.js");
module.exports = {
  getUserCart: (req, res) => {
    (async (userId) => {
      try {
        const user = await db.User.findAll({
          include: db.Product,
          where: { id: userId },
        });
        res.json(user);
      } catch (err) {
        res.json(err);
        console.error(err);
      }
    })(req.params.userId);
  },
  addToPanier: (req, res) => {
    db.Panier.create({ productId: req.body.productId, UserId: req.body.UserId })
      .then((result) => {
        res.status(200).send(result);
      })
      .catch((err) => console.error(err));
  },
  remove: (req, res) => {
    db.Panier.destroy({ where: { productId: req.params.producyodd } })
      .then(() => {
        res.sendStatus(200);
      })
      .catch((err) => {
        console.error(err);
      });
  },
};
