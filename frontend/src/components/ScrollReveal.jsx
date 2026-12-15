import { useEffect, useRef, useState } from "react";

const ScrollReveal = ({ children, delay = 0, className = "" }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const revealIfInOrAboveViewport = () => {
      const rect = node.getBoundingClientRect();
      // Reveal if element is inside viewport OR already scrolled past above viewport
      if (rect.top <= window.innerHeight + 120) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfInOrAboveViewport()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 120) {
            setVisible(true);
            observer.unobserve(node);
          }
        });
      },
      { threshold: 0.01, rootMargin: "120px 0px 120px 0px" }
    );

    observer.observe(node);

    const onScrollOrHash = () => {
      if (revealIfInOrAboveViewport()) {
        observer.unobserve(node);
      }
    };

    window.addEventListener("scroll", onScrollOrHash, { passive: true });
    window.addEventListener("hashchange", onScrollOrHash);

    // Fallback safety timer so no section ever stays hidden
    const fallbackTimer = setTimeout(() => setVisible(true), 900);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollOrHash);
      window.removeEventListener("hashchange", onScrollOrHash);
      clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-home-reveal={visible ? "visible" : ""}
      style={{ transitionDelay: `${delay}s` }}
      className={className}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;
