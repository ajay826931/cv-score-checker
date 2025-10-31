# 🚀 CV Score Checker

**CV Score Checker** is a React-based web app that analyzes resumes (in `.pdf`, `.docx`, or text format`) and gives a **score out of 100** based on keyword matching, structure, and formatting.  
It also provides **smart suggestions** to help you improve your CV and increase your chances of passing ATS (Applicant Tracking Systems).

---

## 🧠 Features

✅ Upload your **resume (PDF/DOCX/Text)**  
✅ Add **custom keywords** like “React, JavaScript, Node.js, MongoDB”  
✅ Get a **score breakdown** (contact info, keywords, structure, etc.)  
✅ **Suggestions** to improve your resume instantly  
✅ Built with **modular React components** for scalability and clean code  
✅ Supports **real-time text parsing** using `pdfjs-dist` and `mammoth`

---

## ⚙️ Tech Stack

| Category | Tools / Libraries |
|-----------|------------------|
| **Frontend** | React + Vite |
| **File Parsing** | pdfjs-dist, mammoth |
| **Styling** | CSS Modules |
| **Language** | JavaScript (ES6+) |
| **Version Control** | Git + GitHub |

---

## 📸 Preview

> 🔹 *Upload your CV, enter job keywords, and get an instant score report.*

| Score Result | Suggestions |
|:-------------:|:------------:|
| ![Score Result UI](https://via.placeholder.com/400x250?text=Score+Card) | ![Suggestions UI](https://via.placeholder.com/400x250?text=Suggestions+Card) |

---

## 🧩 Folder Structure

cv-score-checker/
│
├── src/
│ ├── components/
│ │ ├── Navbar.jsx
│ │ ├── ResumeInput.jsx
│ │ ├── KeywordInput.jsx
│ │ ├── ScoreResult.jsx
│ │ ├── Suggestions.jsx
│ │
│ ├── utils/
│ │ └── analyzer.js
│ │
│ ├── App.jsx
│ ├── index.css
│ └── main.jsx
│
├── public/
│
├── package.json
├── vite.config.js
└── README.md



---

## 🧰 Installation and Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/<your-username>/cv-score-checker.git


2️⃣ Navigate to the project
cd cv-score-checker

3️⃣ Install dependencies
npm install

4️⃣ Run the project
npm run dev


Now open the app in your browser at:
👉 http://localhost:5173

🧮 How It Works

Upload your CV file (PDF/DOCX or paste text).

Enter target keywords related to your job.

Click “Analyze CV”.

The app:

Extracts text from your CV.

Compares it with keywords.

Calculates a total score out of 100.

Shows missing keywords and suggestions.

📈 Scoring Breakdown
Parameter	Max Points	Description
Contact Info	10	Checks for email, phone, LinkedIn
Section Score	25	Looks for major CV sections (Education, Skills, Experience)
Keyword Match	35	Matches provided job keywords
Structure & Length	30	Evaluates CV length and formatting
💡 Example Keywords
react, javascript, node, mongodb, express, frontend, developer

🧠 Future Enhancements

🔹 AI-powered resume feedback

🔹 Auto keyword extraction from job description

🔹 Downloadable PDF report

🔹 Dark mode UI

🤝 Contributing

Contributions, issues, and feature requests are welcome!
Feel free to fork this repo and submit a pull request.

🪪 License

This project is licensed under the MIT License.

🌟 Author

Ajayraj Kushwah
🔗 www.linkedin.com/in/ajayraj-kushwah-059b612a2

⭐ If you like this project, give it a star on GitHub!

---
