import express from "express";

import path from "path";

import { router as adminRoutes } from "./routes/admin.js";
import shopRoutes from "./routes/shop.js";
import pageNotFound from "./routes/notFound.js";

import { fileURLToPath } from "url";

const app = express();
app.set("view engine", "pug");
app.set("views", "views");

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

app.use("/admin", adminRoutes);
app.use(shopRoutes);

// Not Found Page
app.use(pageNotFound, (req, res) => {
  res.status(404);
});

app.listen(8081);
