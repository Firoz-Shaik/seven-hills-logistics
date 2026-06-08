import { useEffect } from "react";

export function useScrollingClass() {
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const root = document.documentElement;

    const onScroll = () => {
      root.classList.add("is-scrolling");
      clearTimeout(timer);
      timer = setTimeout(() => root.classList.remove("is-scrolling"), 900);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
      root.classList.remove("is-scrolling");
    };
  }, []);
}
