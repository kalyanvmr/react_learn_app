import { useState } from "react";
import "./styles.css";
import { symbols } from "./data.js";
export default function Picker() {
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const matches = symbols.filter(([, tags]) =>
    tags.includes(query.trim().toLowerCase()),
  );
  return (
    <div>
      <h2>Emoji picker</h2>
      <textarea
        aria-label="Your message"
        placeholder="Write a message…"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <input
        aria-label="Search emoji"
        placeholder="Find an emoji, try fruit"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="choices">
        {matches.map(([symbol, tags]) => (
          <button
            key={symbol}
            title={tags}
            onClick={() => setMessage((previous) => previous + symbol)}
          >
            {symbol}
          </button>
        ))}
      </div>
      {!matches.length && <p>No matching emoji</p>}
    </div>
  );
}
