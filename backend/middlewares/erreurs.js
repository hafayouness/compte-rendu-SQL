function routeInconnue(req, res) {
  res.status(404).json({ erreur: "Route introuvable" });
}

function gestionnaireErreurs(err, req, res, next) {
  console.error({
    date: new Date().toISOString(),
    methode: req.method,
    adresse: req.originalUrl,
    message: err.message,
  });

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ erreur: "JSON invalide" });
  }
  if (err.type === "entity.too.large") {
    return res.status(413).json({ erreur: "Corps de requête trop volumineux" });
  }
  return res.status(500).json({ erreur: "Une erreur interne est survenue" });
}

module.exports = { routeInconnue, gestionnaireErreurs };
