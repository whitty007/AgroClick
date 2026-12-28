import express from "express";
import agroClickApp from "./js/server.js";

const app = express();
app.use(agroClickApp);

export default app;
