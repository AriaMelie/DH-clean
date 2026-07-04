import { useState, useEffect } from "react";
import defaultContent from "@/data/content.json";

type Content = typeof defaultContent;

const STORAGE_KEY = "site-content";

export function loadContent(): Content {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored) as Content;
    }
  } catch {}
  return defaultContent;
}

export function useContent(): [Content, (c: Content) => void] {
  const [content, setContent] = useState<Content>(loadContent);

  useEffect(() => {
    const handler = () => setContent(loadContent());
    window.addEventListener("content-updated", handler);
    return () => window.removeEventListener("content-updated", handler);
  }, []);

  const update = (c: Content) => {
    setContent(c);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(c));
    window.dispatchEvent(new Event("content-updated"));
  };

  return [content, update];
}
