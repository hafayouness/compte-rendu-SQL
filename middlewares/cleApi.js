const config = require("../config");

function verifierCleApi(req, res, next) {
  const cleRecue = req.get("x-api-key");
  if (!cleRecue) {
    return res.status(401).json({ erreur: "Clé API manquante" });
  }
  if (!config.cleApi || cleRecue !== config.cleApi) {
    return res.status(403).json({ erreur: "Clé API invalide" });
  }
  next();
}

module.exports = verifierCleApi;
