# UPGB Promotion Prep Web App (2025-26)

An interactive, responsive single-page web application designed for Uttar Pradesh Gramin Bank (UPGB) staff preparing for promotion interviews (Scale I, II, III).

## 🚀 Features

-   **Comprehensive Study Guide**: 9 modules covering Retail Loans, NPA/IRAC, Audit, General Banking, Credit Assessment, Priority Sector Lending, Digital Banking, Government Schemes, and Grievance Redressal.
-   **Rate of Interest (ROI) Table**: Latest interest rates (Advances) as per UPGB 2025-26 circulars.
-   **Enhanced Mock Test**: 
    -   **60 MCQ Questions**: Expanded question bank covering all banking topics with varied difficulty levels.
    -   **Fisher-Yates Randomization**: True random distribution using proper shuffling algorithm instead of biased sorting.
    -   **Session-Based Tracking**: Shows 10 questions per session with no duplicates until refresh.
    -   **Refresh Button**: Get new set of randomized questions with smooth rotation animation (🔄).
    -   **No Duplication**: Tracks seen questions across sessions using `localStorage` - no repeats within same session.
    -   **Detailed Explanations**: Instant feedback and "Why is this correct?" context for every answer.
    -   **Persistent Progress**: Keeps track of total questions answered and score across all sessions.
    -   **Enhanced Score Board**: Displays Total Answered, Score, and current session count.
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
3.  **Study Guide**: Click on policy headers to expand and read detailed explanations (9 comprehensive topics).
4.  **Mock Test**: Click an option to answer. Questions are randomized using Fisher-Yates algorithm.
5.  **Refresh Quiz**: Click the 🔄 button to get a new set of 10 random questions without losing your progress.
6.  **Track Progress**: Monitor your "Total Answered", "Score", and "In Session" counts in the score board.

## ⚖️ Disclaimer

This application is for educational/preparation purposes only. Always refer to the latest official UPGB circulars for the most accurate and up-to-date policy information.
