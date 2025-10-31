import React from "react";
import "./Suggestions.css";


export default function Suggestions({ suggestions }) {
  if (!suggestions || suggestions.length === 0)
    return (
      <div className="suggestions-card success">
        <h2>✅ Great Job!</h2>
        <p>Your CV looks strong. No major issues found.</p>
      </div>
    );

  return (
    <div className="suggestions-card">
      <h2>Suggestions to Improve</h2>
      <ul>
        {suggestions.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </div>
  );
}
