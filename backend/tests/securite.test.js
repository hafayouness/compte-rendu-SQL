process.env.APP_ENV = "test";
process.env.DB_FICHIER = ":memory:";

const test = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const app = require("../app");
const config = require("../config");

test("GET / possède l’en-tête nosniff", async () => {
  const res = await request(app).get("/api/");
  assert.equal(res.headers["x-content-type-options"], "nosniff");
});

test("GET / ne révèle pas X-Powered-By", async () => {
  const res = await request(app).get("/api/");
  assert.equal(res.headers["x-powered-by"], undefined);
});

test("Route inconnue renvoie 404 JSON", async () => {
  const res = await request(app).get("/api/adresse-inconnue");
  assert.equal(res.status, 404);
  assert.equal(res.body.erreur, "Route introuvable");
});

test("Inscription invalide refusée (400)", async () => {
  const res = await request(app).post("/api/utilisateurs/inscription").send({});
  assert.equal(res.status, 400);
});

test("Suppression sans clé renvoie 401", async () => {
  const res = await request(app).delete("/api/etudiants/1");
  assert.equal(res.status, 401);
});
