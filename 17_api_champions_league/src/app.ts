import express, { json } from "express";
import router from "./routes";
import cors from "cors";

function createApp() {
  const app = express();

  app.use(json());
  app.use("/api", router);

  const corsOptions = {
    origin: ["http://localhost:3333"],
    methods: ["GET", "POST", "PUT", "DELETE"],
  }

  app.use(cors()); // cors(corsOptions)

  return app;
}

export default createApp;

