import { useEffect, useState } from "react";

// A small, repeatable API stand-in. Try "error" to test failure handling.
const accounts = [
  "alex",
  "alexander",
  "alexandra",
  "alicia",
  "amrita",
  "anil",
  "bea",
  "chris",
  "dana",
  "kalyan",
  "kai",
  "maya",
  "milo",
  "reactdev",
  "reactready",
  "robin",
  "sam",
  "sara",
  "zoe",
];
export function useAutocompleteOnline() {
  const [userText, setText] = useState("");
  const [query, setQuery] = useState("");
  const [suggestions, setResults] = useState<string[]>([]);
  const [suggestionFocus, focus] = useState<number | null>(null);
  const [isLoading, setLoading] = useState(false);
  const [errorMessage, setError] = useState("");
  useEffect(() => {
    if (!query) return;
    let response;
    const debounce = setTimeout(() => {
      setLoading(true);
      response = setTimeout(() => {
        const matches = accounts.filter((name) => name.includes(query));
        if (query === "error")
          setError("Search failed. Change the query to retry.");
        else if (!matches.length) setError("No demo users found");
        else setResults(matches);
        setLoading(false);
      }, 300);
    }, 250);
    return () => {
      clearTimeout(debounce);
      clearTimeout(response);
    };
  }, [query]);
  function update(value: string, next: string) {
    setText(value);
    if (query === next) return;
    setQuery(next);
    setError("");
    setLoading(false);
    setResults([]);
    focus(null);
  }
  const handleSuggestionClick = (name: string) => update(name, "");
  function handleKeyDown(e) {
    const n = suggestions.length;
    if (e.key === "Escape") return update(userText, "");
    if (!n) return;
    if (e.key === "Enter" && suggestionFocus !== null)
      return handleSuggestionClick(suggestions[suggestionFocus]);
    if (["ArrowUp", "ArrowDown"].includes(e.key)) {
      e.preventDefault();
      const delta = e.key === "ArrowDown" ? 1 : -1;
      focus((i) => ((i ?? (delta === 1 ? -1 : 0)) + delta + n) % n);
    }
  }
  return {
    userText,
    suggestions,
    isLoading,
    suggestionFocus,
    errorMessage,
    retryAfter: 0,
    handleInputChange: (e) =>
      update(e.target.value, e.target.value.trim().toLowerCase()),
    handleSuggestionClick,
    handleKeyDown,
    handleSuggestionFocus: focus,
  };
}
