const db = require("../database/index.js");

module.exports = {
  getAllUsers: async (req, res) => {
    db.User.findAll()
      .then((data) => {
        console.log(data);
        res.send(data);
      })
      .catch((err) => console.error(err));
  },
  getOneUser: (req, res) => {
    db.User.findOne({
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
  deleteOneUser: (req, res) => {
    db.User.destroy({
      where: {
        id: req.params.id,
      },
    })
      .then(() => {
        res.send(": deleted successfully");
      })
      .catch((err) => console.error(err));
  },
};
