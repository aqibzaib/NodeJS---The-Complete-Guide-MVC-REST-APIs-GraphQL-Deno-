// models/product.js
import fs from "fs";
import { fileURLToPath } from "url";
import path from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rootDir = path.resolve(__dirname, "..");
const dataPath = path.join(rootDir, "data", "products.json");

export class Product {
  constructor(title) {
    this.title = title;
  }

  save() {
    let products = [];

    fs.readFile(dataPath, (err, data) => {
      if (!err) {
        products = JSON.parse(data);
      }
      products.push(this);
      fs.writeFile(dataPath, JSON.stringify(products), (err, data) => {
        console.log("error--->", err);
      });
    });
  }

  static fetchAll(cb) {
    fs.readFile(dataPath, (err, data) => {
      if (err) {
        return cb([]);
      }
      cb(JSON.parse(data));
    });
  }
}
