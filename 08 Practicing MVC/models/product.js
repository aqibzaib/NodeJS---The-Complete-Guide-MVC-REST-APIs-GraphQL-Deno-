const fs = require("fs");
const path = require("path");

const p = path.join(
  path.dirname(process.mainModule.filename),
  "data",
  "products.json"
);

const getProductsFromFile = (cb) => {
  fs.readFile(p, (err, fileContent) => {
    if (err) {
      cb([]);
    } else {
      cb(JSON.parse(fileContent));
    }
  });
};

module.exports = class Product {
  constructor(t, url, description, price) {
    this.title = t;
    this.imageUrl = url;
    this.description = description;
    this.price = price;
  }

  save() {
    this.id = Math.random().toString();
    getProductsFromFile((products) => {
      products.push(this);
      fs.writeFile(p, JSON.stringify(products), (err) => {
        if (err) {
          throw new err();
        }
        console.log(err);
      });
    });
  }

  static deleteProduct(title) {
    let filteredItems;
    fs.readFile(p, (err, fileContent) => {
      if (err) {
        throw new err();
      }
      const products = JSON.parse(fileContent);
      filteredItems = products.filter((item) => item.tile != title);
    });

    fs.writeFile(p, JSON.stringify(filteredItems), (err) => {
      console.log("error form product deleted product method:deleteProduct");
    });
  }

  static fetchAll(cb) {
    getProductsFromFile(cb);
  }

  static findById = (id, cb) => {
    fs.readFile(p, (err, fileContent) => {
      if (err) {
        cb([]);
        throw new err();
      }
      const data = JSON.parse(fileContent);
      const product = data.find((item) => item.id == id);
      cb(product);
    });
  };
};
