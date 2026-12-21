const bcrypt = require("bcrypt"); // ou 'bcryptjs'
const config = require("../config");
const Utilisateurs = require("../models/utilisateursModel");

async function inscrire(req, res, next) {
  try {
    const { nom, email, mot_de_passe } = req.body;

    if (
      typeof nom !== "string" ||
      nom.trim().length < 2 ||
      typeof email !== "string" ||
      typeof mot_de_passe !== "string" ||
      mot_de_passe.length < 8 ||
      mot_de_passe.length > 72 ||
      !/[A-Za-z]/.test(mot_de_passe) ||
      !/[0-9]/.test(mot_de_passe)
    ) {
      return res
        .status(400)
        .json({ erreur: "Données d'inscription invalides" });
    }

    const existant = Utilisateurs.trouverParEmail(email.toLowerCase());
    if (existant) {
      return res.status(409).json({ erreur: "Email déjà utilisé" });
    }

    const hash = await bcrypt.hash(mot_de_passe, config.bcryptTours);
    const utilisateur = Utilisateurs.creer({
      nom: nom.trim(),
      email: email.toLowerCase(),
      motDePasseHash: hash,
    });

    return res.status(201).json(utilisateur);
  } catch (err) {
    if (err.code === "SQLITE_CONSTRAINT_UNIQUE") {
      return res.status(409).json({ erreur: "Email déjà utilisé" });
    }
    next(err);
  }
}

async function connecter(req, res, next) {
  try {
    const { email, mot_de_passe } = req.body;

    if (typeof email !== "string" || typeof mot_de_passe !== "string") {
      return res.status(400).json({ erreur: "Données de connexion invalides" });
    }

    const utilisateur = Utilisateurs.trouverParEmail(email.toLowerCase());
    const motDePasseValide = utilisateur
      ? await bcrypt.compare(mot_de_passe, utilisateur.mot_de_passe_hash)
      : false;

    if (!motDePasseValide) {
      return res.status(401).json({ erreur: "Identifiants invalides" });
    }

    return res.status(200).json({
      message: "Connexion réussie",
      utilisateur: {
        id: utilisateur.id,
        nom: utilisateur.nom,
        email: utilisateur.email,
      },
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { inscrire, connecter };
