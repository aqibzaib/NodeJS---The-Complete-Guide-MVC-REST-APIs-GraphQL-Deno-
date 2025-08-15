import { Router } from "express";
import { fileURLToPath } from "url";
import path from "path";
const router = Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

router.use((req, res, next) => {
  res.sendFile(path.join(__dirname, "../", "views", "not-found.html"));
});
export default router;
