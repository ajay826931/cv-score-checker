import React from "react";
import "./ScoreResult.css";

export default function ScoreResult({ score, breakdown }) {
  const getColor = () => {
    if (score >= 80) return "#00c853"; // green
    if (score >= 60) return "#ffb300"; // yellow
    return "#e53935"; // red
  };

  return (
    <div className="score-card">
      <h2>Your CV Score</h2>

      <div className="score-circle">
        <svg viewBox="0 0 100 100" className="progress-ring">
          <circle
            className="progress-ring-bg"
            cx="50"
            cy="50"
            r="45"
            strokeWidth="10"
          />
          <circle
            className="progress-ring-fill"
            cx="50"
            cy="50"
            r="45"
            strokeWidth="10"
            stroke={getColor()}
            style={{
              strokeDasharray: `${(score / 100) * 283} 283`,
            }}
          />
        </svg>
        <span className="score-value">{score}</span>
        <small>/100</small>
      </div>

      <div className="score-breakdown">
        <h3>Breakdown</h3>
        <ul>
          <li><span>Contact Info:</span> <strong>{breakdown.contactScore}/10</strong></li>
          <li><span>Sections:</span> <strong>{breakdown.sectionScore}/25</strong></li>
          <li><span>Keyword Match:</span> <strong>{breakdown.keywordScore}/35</strong></li>
          <li><span>Length & Structure:</span> <strong>{breakdown.wordScore + breakdown.structureScore}/30</strong></li>
        </ul>
      </div>
    </div>
  );
}
