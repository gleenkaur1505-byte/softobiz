const mongoose = require("mongoose");

const clientLogoSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    logoUrl: {
      type: String,
      default: ""
    },
    websiteUrl: {
      type: String,
      default: "#"
    },
    displayOrder: {
      type: Number,
      default: 0
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

const ClientLogo = mongoose.model("ClientLogo", clientLogoSchema);

module.exports = ClientLogo;
