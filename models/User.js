const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  licence: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
    required: true,
  },
  owner: {
    type: String,
    required: true,
  },
  username: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
});

const User = mongoose.model("User", userSchema);

module.exports = User;
