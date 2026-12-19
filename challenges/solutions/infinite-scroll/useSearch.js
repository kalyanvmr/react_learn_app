import { useState, useEffect } from "react";

const topics = [
  "JSX",
  "Props",
  "State",
  "Effects",
  "Refs",
  "Portals",
  "Forms",
  "Context",
  "Reducers",
  "Testing",
  "Suspense",
  "Rendering",
];
export default function useSearch(page) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const pages = 5;
  useEffect(() => {
    setLoading(true);
    // Simulate network latency with a finite, deterministic page.
    const task = setTimeout(() => {
      const batch = topics.map(
        (title, i) =>
          "Chapter " + ((page - 1) * topics.length + i + 1) + " · " + title,
      );
      setItems((old) => [...old, ...batch]);
      setLoading(false);
    }, 350);
    return () => clearTimeout(task);
  }, [page]);
  return { items, loading, hasMore: page < pages, error: null };
}
