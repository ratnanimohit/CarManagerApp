// Middleware to check if user is logged in
const isLoggedIn = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  req.flash("error", "You must be logged in first!");
  res.redirect("/login");
};

module.exports = isLoggedIn;
