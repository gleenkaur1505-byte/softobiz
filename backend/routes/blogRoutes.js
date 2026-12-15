const express = require("express");
const router = express.Router();

const {
  getBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog
} = require("../controllers/blogController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Public routes
router.get("/", getBlogs);
router.get("/:id", getBlogById);

// Admin-only routes
router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  createBlog
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  updateBlog
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deleteBlog
);

module.exports = router;