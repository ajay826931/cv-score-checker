import React from "react";
import "./KeywordInput.css";

export default function KeywordInput({ value, onChange }) {
  return (
    <div className="keyword-input">
      <h2>Job Keywords</h2>
      <input
        type="text"
        placeholder="Example: React, JavaScript, Node, Mongo"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <p className="hint">💡 Tip: Enter skills required for the target job.</p>
    </div>
  );
}
