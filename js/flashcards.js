/**
 * 1G to 5G Comparison System - Flashcards Module
 * Interactive 3D flip card study engine
 */

class WirelessFlashcards {
  constructor() {
    this.cards = [...FLASHCARDS_DATA];
    this.currentIndex = 0;
    this.isFlipped = false;

    this.initElements();
    this.bindEvents();
    this.renderCard();
  }

  initElements() {
    this.cardInner = document.getElementById('flashcard-inner');
    this.termEl = document.getElementById('flashcard-term');
    this.frontTextEl = document.getElementById('flashcard-front-text');
    this.backTextEl = document.getElementById('flashcard-back-text');
    this.counterEl = document.getElementById('flashcard-counter');
    this.prevBtn = document.getElementById('flashcard-prev-btn');
    this.nextBtn = document.getElementById('flashcard-next-btn');
    this.flipBtn = document.getElementById('flashcard-flip-btn');
    this.shuffleBtn = document.getElementById('flashcard-shuffle-btn');
  }

  bindEvents() {
    if (this.cardInner) {
      this.cardInner.addEventListener('click', () => this.toggleFlip());
    }
    if (this.flipBtn) {
      this.flipBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleFlip();
      });
    }
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => this.prevCard());
    }
    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => this.nextCard());
    }
    if (this.shuffleBtn) {
      this.shuffleBtn.addEventListener('click', () => this.shuffleCards());
    }

    // Keyboard navigation
    window.addEventListener('keydown', (e) => {
      // Only if flashcards section is visible
      const section = document.getElementById('flashcards');
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom >= 0;
      if (!inView) return;

      if (e.key === 'ArrowLeft') this.prevCard();
      else if (e.key === 'ArrowRight') this.nextCard();
      else if (e.key === ' ') {
        e.preventDefault();
        this.toggleFlip();
      }
    });
  }

  renderCard() {
    if (!this.cardInner) return;

    const card = this.cards[this.currentIndex];
    this.isFlipped = false;
    this.cardInner.classList.remove('flipped');

    this.termEl.textContent = card.term;
    this.frontTextEl.textContent = card.front;
    this.backTextEl.innerText = card.back;
    this.counterEl.textContent = `${this.currentIndex + 1} / ${this.cards.length}`;
  }

  toggleFlip() {
    this.isFlipped = !this.isFlipped;
    this.cardInner.classList.toggle('flipped', this.isFlipped);
  }

  nextCard() {
    this.currentIndex = (this.currentIndex + 1) % this.cards.length;
    this.renderCard();
  }

  prevCard() {
    this.currentIndex = (this.currentIndex - 1 + this.cards.length) % this.cards.length;
    this.renderCard();
  }

  shuffleCards() {
    for (let i = this.cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
    }
    this.currentIndex = 0;
    this.renderCard();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.wirelessFlashcards = new WirelessFlashcards();
});
