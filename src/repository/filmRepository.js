const db = require("../config/db");

const findAll = () => {
  return new Promise((resolve, reject) => {
    db.query("SELECT * FROM films", (err, results) => {
      if (err) reject(err);
      resolve(results);
    });
  });
};

const create = (data) => {
  return new Promise((resolve, reject) => {
    db.query("INSERT INTO films SET ?", data, (err, result) => {
      if (err) reject(err);
      resolve(result);
    });
  });
};

const update = (id, data) => {
  return new Promise((resolve, reject) => {
    db.query("UPDATE films SET ? WHERE id = ?", [data, id], (err) => {
      if (err) reject(err);
      resolve();
    });
  });
};

const remove = (id) => {
  return new Promise((resolve, reject) => {
    db.query("DELETE FROM films WHERE id = ?", [id], (err) => {
      if (err) reject(err);
      resolve();
    });
  });
};

module.exports = { findAll, create, update, remove };
