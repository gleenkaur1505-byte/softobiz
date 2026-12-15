const mongoose = require("mongoose");

const pageSchema = new mongoose.Schema(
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

    heading: {
      type: String,
      default: ""
    },

    subheading: {
      type: String,
      default: ""
    },

    content: {
      type: String,
      default: ""
    },

    metaTitle: {
      type: String,
      default: ""
    },

    metaDescription: {
      type: String,
      default: ""
    },

    isPublished: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

const Page = mongoose.model("Page", pageSchema);

module.exports = Page;