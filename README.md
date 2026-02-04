# UPGB Promotion Prep Web App (2025-26)

An interactive, responsive single-page web application designed for Uttar Pradesh Gramin Bank (UPGB) staff preparing for promotion interviews (Scale I, II, III).

## 🚀 Features

-   **Study Guide**: Comprehensive modules covering Retail Loans, Recovery Policy (NPA/IRAC), Audit Frameworks, and General Banking.
-   **Rate of Interest (ROI) Table**: Latest interest rates (Advances) as per UPGB 2025-26 circulars.
-   **Smart Mock Test**: 
    -   Randomized MCQ questions with 4 options.
    -   **No Duplication**: Tracks seen questions across sessions using `localStorage`.
    -   **Detailed Explanations**: Instant feedback and "Why is this correct?" context for every answer.
    -   **Persistent Scoring**: Keeps track of your unique question progress and total score.
-   **Expandable UI**: Accordion-style study modules for a clean, focused reading experience.
-   **Mobile Responsive**: Optimized for viewing on smartphones and tablets.

## 🛠️ Tech Stack

-   **HTML5 / CSS3**: For structure and modern banking-style aesthetics.
-   **Vanilla JavaScript**: Logic for randomization, state persistence, and interactive quiz components.
-   **No Backend Required**: Runs entirely in the browser (Static app).

## 📂 Project Structure

```text
promotion_app/
├── index.html    # Main entry point
├── style.css     # UI styling & animations
├── script.js     # Core logic (Quiz, Randomization, Persistence)
└── data.js       # JSON-based knowledge base & questions
```

## 📖 How to Use

1.  Clone this repository or download the ZIP.
2.  Open `index.html` in any modern web browser (Chrome, Edge, Safari, Firefox).
3.  **Study Guide**: Click on policy headers to expand and read detailed explanations.
4.  **Mock Test**: Click an option to answer. Use the "Reset Progress" button at the end to shuffle and start fresh.

## ⚖️ Disclaimer

This application is for educational/preparation purposes only. Always refer to the latest official UPGB circulars for the most accurate and up-to-date policy information.
