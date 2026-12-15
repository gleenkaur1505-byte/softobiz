
const mongoose = require("mongoose");

const industrySchema = new mongoose.Schema(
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

    shortDescription: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true
    },

    image: {
      type: String,
      default: ""
    },

    icon: {
      type: String,
      default: ""
    },

    numberLabel: {
      type: String,
      default: "01"
    },

    link: {
      type: String,
      default: "/contact-us"
    },

    isActive: {
      type: Boolean,
      default: true
    },

    displayOrder: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

const Industry = mongoose.model("Industry", industrySchema);

module.exports = Industry;
