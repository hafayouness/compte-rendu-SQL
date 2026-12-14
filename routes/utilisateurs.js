const express = require("express");
const router = express.Router();
const controller = require("../controllers/utilisateursController");
const { limiteurConnexion } = require("../middlewares/limiteurs");

router.post("/inscription", controller.inscrire);
router.post("/connexion", limiteurConnexion, controller.connecter);

module.exports = router;
