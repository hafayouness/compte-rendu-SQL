require("dotenv").config();

const config = {
  port: Number(process.env.PORT || 3000),
  dbFichier: process.env.DB_FICHIER || "ecole.db",
  appEnv: process.env.APP_ENV || "development",
  origineFrontend: process.env.ORIGINE_FRONTEND || "http://localhost:5173",
  cleApi: process.env.CLE_API || "",
  limiteCorps: process.env.LIMITE_CORPS || "100kb",
  limiteRequetes: Number(process.env.LIMITE_REQUETES || 100),
  fenetreMinutes: Number(process.env.FENETRE_MINUTES || 15),
  bcryptTours: Number(process.env.BCRYPT_TOURS || 10),
};

if (config.appEnv === "production" && !config.cleApi) {
  throw new Error(
    "Configuration invalide : CLE_API est obligatoire en production.",
  );
}

module.exports = config;
