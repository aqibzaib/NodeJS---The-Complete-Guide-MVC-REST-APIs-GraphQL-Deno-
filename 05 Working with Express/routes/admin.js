import { Router } from "express";
import path from "path";
import { title } from "process";
import { fileURLToPath } from "url";
const router = Router();
const products = [];

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
router.get("/add-product", (req, res, next) => {
  res.sendFile(path.join(__dirname, "../", "views", "add-product.html"));
});

router.post("/add-product", (req, res, next) => {
  products.push({ title: req.body.title });
  console.log("req.body===>", req.body);
  console.log("products===>", products);
  res.redirect("/");
});

export { router, products };
