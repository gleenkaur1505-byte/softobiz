const Category = require("../models/Category");

const toSlug = (text = "") =>
  text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

// Create category (parent, subcategory, or sub-subcategory)
const createCategory = async (req, res) => {
  try {
    const {
      name,
      slug,
      description,
      parentId,
      level,
      image,
      icon,
      pageTitle,
      pageContent,
      bannerImage,
      seoTitle,
      seoDescription,
      order,
      isActive
    } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ success: false, message: "Category name is required" });
    }

    const finalSlug = toSlug(slug || name);
    const existing = await Category.findOne({ slug: finalSlug });
    if (existing) {
      return res.status(400).json({ success: false, message: "A category with this slug already exists" });
    }

    const category = await Category.create({
      name: name.trim(),
      slug: finalSlug,
      description: description || "",
      parentId: parentId || null,
      level: level || (parentId ? "subcategory" : "parent"),
      image: image || "",
      icon: icon || "",
      pageTitle: pageTitle || name.trim(),
      pageContent: pageContent || "",
      bannerImage: bannerImage || "",
      seoTitle: seoTitle || "",
      seoDescription: seoDescription || "",
      order: Number(order) || 0,
      isActive: isActive !== undefined ? Boolean(isActive) : true
    });

    res.status(201).json({ success: true, data: category });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Fetch all categories (flat)
const getCategories = async (req, res) => {
  try {
    const filter = req.query.activeOnly === "true" ? { isActive: true } : {};
    const categories = await Category.find(filter).sort({ order: 1, createdAt: 1 });
    res.json({ success: true, data: categories });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Fetch parent categories only
const getParentCategories = async (req, res) => {
  try {
    const filter = { level: "parent" };
    if (req.query.activeOnly === "true") filter.isActive = true;
    const parents = await Category.find(filter).sort({ order: 1, createdAt: 1 });
    res.json({ success: true, data: parents });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Fetch subcategories by parent ID
const getSubcategoriesByParent = async (req, res) => {
  try {
    const filter = { parentId: req.params.parentId };
    if (req.query.activeOnly === "true") filter.isActive = true;
    const subcategories = await Category.find(filter).sort({ order: 1, createdAt: 1 });
    res.json({ success: true, data: subcategories });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Fetch sub-subcategories by subcategory ID
const getSubSubcategoriesBySubcategory = async (req, res) => {
  try {
    const filter = { parentId: req.params.subcategoryId };
    if (req.query.activeOnly === "true") filter.isActive = true;
    const subSubcategories = await Category.find(filter).sort({ order: 1, createdAt: 1 });
    res.json({ success: true, data: subSubcategories });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Fetch complete 3-level category tree
const getCategoryTree = async (req, res) => {
  try {
    const filter = req.query.activeOnly === "true" ? { isActive: true } : {};
    const all = await Category.find(filter).sort({ order: 1, createdAt: 1 }).lean();

    const map = new Map();
    all.forEach((cat) => {
      map.set(cat._id.toString(), { ...cat, children: [] });
    });

    const tree = [];
    map.forEach((cat) => {
      if (cat.parentId && map.has(cat.parentId.toString())) {
        map.get(cat.parentId.toString()).children.push(cat);
      } else if (cat.level === "parent" || !cat.parentId) {
        tree.push(cat);
      }
    });

    res.json({ success: true, data: tree });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Fetch individual category details by slug (with parent and children)
const getCategoryBySlug = async (req, res) => {
  try {
    const category = await Category.findOne({ slug: req.params.slug }).lean();
    if (!category) {
      return res.status(404).json({ success: false, message: "Category not found" });
    }

    const [parent, children] = await Promise.all([
      category.parentId ? Category.findById(category.parentId).lean() : null,
      Category.find({ parentId: category._id, isActive: true }).sort({ order: 1, createdAt: 1 }).lean()
    ]);

    res.json({ success: true, data: { ...category, parent, children } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update category
const updateCategory = async (req, res) => {
  try {
    const updates = { ...req.body };
    if (updates.slug) updates.slug = toSlug(updates.slug);
    if (updates.parentId === "") updates.parentId = null;

    const category = await Category.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true
    });

    if (!category) {
      return res.status(404).json({ success: false, message: "Category not found" });
    }

    res.json({ success: true, data: category });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete category and its descendants recursively
const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ success: false, message: "Category not found" });
    }

    const collectDescendants = async (parentId) => {
      const children = await Category.find({ parentId }).select("_id");
      let ids = children.map((c) => c._id);
      for (const childId of ids) {
        const subIds = await collectDescendants(childId);
        ids = ids.concat(subIds);
      }
      return ids;
    };

    const descendantIds = await collectDescendants(category._id);
    await Category.deleteMany({ _id: { $in: [category._id, ...descendantIds] } });

    res.json({
      success: true,
      message: `Category and ${descendantIds.length} child categories deleted`
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createCategory,
  getCategories,
  getParentCategories,
  getSubcategoriesByParent,
  getSubSubcategoriesBySubcategory,
  getCategoryTree,
  getCategoryBySlug,
  updateCategory,
  deleteCategory
};
