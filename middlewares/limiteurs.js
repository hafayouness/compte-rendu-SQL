const rateLimit = require("express-rate-limit");
const config = require("../config");

const enTest = config.appEnv === "test";

const limiteurGeneral = rateLimit({
  windowMs: config.fenetreMinutes * 60 * 1000,
  limit: enTest ? 10000 : config.limiteRequetes,
  standardHeaders: true,
  legacyHeaders: false,
  message: { erreur: "Trop de requêtes, réessayez plus tard" },
});

const limiteurConnexion = rateLimit({
  windowMs: 60 * 1000,
  limit: enTest ? 10000 : 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { erreur: "Trop de requêtes, réessayez plus tard" },
});

module.exports = { limiteurGeneral, limiteurConnexion };
