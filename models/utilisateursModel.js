const db = require("../db");

function trouverParEmail(email) {
  return db.prepare("SELECT * FROM utilisateurs WHERE email = ?").get(email);
}

function creer({ nom, email, motDePasseHash }) {
  const result = db
    .prepare(
      `INSERT INTO utilisateurs (nom, email, mot_de_passe_hash) VALUES (?, ?, ?)`,
    )
    .run(nom, email, motDePasseHash);
  return db
    .prepare("SELECT id, nom, email FROM utilisateurs WHERE id = ?")
    .get(result.lastInsertRowid);
}

module.exports = { trouverParEmail, creer };
