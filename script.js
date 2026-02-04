const SEEN_QS_KEY = 'upgb_seen_questions';
const SCORE_KEY = 'upgb_quiz_score';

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

function initMockTest() {
    const container = document.getElementById('quiz-container');
    if (!studyData || !studyData.questions) return;

    container.innerHTML = ''; // Clear existing

    // Get seen questions from localStorage
    let seenIds = JSON.parse(localStorage.getItem(SEEN_QS_KEY)) || [];

    // Filter out seen questions
    let availableQs = studyData.questions.filter(q => !seenIds.includes(q.id));

    // If all questions seen, offer a reset or just show all shuffled
    if (availableQs.length === 0) {
        const resetMsg = document.createElement('div');
        resetMsg.className = 'quiz-card';
        resetMsg.innerHTML = `
            <div class="question-text">You have seen all available questions!</div>
            <button class="reveal-btn" onclick="resetQuizProgress()">Restart Quiz</button>
        `;
        container.appendChild(resetMsg);
        return;
    }

    // Shuffle available questions
    const shuffled = [...availableQs].sort(() => Math.random() - 0.5);

    // Limit to a "batch" of 10 or show all available? Let's show all available but shuffled.
    shuffled.forEach((q, index) => {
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
    });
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

    // Mark as seen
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
    const revCountEl = document.getElementById('rev-count');

    let seenIds = JSON.parse(localStorage.getItem(SEEN_QS_KEY)) || [];
    let score = localStorage.getItem(SCORE_KEY) || 0;

    if (qCountEl) qCountEl.textContent = `${seenIds.length} / ${studyData.questions.length}`;
    if (revCountEl) {
        document.querySelector('.score-board span:nth-child(2)').childNodes[0].nodeValue = "Score: ";
        revCountEl.textContent = score;
    }
}

window.resetQuizProgress = function () {
    localStorage.removeItem(SEEN_QS_KEY);
    localStorage.removeItem(SCORE_KEY);
    location.reload();
};
