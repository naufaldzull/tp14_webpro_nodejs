const filmService = require("../service/filmService");

const getAll = async (req, res) => {
  try {
    const films = await filmService.getAllFilms();
    res.status(200).json(films);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const create = async (req, res) => {
  try {
    await filmService.createFilm(req.body);
    res.status(201).json({ message: "Film ditambahkan" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const update = async (req, res) => {
  try {
    await filmService.updateFilm(req.params.id, req.body);
    res.json({ message: "Film diupdate" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const remove = async (req, res) => {
  try {
    await filmService.deleteFilm(req.params.id);
    res.json({ message: "Film dihapus" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAll, create, update, remove };
