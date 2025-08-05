const db = require("../database/index.js");
module.exports = {
  getAllSellers: (req, res) => {
    db.Seller.findAll()
      .then((data) => {
        console.log(data);
        res.send(data);
      })
      .catch((err) => res.send(err));
  },
  getOneSeller: (req, res) => {
    db.Seller.findOne({
      where: {
        id: req.params.id,
      },
    })
      .then((data) => {
        res.send(data);
      })
      .catch((err) => {
        console.error(err);
      });
  },
  deleteOneSeller: (req, res) => {
    db.Seller.destroy({
      where: {
        id: req.params.id,
      },
    })
      .then(() => {
        res.send(":deleted sucessfully");
      })
      .catch((err) => {
        console.error(err);
      });
  },
};
