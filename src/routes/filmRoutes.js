const express = require("express");
const router = express.Router();
const filmController = require("../controller/filmController");

router.get("/", filmController.getAll);
router.post("/", filmController.create);
router.put("/:id", filmController.update);
router.delete("/:id", filmController.remove);

module.exports = router;
