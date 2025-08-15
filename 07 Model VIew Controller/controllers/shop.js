import { Product } from "../models/product.js";

export const getProducts = (req, res, next) => {
  Product.fetchAll((products) => {
    res.render("shop.ejs", {
      prods: products,
      pageTitle: "Shop",
      path: "/",
      hasProducts: products.length > 0,
      activeShop: true,
      productCSS: true,
    });
  });
};
