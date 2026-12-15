const express = require("express");
const router = express.Router();

const {
  getClientLogos,
  createClientLogo,
  updateClientLogo,
  deleteClientLogo
} = require("../controllers/clientLogoController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Public route
router.get("/", getClientLogos);

// Admin-only routes
router.post("/", authMiddleware, roleMiddleware("admin"), createClientLogo);
router.put("/:id", authMiddleware, roleMiddleware("admin"), updateClientLogo);
router.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteClientLogo);

module.exports = router;
