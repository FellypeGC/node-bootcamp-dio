const product = require("./services/products.js");
const config = require("./services/config.js");
const database = require("./services/database.js");

async function main() {
//   product.getFullName("408", "mousepad");
//   product.getProductLabel("mousepad");
  console.log(config.client);
  product.productType.tax
  database.connectToDatabase
}

main();