const mongoose = require("mongoose");

const mlaSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  constituency: {
    type: String,
    required: true
  },
  party: {
    type: String,
    required: true
  },
  imageUrl: {
    type: String,
    required: true
  }
});

const Mla = mongoose.model("Mla", mlaSchema);

module.exports = Mla;
