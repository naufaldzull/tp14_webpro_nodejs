const filmRepo = require("../repository/filmRepository");

const getAllFilms = async () => {
  return await filmRepo.findAll();
};

const createFilm = async (data) => {
  if (!data.nama) throw new Error("Nama film wajib");
  return await filmRepo.create(data);
};

const updateFilm = async (id, data) => {
  return await filmRepo.update(id, data);
};

const deleteFilm = async (id) => {
  return await filmRepo.remove(id);
};

module.exports = { getAllFilms, createFilm, updateFilm, deleteFilm };
