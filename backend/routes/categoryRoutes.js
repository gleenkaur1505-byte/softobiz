const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const {
  createCategory,
  getCategories,
  getParentCategories,
  getSubcategoriesByParent,
  getSubSubcategoriesBySubcategory,
  getCategoryTree,
  getCategoryBySlug,
  updateCategory,
  deleteCategory
} = require("../controllers/categoryController");

// Public routes
router.get("/", getCategories);
router.get("/parents", getParentCategories);
router.get("/tree", getCategoryTree);
router.get("/parent/:parentId", getSubcategoriesByParent);
router.get("/subcategory/:subcategoryId", getSubSubcategoriesBySubcategory);
router.get("/slug/:slug", getCategoryBySlug);

// Admin CMS routes
router.post("/", authMiddleware, roleMiddleware("admin"), createCategory);
router.put("/:id", authMiddleware, roleMiddleware("admin"), updateCategory);
router.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteCategory);

module.exports = router;
