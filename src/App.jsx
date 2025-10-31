import React, { useState } from "react";
import Navbar from "./components/Navbar";
import ResumeInput from "./components/ResumeInput";
import KeywordInput from "./components/KeywordInput";
import Suggestions from "./components/Suggestions";
import ScoreResult from "./components/ScoreResult";

import { analyzeResume } from "./utils/analyzer";
import "./index.css";


export default function App() {
  const [resumeText, setResumeText] = useState("");
  const [keywords, setKeywords] = useState("react, javascript, node, mongo");
  const [result, setResult] = useState(null);

  const handleAnalyze = () => {
    const analysis = analyzeResume(resumeText, keywords);
    setResult(analysis);
  };

  return (
    <div className="app">
      <Navbar />

      <div className="container">
        <div className="input-area">
          <ResumeInput value={resumeText} onChange={setResumeText} />
          <KeywordInput value={keywords} onChange={setKeywords} />
          <button className="btn" onClick={handleAnalyze}>
            Analyze CV
          </button>
        </div>

        <div className="result-area">
          {result && (
            <>
              <ScoreResult score={result.score} breakdown={result.breakdown} />
              <Suggestions suggestions={result.suggestions} />
            </>
          )}
        </div>
      </div>
    </div>
  );


}
