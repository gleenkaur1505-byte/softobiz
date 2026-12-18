import { useEffect, useState } from "react";
import { ChevronRight, Edit2, FolderPlus, Plus, Trash2, Upload } from "lucide-react";
import {
  createItem,
  deleteItem,
  fetchCategoryTree,
  updateItem,
  uploadImageFile
} from "../services/cmsService";

const EMPTY_FORM = {
  name: "",
  slug: "",
  description: "",
  parentId: "",
  level: "parent",
  image: "",
  icon: "",
  pageTitle: "",
  pageContent: "",
  bannerImage: "",
  seoTitle: "",
  seoDescription: "",
  order: 0,
  isActive: true
};

const CategoryCmsSection = ({ onNotify }) => {
  const [tree, setTree] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadTree = async () => {
    try {
      setLoading(true);
      const data = await fetchCategoryTree(false);
      setTree(data);
    } catch (err) {
      onNotify?.(err.response?.data?.message || "Failed to load categories", true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTree();
  }, []);

  const resetForm = (level = "parent", parentId = "") => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, level, parentId });
  };

  const handleEdit = (cat) => {
    setEditingId(cat._id);
    setForm({
      name: cat.name || "",
      slug: cat.slug || "",
      description: cat.description || "",
      parentId: cat.parentId || "",
      level: cat.level || "parent",
      image: cat.image || "",
      icon: cat.icon || "",
      pageTitle: cat.pageTitle || "",
      pageContent: cat.pageContent || "",
      bannerImage: cat.bannerImage || "",
      seoTitle: cat.seoTitle || "",
      seoDescription: cat.seoDescription || "",
      order: cat.order ?? 0,
      isActive: cat.isActive !== false
    });
  };

  const handleImageUpload = async (e, field) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const res = await uploadImageFile(file);
      const url = res.data?.url || res.url || "";
      setForm((prev) => ({ ...prev, [field]: url }));
      onNotify?.(`${field} uploaded`);
    } catch {
      onNotify?.("Image upload failed", true);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return onNotify?.("Category name is required", true);
    try {
      setSaving(true);
      const payload = { ...form, parentId: form.parentId || null, order: Number(form.order) || 0 };
      if (editingId) {
        await updateItem("/categories", editingId, payload);
        onNotify?.("Category updated");
      } else {
        await createItem("/categories", payload);
        onNotify?.("Category created");
      }
      resetForm();
      await loadTree();
    } catch (err) {
      onNotify?.(err.response?.data?.message || "Failed to save category", true);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (cat) => {
    if (!window.confirm(`Delete "${cat.name}" and all its child categories?`)) return;
    try {
      await deleteItem("/categories", cat._id);
      onNotify?.("Category deleted");
      if (editingId === cat._id) resetForm();
      await loadTree();
    } catch (err) {
      onNotify?.(err.response?.data?.message || "Failed to delete category", true);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-white">Navbar Categories (3-Level Hierarchy)</h2>
          <p className="text-sm text-white/60">
            Manage Parent Categories, Subcategories, and Sub-subcategories dynamically.
          </p>
        </div>
        <button
          type="button"
          onClick={() => resetForm("parent", "")}
          className="inline-flex items-center gap-2 rounded bg-[#00FEA8] px-4 py-2 text-sm font-semibold text-black hover:bg-[#00e094]"
        >
          <Plus size={16} /> Add Parent Category
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-8 items-start">
        {/* Tree View */}
        <div className="rounded-lg border border-white/10 bg-[#101014] p-5 space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white/70">
            Category Tree
          </h3>
          {loading ? (
            <p className="text-sm text-white/50">Loading tree...</p>
          ) : tree.length === 0 ? (
            <p className="text-sm text-white/50">No categories yet. Add a parent category.</p>
          ) : (
            <div className="space-y-3">
              {tree.map((parent) => (
                <div key={parent._id} className="rounded border border-white/10 bg-[#080808] p-3 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white">{parent.name}</span>
                      <span className="text-xs text-white/40">/{parent.slug}</span>
                      {!parent.isActive && (
                        <span className="text-[11px] px-1.5 py-0.5 rounded bg-red-500/20 text-red-300">
                          Inactive
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        title="Add Subcategory"
                        onClick={() => resetForm("subcategory", parent._id)}
                        className="p-1.5 rounded hover:bg-white/10 text-[#00FEA8]"
                      >
                        <FolderPlus size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleEdit(parent)}
                        className="p-1.5 rounded hover:bg-white/10 text-white/75"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(parent)}
                        className="p-1.5 rounded hover:bg-white/10 text-red-400"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Subcategories */}
                  {(parent.children || []).length > 0 && (
                    <div className="pl-4 border-l border-white/10 space-y-2">
                      {parent.children.map((sub) => (
                        <div key={sub._id} className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2 text-sm">
                            <div className="flex items-center gap-1.5 text-white/85">
                              <ChevronRight size={14} className="text-[#00FEA8]" />
                              <span>{sub.name}</span>
                              <span className="text-xs text-white/40">/{sub.slug}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                title="Add Sub-subcategory"
                                onClick={() => resetForm("sub-subcategory", sub._id)}
                                className="p-1 rounded hover:bg-white/10 text-[#00FEA8]"
                              >
                                <Plus size={14} />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleEdit(sub)}
                                className="p-1 rounded hover:bg-white/10 text-white/75"
                              >
                                <Edit2 size={13} />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDelete(sub)}
                                className="p-1 rounded hover:bg-white/10 text-red-400"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          </div>

                          {/* Sub-subcategories */}
                          {(sub.children || []).length > 0 && (
                            <div className="pl-5 border-l border-white/10 space-y-1">
                              {sub.children.map((subSub) => (
                                <div
                                  key={subSub._id}
                                  className="flex items-center justify-between gap-2 text-xs text-white/70"
                                >
                                  <span>
                                    • {subSub.name}{" "}
                                    <span className="text-white/35">/{subSub.slug}</span>
                                  </span>
                                  <div className="flex items-center gap-1">
                                    <button
                                      type="button"
                                      onClick={() => handleEdit(subSub)}
                                      className="p-1 rounded hover:bg-white/10 text-white/75"
                                    >
                                      <Edit2 size={12} />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleDelete(subSub)}
                                      className="p-1 rounded hover:bg-white/10 text-red-400"
                                    >
                                      <Trash2 size={12} />
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Add / Edit Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-lg border border-white/10 bg-[#101014] p-5 space-y-4"
        >
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white/70">
            {editingId ? `Edit ${form.level}` : `New ${form.level}`}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-white/60 mb-1">Name *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded border border-white/15 bg-[#080808] px-3 py-2 text-sm text-white"
                required
              />
            </div>
            <div>
              <label className="block text-xs text-white/60 mb-1">Slug (auto if empty)</label>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                className="w-full rounded border border-white/15 bg-[#080808] px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs text-white/60 mb-1">Level</label>
              <select
                value={form.level}
                onChange={(e) => setForm({ ...form, level: e.target.value })}
                className="w-full rounded border border-white/15 bg-[#080808] px-3 py-2 text-sm text-white"
              >
                <option value="parent">parent</option>
                <option value="subcategory">subcategory</option>
                <option value="sub-subcategory">sub-subcategory</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-white/60 mb-1">Display Order</label>
              <input
                type="number"
                value={form.order}
                onChange={(e) => setForm({ ...form, order: e.target.value })}
                className="w-full rounded border border-white/15 bg-[#080808] px-3 py-2 text-sm text-white"
              />
            </div>
            <div className="flex items-end pb-2">
              <label className="inline-flex items-center gap-2 text-sm text-white/80 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                />
                Active
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs text-white/60 mb-1">Page Title</label>
            <input
              type="text"
              value={form.pageTitle}
              onChange={(e) => setForm({ ...form, pageTitle: e.target.value })}
              className="w-full rounded border border-white/15 bg-[#080808] px-3 py-2 text-sm text-white"
            />
          </div>

          <div>
            <label className="block text-xs text-white/60 mb-1">Short Description</label>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full rounded border border-white/15 bg-[#080808] px-3 py-2 text-sm text-white"
            />
          </div>

          <div>
            <label className="block text-xs text-white/60 mb-1">Page Content</label>
            <textarea
              rows={4}
              value={form.pageContent}
              onChange={(e) => setForm({ ...form, pageContent: e.target.value })}
              className="w-full rounded border border-white/15 bg-[#080808] px-3 py-2 text-sm text-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-white/60 mb-1">Card Image URL</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  className="w-full rounded border border-white/15 bg-[#080808] px-3 py-2 text-sm text-white"
                />
                <label className="cursor-pointer rounded border border-white/15 px-3 py-2 text-xs text-white/80 hover:bg-white/10 inline-flex items-center gap-1">
                  <Upload size={14} />
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, "image")} />
                </label>
              </div>
            </div>
            <div>
              <label className="block text-xs text-white/60 mb-1">Banner Image URL</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={form.bannerImage}
                  onChange={(e) => setForm({ ...form, bannerImage: e.target.value })}
                  className="w-full rounded border border-white/15 bg-[#080808] px-3 py-2 text-sm text-white"
                />
                <label className="cursor-pointer rounded border border-white/15 px-3 py-2 text-xs text-white/80 hover:bg-white/10 inline-flex items-center gap-1">
                  <Upload size={14} />
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, "bannerImage")} />
                </label>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-white/60 mb-1">SEO Title</label>
              <input
                type="text"
                value={form.seoTitle}
                onChange={(e) => setForm({ ...form, seoTitle: e.target.value })}
                className="w-full rounded border border-white/15 bg-[#080808] px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-white/60 mb-1">SEO Description</label>
              <input
                type="text"
                value={form.seoDescription}
                onChange={(e) => setForm({ ...form, seoDescription: e.target.value })}
                className="w-full rounded border border-white/15 bg-[#080808] px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="rounded bg-[#00FEA8] px-5 py-2 text-sm font-semibold text-black hover:bg-[#00e094] disabled:opacity-50"
            >
              {saving ? "Saving..." : editingId ? "Update Category" : "Create Category"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => resetForm()}
                className="rounded border border-white/20 px-4 py-2 text-sm text-white/80 hover:bg-white/10"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default CategoryCmsSection;
