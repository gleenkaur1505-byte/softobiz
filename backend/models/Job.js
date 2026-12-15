const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    department: {
      type: String,
      default: ""
    },
    location: {
      type: String,
      default: ""
    },
    jobType: {
      type: String,
      enum: ["Full-time", "Part-time", "Internship", "Contract"],
      default: "Full-time"
    },
    experience: {
      type: String,
      default: "Fresher"
    },
    salary: {
      type: String,
      default: ""
    },
    description: {
      type: String,
      required: true
    },
    requirements: {
      type: [String],
      default: []
    },
    isActive: {
      type: Boolean,
      default: true
    },
    applicationDeadline: {
      type: Date,
      default: null
    }
  },
  { timestamps: true }
);

const Job = mongoose.model("Job", jobSchema);

module.exports = Job;