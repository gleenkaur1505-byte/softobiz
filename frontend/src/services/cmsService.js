import api from "./api";

// Fetch all public data needed for the Softobiz homepage
export const fetchFullHomepageData = async () => {
  const [
    homepageRes,
    logosRes,
    caseStudiesRes,
    testimonialsRes,
    servicesRes,
    industriesRes,
    faqsRes
  ] = await Promise.all([
    api.get("/homepage"),
    api.get("/client-logos"),
    api.get("/case-studies"),
    api.get("/testimonials"),
    api.get("/services"),
    api.get("/industries"),
    api.get("/faqs")
  ]);

  return {
    homepage: homepageRes.data.data,
    clientLogos: logosRes.data.data || [],
    caseStudies: caseStudiesRes.data.data || [],
    testimonials: testimonialsRes.data.data || [],
    services: servicesRes.data.data || [],
    industries: industriesRes.data.data || [],
    faqs: faqsRes.data.data || []
  };
};

// Update singleton homepage sections (Header, Hero, Greenlight, Why Softobiz, Contact CTA, Footer, section headers)
export const updateHomepageSections = async (payload) => {
  const res = await api.put("/homepage", payload);
  return res.data;
};

// Upload image file via Multer
export const uploadImageFile = async (file) => {
  const formData = new FormData();
  formData.append("image", file);
  const res = await api.post("/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });
  return res.data;
};

// Generic CRUD helpers for collections
export const createItem = async (endpoint, data) => {
  const res = await api.post(endpoint, data);
  return res.data;
};

export const updateItem = async (endpoint, id, data) => {
  const res = await api.put(`${endpoint}/${id}`, data);
  return res.data;
};

export const deleteItem = async (endpoint, id) => {
  const res = await api.delete(`${endpoint}/${id}`);
  return res.data;
};

// Dynamic 3-level Category CMS helpers
export const fetchCategoryTree = async (activeOnly = true) => {
  const res = await api.get(`/categories/tree${activeOnly ? "?activeOnly=true" : ""}`);
  return res.data.data || [];
};

export const fetchCategoryBySlug = async (slug) => {
  const res = await api.get(`/categories/slug/${slug}`);
  return res.data.data;
};
