import React, { useState } from "react";
import * as pdfjsLib from "pdfjs-dist";
import workerSrc from "pdfjs-dist/build/pdf.worker.mjs?url"; 
import mammoth from "mammoth";
import "./ResumeInput.css";

pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;

export default function ResumeInput({ value, onChange }) {
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);
    setError("");

    try {
      const ext = file.name.split(".").pop().toLowerCase();

      if (ext === "pdf") {
        const text = await extractTextFromPDF(file);
        onChange(text);
      } else if (ext === "docx") {
        const text = await extractTextFromDocx(file);
        onChange(text);
      } else if (ext === "txt") {
        const text = await file.text();
        onChange(text);
      } else {
        setError("Unsupported file type. Please upload PDF, DOCX, or TXT.");
      }
    } catch (err) {
      console.error(err);
      setError("Error reading file. Please try again.");
    }
  };

  // --- Extract text from PDF ---
  const extractTextFromPDF = async (file) => {
    const typedArray = new Uint8Array(await file.arrayBuffer());
    const pdf = await pdfjsLib.getDocument({ data: typedArray }).promise;
    let text = "";

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      const pageText = content.items.map((item) => item.str).join(" ");
      text += pageText + "\n";
    }

    return text.trim();
  };

  // --- Extract text from DOCX ---
  const extractTextFromDocx = async (file) => {
    const arrayBuffer = await file.arrayBuffer();
    const { value } = await mammoth.extractRawText({ arrayBuffer });
    return value.trim();
  };

  return (
    <div className="resume-input">
      <h2>Upload Your Resume</h2>

      <input
        type="file"
        accept=".pdf, .docx, .txt"
        onChange={handleFileChange}
        className="file-input"
      />

      {fileName && <p className="file-name">📄 {fileName}</p>}

      {error && <p className="error">{error}</p>}

      <textarea
        placeholder="Or paste your resume text here..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
