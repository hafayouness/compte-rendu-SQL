const express = require("express");
const app = express();
const helmet = require("helmet");
const cors = require("cors");
const config = require("./config");
const etudiantsRoutes = require("./routes/etudiants");
const coursRoutes = require("./routes/cours");
const notesRoutes = require("./routes/notes");

const utilisateursRoutes = require("./routes/utilisateurs");

const { limiteurGeneral } = require("./middlewares/limiteurs");
const { routeInconnue, gestionnaireErreurs } = require("./middlewares/erreurs");

app.use(express.json());
app.disable("x-powered-by");

app.use(helmet());
app.use(
  cors({
    origin: config.origineFrontend,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "x-api-key"],
  }),
);
app.use(express.json({ limit: config.limiteCorps }));
app.use(limiteurGeneral);

app.use((req, res, next) => {
  const debut = Date.now();
  res.on("finish", () => {
    const duree = Date.now() - debut;
    console.log(
      `${new Date().toISOString()} ${req.method} ${req.originalUrl} ${duree} ms`,
    );
  });
  next();
});

// --- Route d'accueil (AVANT le 404, sinon jamais atteinte) ---
app.get("/", (req, res) => {
  res.status(200).json({ message: "Bienvenue sur mon serveur Express !" });
});

app.use("/etudiants", etudiantsRoutes);
app.use("/cours", coursRoutes);
app.use("/notes", notesRoutes);
app.use("/utilisateurs", utilisateursRoutes);
app.use("/utilisateurs", utilisateursRoutes);
app.use((req, res) => {
  res.status(404).json({ erreur: "Route introuvable" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ erreur: "Erreur interne du serveur" });
});
app.use(routeInconnue);
app.use(gestionnaireErreurs);

module.exports = app;
