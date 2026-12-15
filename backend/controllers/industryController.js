
const Industry = require("../models/Industry");

// GET all industries
const getIndustries = async (req, res) => {
  try {
    const industries = await Industry.find().sort({ displayOrder: 1 });

    res.status(200).json({
      success: true,
      count: industries.length,
      data: industries
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// GET single industry
const getIndustryById = async (req, res) => {
  try {
    const industry = await Industry.findById(req.params.id);

    if (!industry) {
      return res.status(404).json({
        success: false,
        message: "Industry not found"
      });
    }

    res.status(200).json({
      success: true,
      data: industry
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// CREATE industry
const createIndustry = async (req, res) => {
  try {
    const industry = await Industry.create(req.body);

    res.status(201).json({
      success: true,
      message: "Industry created successfully",
      data: industry
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// UPDATE industry
const updateIndustry = async (req, res) => {
  try {
    const industry = await Industry.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!industry) {
      return res.status(404).json({
        success: false,
        message: "Industry not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Industry updated successfully",
      data: industry
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// DELETE industry
const deleteIndustry = async (req, res) => {
  try {
    const industry = await Industry.findByIdAndDelete(req.params.id);

    if (!industry) {
      return res.status(404).json({
        success: false,
        message: "Industry not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Industry deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getIndustries,
  getIndustryById,
  createIndustry,
  updateIndustry,
  deleteIndustry
};
