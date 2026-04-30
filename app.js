const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const session = require("express-session");
const passport = require("passport");
const flash = require("connect-flash");
const methodOverride = require("method-override");

// Import configurations
const connectDB = require("./config/db");
const initializePassport = require("./config/passport");

// Import routes
const authRoutes = require("./routes/authRoutes");
const carRoutes = require("./routes/carRoutes");

// Initialize Express app
const app = express();

// Connect to MongoDB
connectDB();

// Initialize Passport
initializePassport(passport);

// ===== Middleware Setup =====

// EJS as view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Body parser
app.use(express.urlencoded({ extended: true }));

// Static files
app.use(express.static(path.join(__dirname, "public")));

// Method override for PUT and DELETE
app.use(methodOverride("_method"));

// Session configuration
app.use(
  session({
    secret: "carMvcAppSecretKey",
    resave: false,
    saveUninitialized: false,
  })
);

// Passport middleware
app.use(passport.initialize());
app.use(passport.session());

// Flash messages
app.use(flash());

// Global variables for templates (available in all EJS views)
app.use((req, res, next) => {
  res.locals.currentUser = req.user || null;
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});

// ===== Routes =====

// Auth routes (login, register, logout)
app.use("/", authRoutes);

// Car routes
app.use("/car", carRoutes);

// Home route — redirect to /car
app.get("/", (req, res) => {
  res.redirect("/car");
});

// ===== Start Server =====
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
