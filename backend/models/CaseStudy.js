const mongoose = require("mongoose");

const caseStudySchema = new mongoose.Schema(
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
    clientName: {
      type: String,
      default: ""
    },
    industry: {
      type: String,
      default: ""
    },
    shortDescription: {
      type: String,
      required: true
    },
    challenge: {
      type: String,
      default: ""
    },
    solution: {
      type: String,
      default: ""
    },
    results: {
      type: String,
      default: ""
    },
    image: {
      type: String,
      default: ""
    },
    categoryTag: {
      type: String,
      default: ""
    },
    metricValue: {
      type: String,
      default: ""
    },
    metricLabel: {
      type: String,
      default: ""
    },
    link: {
      type: String,
      default: "/contact-us"
    },
    isFeatured: {
      type: Boolean,
      default: false
    },
    isPublished: {
      type: Boolean,
      default: true
    },
    displayOrder: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

const CaseStudy = mongoose.model("CaseStudy", caseStudySchema);

module.exports = CaseStudy;