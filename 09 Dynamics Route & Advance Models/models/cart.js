const fs = require("fs");
const path = require("path");

const p = path.join(
  path.dirname(process.mainModule.filename),
  "data",
  "cart.json"
);

module.exports = class Cart {
  static addProduct(id, productPrice) {
    // Fetch the previous cart
    fs.readFile(p, (err, fileContent) => {
      let cart = { products: [], totalPrice: 0 };
      if (!err) {
        cart = JSON.parse(fileContent);
      }

      //find existing product

      let productIndex = cart.products.findIndex((prod) => prod.id == id);

      let existingItem = cart.products[productIndex];

      let updatedProduct = { id: id, qty: 1 };

      if (existingItem) {
        const totalQuantity = cart.products[productIndex].qty + 1;

        cart.products[productIndex] = {
          ...cart.products[productIndex],
          qty: totalQuantity,
        };

        cart.totalPrice = cart.totalPrice + +productPrice;
      } else {
        cart.products = [...cart.products, updatedProduct];
        cart.totalPrice = cart.totalPrice + +productPrice;
      }

      fs.writeFile(p, JSON.stringify(cart), (err) => {
        console.log("error--->", err);
      });
    });
  }

  static deleteProduct(id, productPrice) {
    fs.readFile(p, (err, fileContent) => {
      if (err) {
        return;
      }
      const updatedCart = { ...JSON.parse(fileContent) };
      const product = updatedCart.products.find((prod) => prod.id === id);
      const productQty = product.qty;
      updatedCart.products = updatedCart.products.filter(
        (prod) => prod.id !== id
      );
      updatedCart.totalPrice =
        updatedCart.totalPrice - productPrice * productQty;

      fs.writeFile(p, JSON.stringify(updatedCart), (err) => {
        console.log(err);
      });
    });
  }
};
