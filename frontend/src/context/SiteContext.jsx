import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { fetchCategoryTree, fetchFullHomepageData } from "../services/cmsService";

const SiteContext = createContext(null);

export const SiteProvider = ({ children }) => {
  const [siteData, setSiteData] = useState(null);
  const [categoryTree, setCategoryTree] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refreshSiteData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const [result, tree] = await Promise.all([
        fetchFullHomepageData(),
        fetchCategoryTree(true).catch(() => [])
      ]);
      setSiteData(result);
      setCategoryTree(tree);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load homepage content. Make sure the backend server is running."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSiteData();
  }, [refreshSiteData]);

  return (
    <SiteContext.Provider value={{ siteData, categoryTree, loading, error, refreshSiteData }}>
      {children}
    </SiteContext.Provider>
  );
};

export const useSiteData = () => useContext(SiteContext);
