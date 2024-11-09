// app.js
const express = require("express");
const bodyParser = require("body-parser");
const app = express();
require("dotenv").config();
const connectDB = require("./configs/database");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const corsOptions = {
  origin: "http://localhost:5173",
  credentials: true,
  methods: "GET,POST,PUT,DELETE,OPTIONS,HEAD,PATCH",
  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "Access-Control-Allow-Credentials",
    "Access-Control-Allow-Origin",
  ],
};

app.use(cors(corsOptions));

// Connect to the database
connectDB();

// Middleware
app.use(bodyParser.json());
app.use(cookieParser());

//Auth Routes
const AuthRoutes = require("./routes/AuthRoutes");
app.use("/Auth", AuthRoutes);
//Job Routes
const JobsRoutes = require("./routes/JobsRoutes");
app.use("/Jobs", JobsRoutes);
//Candidate Routes
const candidateRoutes = require("./routes/CandidateRoutes");
app.use("/Candidates", candidateRoutes);
//User Routes
const userRoutes = require("./routes/UserRoutes");
app.use("/Users", userRoutes);

module.exports = app;
