/**
 * 1G to 5G Comparison System - Quiz Module
 * Comprehensive 22+ questions testing all wireless communications topics
 */

class WirelessQuiz {
  constructor() {
    this.questions = [...QUIZ_QUESTIONS];
    this.currentIndex = 0;
    this.score = 0;
    this.userAnswers = [];
    this.hasSubmitted = false;

    this.initElements();
    this.bindEvents();
    this.renderQuestion();
  }

  initElements() {
    this.container = document.getElementById('quiz-container');
    this.card = document.getElementById('quiz-card');
    this.questionNumEl = document.getElementById('quiz-current-num');
    this.totalNumEl = document.getElementById('quiz-total-num');
    this.topicEl = document.getElementById('quiz-topic-badge');
    this.questionTextEl = document.getElementById('quiz-question-text');
    this.optionsContainer = document.getElementById('quiz-options-container');
    this.submitBtn = document.getElementById('quiz-submit-btn');
    this.nextBtn = document.getElementById('quiz-next-btn');
    this.feedbackEl = document.getElementById('quiz-feedback');
    this.progressBar = document.getElementById('quiz-progress-bar');
    this.scoreEl = document.getElementById('quiz-score-display');
    this.resultsCard = document.getElementById('quiz-results-card');
    this.restartBtn = document.getElementById('quiz-restart-btn');

    if (this.totalNumEl) {
      this.totalNumEl.textContent = this.questions.length;
    }
  }

  bindEvents() {
    if (this.submitBtn) {
      this.submitBtn.addEventListener('click', () => this.submitAnswer());
    }
    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => this.nextQuestion());
    }
    if (this.restartBtn) {
      this.restartBtn.addEventListener('click', () => this.restartQuiz());
    }
  }

  renderQuestion() {
    if (!this.questionTextEl) return;

    const q = this.questions[this.currentIndex];
    this.hasSubmitted = false;

    // Update numbers & topic
    this.questionNumEl.textContent = this.currentIndex + 1;
    this.topicEl.textContent = q.topic;
    this.questionTextEl.textContent = q.question;

    // Progress bar
    const pct = ((this.currentIndex) / this.questions.length) * 100;
    this.progressBar.style.width = pct + '%';

    // Buttons & feedback reset
    this.submitBtn.disabled = true;
    this.submitBtn.classList.remove('hidden');
    this.nextBtn.classList.add('hidden');
    this.feedbackEl.classList.add('hidden');
    this.feedbackEl.innerHTML = '';

    // Render 4 options
    this.optionsContainer.innerHTML = '';
    q.options.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt-btn';
      btn.innerHTML = `
        <span class="opt-letter">${String.fromCharCode(65 + idx)}</span>
        <span class="opt-text">${optText}</span>
      `;
      btn.addEventListener('click', () => this.selectOption(idx, btn));
      this.optionsContainer.appendChild(btn);
    });

    this.selectedOptionIndex = null;
  }

  selectOption(idx, btnElement) {
    if (this.hasSubmitted) return;

    this.selectedOptionIndex = idx;
    // Clear other selections
    document.querySelectorAll('.quiz-opt-btn').forEach(b => b.classList.remove('selected'));
    btnElement.classList.add('selected');
    this.submitBtn.disabled = false;
  }

  submitAnswer() {
    if (this.selectedOptionIndex === null || this.hasSubmitted) return;

    this.hasSubmitted = true;
    const q = this.questions[this.currentIndex];
    const isCorrect = (this.selectedOptionIndex === q.answer);

    if (isCorrect) {
      this.score++;
      if (this.scoreEl) this.scoreEl.textContent = this.score;
    }

    this.userAnswers.push({
      questionId: q.id,
      selected: this.selectedOptionIndex,
      correct: q.answer,
      isCorrect
    });

    // Highlight options
    const optionBtns = document.querySelectorAll('.quiz-opt-btn');
    optionBtns.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.answer) {
        btn.classList.add('correct');
      } else if (idx === this.selectedOptionIndex && !isCorrect) {
        btn.classList.add('incorrect');
      }
    });

    // Show feedback explanation
    this.feedbackEl.className = `quiz-feedback-box ${isCorrect ? 'feedback-correct' : 'feedback-incorrect'}`;
    this.feedbackEl.innerHTML = `
      <div class="feedback-title">
        <i class="fa-solid ${isCorrect ? 'fa-circle-check' : 'fa-circle-xmark'}"></i>
        ${isCorrect ? 'Correct Answer!' : 'Incorrect Answer'}
      </div>
      <p class="feedback-explanation">${q.explanation}</p>
    `;
    this.feedbackEl.classList.remove('hidden');

    this.submitBtn.classList.add('hidden');
    this.nextBtn.classList.remove('hidden');
    this.nextBtn.textContent = (this.currentIndex === this.questions.length - 1) ? 'View Final Results' : 'Next Question →';
  }

  nextQuestion() {
    if (this.currentIndex < this.questions.length - 1) {
      this.currentIndex++;
      this.renderQuestion();
    } else {
      this.showResults();
    }
  }

  showResults() {
    this.progressBar.style.width = '100%';
    this.card.classList.add('hidden');
    this.resultsCard.classList.remove('hidden');

    const total = this.questions.length;
    const pct = Math.round((this.score / total) * 100);

    document.getElementById('final-score-val').textContent = `${this.score} / ${total}`;
    document.getElementById('final-pct-val').textContent = `${pct}%`;

    let grade = "Distinction (Grade A+)";
    let message = "Outstanding! You demonstrate exceptional mastery of wireless communication and network evolution concepts.";
    if (pct < 50) {
      grade = "Needs Improvement (Grade C)";
      message = "Review the 1G-5G timeline and physical layer calculators to strengthen your concepts.";
    } else if (pct < 75) {
      grade = "First Class (Grade B)";
      message = "Great effort! A quick revision of fading channels, beamforming, and network slicing will boost your score.";
    }

    document.getElementById('final-grade-badge').textContent = grade;
    document.getElementById('final-grade-msg').textContent = message;
  }

  restartQuiz() {
    this.currentIndex = 0;
    this.score = 0;
    this.userAnswers = [];
    if (this.scoreEl) this.scoreEl.textContent = '0';
    this.resultsCard.classList.add('hidden');
    this.card.classList.remove('hidden');
    this.renderQuestion();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.wirelessQuiz = new WirelessQuiz();
});
