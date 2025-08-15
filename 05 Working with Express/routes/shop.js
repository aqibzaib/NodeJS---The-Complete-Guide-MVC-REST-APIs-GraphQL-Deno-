import { Router } from "express";
import path from "path";
import { fileURLToPath } from "url";
import { products } from "./admin";
import { title } from "process";

const router = Router();

// ✅ Create ES module-friendly __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

router.get("/", (req, res) => {
  // res.sendFile(path.join(__dirname, "../", "views", "shop.html"));
  res.render('shop.pug', {
    prod: products, 
    title: "Shop from title"
  });
});

export default router;
