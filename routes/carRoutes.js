const express = require("express");
const router = express.Router();
const carController = require("../controllers/carController");
const isLoggedIn = require("../middleware/authMiddleware");

// All car routes are protected by isLoggedIn middleware

// Show all cars
router.get("/", isLoggedIn, carController.index);

// Render new car form
router.get("/new", isLoggedIn, carController.renderNew);

// Create a new car
router.post("/", isLoggedIn, carController.create);

// Show a single car
router.get("/:id", isLoggedIn, carController.show);

// Render edit car form
router.get("/:id/edit", isLoggedIn, carController.renderEdit);

// Update a car
router.put("/:id", isLoggedIn, carController.update);

// Delete a car
router.delete("/:id", isLoggedIn, carController.destroy);

module.exports = router;
