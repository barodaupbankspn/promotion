const SEEN_QS_KEY = 'upgb_seen_questions';
const SESSION_QS_KEY = 'upgb_session_questions';
const SCORE_KEY = 'upgb_quiz_score';
const QUESTIONS_PER_SESSION = 10; // Show 10 questions per session

document.addEventListener('DOMContentLoaded', () => {
    initStudyGuide();
    initMockTest();
    updateUIStats();
});

function showTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active-tab'));
    document.querySelectorAll('.nav-btn').forEach(el => el.classList.remove('active'));
    document.getElementById(`${tabName}-section`).classList.add('active-tab');
    document.getElementById(`tab-${tabName}`).classList.add('active');
}

function initStudyGuide() {
    const container = document.getElementById('policy-container');
    if (!studyData || !studyData.policies) return;
    container.innerHTML = ''; // Clear existing
    studyData.policies.forEach((policy) => {
        const div = document.createElement('div');
        div.className = 'policy-card';
        div.innerHTML = `
            <h2 onclick="togglePolicy(this)">${policy.title}</h2>
            <div class="policy-content">${policy.content}</div>
        `;
        container.appendChild(div);
    });
}

function togglePolicy(header) {
    header.parentElement.classList.toggle('active');
}

// Fisher-Yates shuffle algorithm for true randomization
function fisherYatesShuffle(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function initMockTest() {
    const container = document.getElementById('quiz-container');
    if (!studyData || !studyData.questions) return;

    container.innerHTML = ''; // Clear existing

    // Get session questions from localStorage (questions shown in current session)
    let sessionIds = JSON.parse(localStorage.getItem(SESSION_QS_KEY)) || [];

    // Get all seen questions from localStorage (for long-term tracking)
    let seenIds = JSON.parse(localStorage.getItem(SEEN_QS_KEY)) || [];

    // Filter out questions already shown in this session
    let availableQs = studyData.questions.filter(q => !sessionIds.includes(q.id));

    // If no questions left in current pool, show completion message
    if (availableQs.length === 0) {
        const resetMsg = document.createElement('div');
        resetMsg.className = 'quiz-card';
        resetMsg.innerHTML = `
            <div class="question-text">🎉 You've completed this session! Click Refresh for more questions.</div>
            <button class="refresh-btn" onclick="refreshQuiz()">🔄 Refresh Quiz</button>
        `;
        container.appendChild(resetMsg);
        return;
    }

    // Use Fisher-Yates shuffle for true randomization
    const shuffled = fisherYatesShuffle(availableQs);

    // Take limited number of questions per session
    const questionsToShow = shuffled.slice(0, Math.min(QUESTIONS_PER_SESSION, shuffled.length));

    // Render questions
    questionsToShow.forEach((q) => {
        const div = document.createElement('div');
        div.className = 'quiz-card';
        div.id = `q-card-${q.id}`;

        let optionsHtml = '';
        if (q.options && q.options.length) {
            optionsHtml = `<div class="options-grid">`;
            q.options.forEach((opt, optIndex) => {
                optionsHtml += `<button class="option-btn" onclick="checkAnswer(${q.id}, ${optIndex}, this)">${opt}</button>`;
            });
            optionsHtml += `</div>`;
        }

        const explanationHtml = q.explanation ?
            `<div id="exp-${q.id}" class="explanation-box"><strong>Explanation:</strong> ${q.explanation}</div>` :
            '';

        div.innerHTML = `
            <div class="question-text">Question ${q.id}: ${q.q}</div>
            ${optionsHtml}
            ${explanationHtml}
        `;
        container.appendChild(div);

        // Mark as shown in session (but not answered yet)
        if (!sessionIds.includes(q.id)) {
            sessionIds.push(q.id);
        }
    });

    // Save session questions
    localStorage.setItem(SESSION_QS_KEY, JSON.stringify(sessionIds));
    updateUIStats();
}

window.checkAnswer = function (qId, optIndex, btn) {
    const question = studyData.questions.find(q => q.id === qId);
    const card = document.getElementById(`q-card-${qId}`);
    const allBtns = card.querySelectorAll('.option-btn');
    const expBox = document.getElementById(`exp-${qId}`);

    allBtns.forEach(b => b.disabled = true);

    if (optIndex === question.correct) {
        btn.classList.add('correct');
        saveScore(1);
    } else {
        btn.classList.add('incorrect');
        allBtns[question.correct].classList.add('correct');
    }

    if (expBox) expBox.classList.add('visible');

    // Mark as seen (long-term tracking)
    markAsSeen(qId);
};

function markAsSeen(qId) {
    let seenIds = JSON.parse(localStorage.getItem(SEEN_QS_KEY)) || [];
    if (!seenIds.includes(qId)) {
        seenIds.push(qId);
        localStorage.setItem(SEEN_QS_KEY, JSON.stringify(seenIds));
    }
    updateUIStats();
}

function saveScore(points) {
    let score = parseInt(localStorage.getItem(SCORE_KEY)) || 0;
    score += points;
    localStorage.setItem(SCORE_KEY, score);
    updateUIStats();
}

function updateUIStats() {
    const qCountEl = document.getElementById('q-count');
    const scoreEl = document.getElementById('score-count');
    const sessionCountEl = document.getElementById('session-count');

    let seenIds = JSON.parse(localStorage.getItem(SEEN_QS_KEY)) || [];
    let sessionIds = JSON.parse(localStorage.getItem(SESSION_QS_KEY)) || [];
    let score = localStorage.getItem(SCORE_KEY) || 0;

    if (qCountEl) qCountEl.textContent = `${seenIds.length} / ${studyData.questions.length}`;
    if (scoreEl) scoreEl.textContent = score;
    if (sessionCountEl) sessionCountEl.textContent = sessionIds.length;
}

// Refresh quiz - clear session questions but keep long-term progress
window.refreshQuiz = function () {
    const refreshBtn = document.querySelector('.refresh-btn, .refresh-icon');

    // Add animation class
    if (refreshBtn) {
        refreshBtn.classList.add('refreshing');
        setTimeout(() => refreshBtn.classList.remove('refreshing'), 600);
    }

    // Clear session questions (allows seeing questions again)
    localStorage.removeItem(SESSION_QS_KEY);

    // Keep seenIds and score intact
    // Re-initialize the mock test
    setTimeout(() => {
        initMockTest();
    }, 300);
};

// Reset all progress (for complete restart)
window.resetQuizProgress = function () {
    if (confirm('This will reset ALL your progress including yourscores. Are you sure?')) {
        localStorage.removeItem(SEEN_QS_KEY);
        localStorage.removeItem(SESSION_QS_KEY);
        localStorage.removeItem(SCORE_KEY);
        location.reload();
    }
};
