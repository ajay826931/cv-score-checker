

// export function analyzeResume(resumeText, keywords) {
//   if (!resumeText || !keywords) {
//     return {
//       score: 0,
//       breakdown: {},
//       suggestions: ["Please provide both resume text and keywords."],
//     };
//   }

//   const keywordList = keywords
//     .split(",")
//     .map((k) => k.trim().toLowerCase())
//     .filter(Boolean);

//   const resumeWords = resumeText.toLowerCase().split(/\W+/);

//   let matchedKeywords = 0;
//   const breakdown = {};

//   keywordList.forEach((keyword) => {
//     const count = resumeWords.filter((word) => word === keyword).length;
//     breakdown[keyword] = count;
//     if (count > 0) matchedKeywords++;
//   });

//   const score = Math.round((matchedKeywords / keywordList.length) * 100);

//   const missingKeywords = keywordList.filter(
//     (k) => breakdown[k] === 0
//   );

//   const suggestions =
//     missingKeywords.length > 0
//       ? missingKeywords.map(
//           (k) => `Try to include "${k}" somewhere in your resume.`
//         )
//       : ["Great job! Your resume contains all important keywords."];

//   return {
//     score,
//     breakdown,
//     suggestions,
//   };
// }
export function analyzeResume(resumeText, keywords) {
  if (!resumeText || !keywords) {
    return {
      score: 0,
      breakdown: {},
      suggestions: ["Please provide both resume text and keywords."],
    };
  }

  const keywordList = keywords
    .split(",")
    .map((k) => k.trim().toLowerCase())
    .filter(Boolean);

  const resumeLower = resumeText.toLowerCase();

  // --- 1️⃣ Contact Info (10 points) ---
  const hasEmail = /\S+@\S+\.\S+/.test(resumeText);
  const hasPhone = /\d{10}/.test(resumeText);
  const contactScore = (hasEmail ? 5 : 0) + (hasPhone ? 5 : 0);

  // --- 2️⃣ Section Coverage (25 points) ---
  const sections = ["education", "experience", "skills", "projects", "summary"];
  let sectionScore = 0;
  sections.forEach((s) => {
    if (resumeLower.includes(s)) sectionScore += 5;
  });
  if (sectionScore > 25) sectionScore = 25;

  // --- 3️⃣ Keyword Match (35 points) ---
  const resumeWords = resumeLower.split(/\W+/);
  let matchedKeywords = 0;
  keywordList.forEach((keyword) => {
    if (resumeWords.includes(keyword)) matchedKeywords++;
  });
  const keywordScore = Math.min(
    Math.round((matchedKeywords / keywordList.length) * 35),
    35
  );

  // --- 4️⃣ Length & Structure (30 points) ---
  const wordCount = resumeText.split(/\s+/).length;
  let structureScore = 0;
  if (wordCount >= 200 && wordCount <= 600) structureScore = 20;
  else if (wordCount >= 100 && wordCount < 200) structureScore = 10;
  else structureScore = 5;

  const wordScore = 10; // minor extra score for word balance

  // --- 5️⃣ Final Total ---
  const totalScore = Math.min(
    contactScore + sectionScore + keywordScore + structureScore + wordScore,
    100
  );

  // --- 6️⃣ Suggestions ---
  const suggestions = [];
  if (!hasEmail) suggestions.push("Add a professional email address.");
  if (!hasPhone) suggestions.push("Include a phone number.");
  if (sectionScore < 25)
    suggestions.push("Add missing sections like Education, Projects, or Skills.");
  if (keywordScore < 20)
    suggestions.push("Include more role-specific keywords.");
  if (structureScore < 20)
    suggestions.push("Optimize your resume length and structure.");

  if (suggestions.length === 0)
    suggestions.push("✅ Excellent! Your CV is strong and well-balanced.");

  return {
    score: totalScore,
    breakdown: {
      contactScore,
      sectionScore,
      keywordScore,
      structureScore,
      wordScore,
    },
    suggestions,
  };
}
