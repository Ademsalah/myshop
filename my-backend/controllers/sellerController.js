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
};
