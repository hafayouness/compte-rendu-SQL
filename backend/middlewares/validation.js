function validerEtudiant(req, res, next) {
  const erreurs = [];
  const corps = req.body || {};

  const nom = typeof corps.nom === "string" ? corps.nom.trim() : "";
  const email =
    typeof corps.email === "string" ? corps.email.trim().toLowerCase() : "";
  const filiere =
    corps.filiere === undefined
      ? undefined
      : typeof corps.filiere === "string"
        ? corps.filiere.trim()
        : null;

  if (nom.length < 2 || nom.length > 100) {
    erreurs.push("nom doit contenir entre 2 et 100 caractères");
  }

  const emailValide = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailValide || email.length > 150) {
    erreurs.push("email invalide");
  }

  if (filiere === null || (filiere && filiere.length > 50)) {
    erreurs.push("filiere doit être un texte de 50 caractères maximum");
  }

  if (erreurs.length) {
    return res
      .status(400)
      .json({ erreur: "Validation échouée", details: erreurs });
  }

  req.body = { nom, email };
  if (filiere !== undefined) req.body.filiere = filiere;

  next();
}

function validerCours(req, res, next) {
  const erreurs = [];
  const b = req.body || {};

  const titre = typeof b.titre === "string" ? b.titre.trim() : "";
  const enseignant =
    b.enseignant === undefined
      ? undefined
      : typeof b.enseignant === "string"
        ? b.enseignant.trim()
        : null;
  const volume = Number(b.volume_horaire);

  if (titre.length < 2 || titre.length > 100) {
    erreurs.push("titre doit contenir entre 2 et 100 caractères");
  }
  if (enseignant === null || (enseignant && enseignant.length > 100)) {
    erreurs.push("enseignant invalide");
  }
  if (!Number.isInteger(volume) || volume < 1 || volume > 200) {
    erreurs.push("volume_horaire doit être un entier entre 1 et 200");
  }

  if (erreurs.length) {
    return res
      .status(400)
      .json({ erreur: "Validation échouée", details: erreurs });
  }

  req.body = { titre, volume_horaire: volume };
  if (enseignant !== undefined) req.body.enseignant = enseignant;
  next();
}

function validerPagination(req, res, next) {
  if (req.query.page !== undefined) {
    const p = Number(req.query.page);
    if (!Number.isInteger(p) || p < 1) {
      return res.status(400).json({ erreur: "page invalide" });
    }
  }
  if (req.query.limite !== undefined) {
    const l = Number(req.query.limite);
    if (!Number.isInteger(l) || l < 1 || l > 50) {
      return res.status(400).json({ erreur: "limite invalide (1-50)" });
    }
  }
  next();
}

module.exports = { validerEtudiant, validerCours, validerPagination };
