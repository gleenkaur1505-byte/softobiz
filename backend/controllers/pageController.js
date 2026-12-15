const Page = require("../models/Page");

// Get all pages
const getPages = async (req, res) => {
  try {
    //const pages = await Page.find().sort({ createdAt: -1 });
    const pages = await Page.find({ isPublished: true })
  .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: pages
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get single page by ID
const getPageById = async (req, res) => {
  try {
    //const page = await Page.findById(req.params.id);
    const page = await Page.findOne({
  _id: req.params.id,
  isPublished: true
});

    if (!page) {
      return res.status(404).json({
        success: false,
        message: "Page not found"
      });
    }

    res.status(200).json({
      success: true,
      data: page
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Create page
const createPage = async (req, res) => {
  try {
    const page = await Page.create(req.body);

    res.status(201).json({
      success: true,
      message: "Page created successfully",
      data: page
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Update page
const updatePage = async (req, res) => {
  try {
    const page = await Page.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!page) {
      return res.status(404).json({
        success: false,
        message: "Page not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Page updated successfully",
      data: page
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Delete page
const deletePage = async (req, res) => {
  try {
    const page = await Page.findByIdAndDelete(req.params.id);

    if (!page) {
      return res.status(404).json({
        success: false,
        message: "Page not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Page deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getPages,
  getPageById,
  createPage,
  updatePage,
  deletePage
};