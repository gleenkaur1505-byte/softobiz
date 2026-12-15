const ClientLogo = require("../models/ClientLogo");

// Get all client logos
const getClientLogos = async (req, res) => {
  try {
    const logos = await ClientLogo.find().sort({ displayOrder: 1, createdAt: 1 });
    res.status(200).json({
      success: true,
      count: logos.length,
      data: logos
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Create client logo
const createClientLogo = async (req, res) => {
  try {
    const logo = await ClientLogo.create(req.body);
    res.status(201).json({
      success: true,
      message: "Client logo added successfully",
      data: logo
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Update client logo
const updateClientLogo = async (req, res) => {
  try {
    const logo = await ClientLogo.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!logo) {
      return res.status(404).json({
        success: false,
        message: "Client logo not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Client logo updated successfully",
      data: logo
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Delete client logo
const deleteClientLogo = async (req, res) => {
  try {
    const logo = await ClientLogo.findByIdAndDelete(req.params.id);

    if (!logo) {
      return res.status(404).json({
        success: false,
        message: "Client logo not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Client logo deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getClientLogos,
  createClientLogo,
  updateClientLogo,
  deleteClientLogo
};
