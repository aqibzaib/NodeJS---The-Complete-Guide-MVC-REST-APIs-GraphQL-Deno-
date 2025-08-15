import { Router } from "express";
import path from "path";
import { fileURLToPath } from "url";
const router = Router();

import { submissions } from "./dataStore.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

router.get("/submit", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "views", "submit.html"));
});

router.post("/submit", (req, res) => {
  const { body } = req;

  submissions.push({ name: body.name, email: body.email });
  res.redirect("/data");
});
export default router;
