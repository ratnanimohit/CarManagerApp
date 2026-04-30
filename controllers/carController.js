const Car = require("../models/Car");

// Show all cars
module.exports.index = async (req, res) => {
  try {
    const cars = await Car.find({});
    res.render("cars/index", { cars });
  } catch (err) {
    console.error(err);
    req.flash("error", "Could not fetch cars.");
    res.redirect("/");
  }
};

// Render new car form
module.exports.renderNew = (req, res) => {
  res.render("cars/new");
};

// Create a new car
module.exports.create = async (req, res) => {
  try {
    const { carName, price, seater } = req.body;
    const newCar = new Car({ carName, price, seater });
    await newCar.save();
    req.flash("success", "Car added successfully!");
    res.redirect("/car");
  } catch (err) {
    console.error(err);
    req.flash("error", "Could not create car.");
    res.redirect("/car");
  }
};

// Show a single car
module.exports.show = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) {
      req.flash("error", "Car not found!");
      return res.redirect("/car");
    }
    res.render("cars/show", { car });
  } catch (err) {
    console.error(err);
    req.flash("error", "Could not find car.");
    res.redirect("/car");
  }
};

// Render edit car form
module.exports.renderEdit = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) {
      req.flash("error", "Car not found!");
      return res.redirect("/car");
    }
    res.render("cars/edit", { car });
  } catch (err) {
    console.error(err);
    req.flash("error", "Could not find car.");
    res.redirect("/car");
  }
};

// Update a car (only price and seater — carName is NOT editable)
module.exports.update = async (req, res) => {
  try {
    const { price, seater } = req.body;
    await Car.findByIdAndUpdate(req.params.id, { price, seater });
    req.flash("success", "Car updated successfully!");
    res.redirect("/car");
  } catch (err) {
    console.error(err);
    req.flash("error", "Could not update car.");
    res.redirect("/car");
  }
};

// Delete a car
module.exports.destroy = async (req, res) => {
  try {
    await Car.findByIdAndDelete(req.params.id);
    req.flash("success", "Car deleted successfully!");
    res.redirect("/car");
  } catch (err) {
    console.error(err);
    req.flash("error", "Could not delete car.");
    res.redirect("/car");
  }
};
