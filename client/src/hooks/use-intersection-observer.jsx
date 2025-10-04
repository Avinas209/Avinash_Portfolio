import { useEffect, useState } from "react";

export function useIntersectionObserver(
  elementRef,
  { threshold = 0.1, rootMargin = "0px", freezeOnceVisible = true } = {}
) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // If already visible and we want to freeze, return early
    if (isVisible && freezeOnceVisible) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const elementIsVisible = entry.isIntersecting;
        if (elementIsVisible) {
          setIsVisible(true);
        } else if (!freezeOnceVisible) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [elementRef, threshold, rootMargin, isVisible, freezeOnceVisible]);

  return isVisible;
}
