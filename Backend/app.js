const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();
app.disable("x-powered-by");
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173", credentials: true }));
app.use(express.json({ limit: "100kb" }), cookieParser());
app.use(require("./src/routes"));

app.use((error, req, res, next) => {
  const status = error.status ?? (["ValidationError", "CastError"].includes(error.name) ? 400 : 500);
  if (status >= 500) console.error(error);
  res.status(status).json({ message: status >= 500 ? "Internal server error" : error.message });
});

module.exports = app;
