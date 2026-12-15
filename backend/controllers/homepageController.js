const HomepageContent = require("../models/HomepageContent");
const { defaultHomepageData } = require("../config/seedData");

// Get full homepage configuration
const getHomepageContent = async (req, res) => {
  try {
    let homepage = await HomepageContent.findOne({ key: "main" });

    if (!homepage) {
      homepage = await HomepageContent.create(defaultHomepageData);
    }

    res.status(200).json({
      success: true,
      data: homepage
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update full homepage configuration or specific sections
const updateHomepageContent = async (req, res) => {
  try {
    let homepage = await HomepageContent.findOne({ key: "main" });

    if (!homepage) {
      homepage = await HomepageContent.create({
        ...defaultHomepageData,
        ...req.body,
        key: "main"
      });
    } else {
      const allowedSections = [
        "header",
        "hero",
        "trustedBy",
        "greenlight",
        "clientOutcomesSection",
        "testimonialsSection",
        "servicesSection",
        "industriesSection",
        "whySoftobiz",
        "faqSection",
        "contactCta",
        "footer"
      ];

      allowedSections.forEach((section) => {
        if (req.body[section] !== undefined) {
          homepage[section] = req.body[section];
        }
      });

      await homepage.save();
    }

    res.status(200).json({
      success: true,
      message: "Homepage content updated successfully",
      data: homepage
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getHomepageContent,
  updateHomepageContent
};
