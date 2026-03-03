// import connectToDatabase from "./utils/database.js";
// import * as database from "./utils/database.js";
import * as api from "./utils/api.js";
import { disconnectDatabase, databaseType } from "./utils/database.js"
import { getDataFromApi } from "./utils/api.js"

// database.connectToDatabase("my-database");
// database.disconnectDatabase();

getDataFromApi();
api.getDataFromApi();
disconnectDatabase();