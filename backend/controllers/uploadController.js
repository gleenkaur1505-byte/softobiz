// Handle single image upload via Multer
const uploadImage = (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "No image file provided"
    });
  }

  const imageUrl = `/uploads/${req.file.filename}`;

  res.status(200).json({
    success: true,
    message: "Image uploaded successfully",
    url: imageUrl,
    filename: req.file.filename
  });
};

module.exports = {
  uploadImage
};
