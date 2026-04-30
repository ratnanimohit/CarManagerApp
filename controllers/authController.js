const User = require("../models/User");
const bcrypt = require("bcrypt");
const passport = require("passport");

// Render Register Page
module.exports.renderRegister = (req, res) => {
  res.render("auth/register");
};

// Handle Registration
module.exports.register = async (req, res) => {
  try {
    const { licence, age, owner, username, password } = req.body;

    // Check if username already exists
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      req.flash("error", "Username already exists!");
      return res.redirect("/register");
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new user
    const newUser = new User({
      licence,
      age,
      owner,
      username,
      password: hashedPassword,
    });

    await newUser.save();
    req.flash("success", "Registration successful! Please login.");
    res.redirect("/login");
  } catch (err) {
    console.error(err);
    req.flash("error", "Something went wrong during registration.");
    res.redirect("/register");
  }
};

// Render Login Page
module.exports.renderLogin = (req, res) => {
  res.render("auth/login");
};

// Handle Login
module.exports.login = passport.authenticate("local", {
  successRedirect: "/car",
  failureRedirect: "/login",
  failureFlash: true,
});

// Handle Logout
module.exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    req.flash("success", "Logged out successfully!");
    res.redirect("/login");
  });
};
