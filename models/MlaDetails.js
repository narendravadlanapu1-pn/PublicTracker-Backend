const mongoose = require("mongoose");

const mlaDetailsSchema = new mongoose.Schema({
  // Reference to the basic MLA
  mlaId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Mla",
    required: true
  },

  // Detailed description about the MLA
  description: {
    type: String,
    required: true
  },

  // Budget received from central government
  centralBudget: {
    type: Number,
    required: true
  },

  // Budget received from state government
  stateBudget: {
    type: Number,
    required: true
  },

  // Total projects assigned to MLA
  totalProjects: {
    type: Number,
    required: true
  },

  // Projects completed
  completedProjects: {
    type: Number,
    required: true
  },

  // Projects still ongoing / incomplete
  ongoingProjects: {
    type: Number,
    required: true
  },

 
  progressPercentage: {
    type: Number,
    required: true
  },


  lastUpdated: {
    type: Date,
    default: Date.now
  }
});

const MlaDetails = mongoose.model("MlaDetails", mlaDetailsSchema);

module.exports = MlaDetails;
