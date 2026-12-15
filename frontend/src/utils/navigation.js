// Shared helper to handle anchor (#section), internal route (/contact-us), and external links
export const navigateToLink = (url, navigate, onAfter) => {
  if (onAfter) onAfter();
  if (!url) return;

  if (url.startsWith("#")) {
    const el = document.querySelector(url);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      window.history.replaceState(null, "", url);
    } else {
      navigate(`/${url}`);
    }
    return;
  }

  if (url.startsWith("http://") || url.startsWith("https://")) {
    window.open(url, "_blank", "noopener,noreferrer");
    return;
  }

  navigate(url);
};
