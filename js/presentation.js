/**
 * 1G to 5G Comparison System - College Presentation Deck
 * 15 interactive full-screen slides for seminar / viva evaluation
 */

class PresentationMode {
  constructor() {
    this.slides = PRESENTATION_SLIDES;
    this.currentSlideIndex = 0;
    this.modal = document.getElementById('presentation-modal');
    this.isActive = false;

    this.initElements();
    this.bindEvents();
  }

  initElements() {
    this.openBtn = document.getElementById('open-presentation-btn');
    this.openHeroBtn = document.getElementById('hero-presentation-btn');
    this.closeBtn = document.getElementById('pres-close-btn');
    this.fullscreenBtn = document.getElementById('pres-fullscreen-btn');
    this.prevBtn = document.getElementById('pres-prev-btn');
    this.nextBtn = document.getElementById('pres-next-btn');
    this.slideNumberEl = document.getElementById('pres-slide-num');
    this.totalSlidesEl = document.getElementById('pres-total-slides');
    this.progressBar = document.getElementById('pres-progress-bar');
    this.slideContentContainer = document.getElementById('pres-slide-content');

    if (this.totalSlidesEl) {
      this.totalSlidesEl.textContent = this.slides.length;
    }
  }

  bindEvents() {
    if (this.openBtn) {
      this.openBtn.addEventListener('click', () => this.openPresentation());
    }
    if (this.openHeroBtn) {
      this.openHeroBtn.addEventListener('click', () => this.openPresentation());
    }
    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.closePresentation());
    }
    if (this.fullscreenBtn) {
      this.fullscreenBtn.addEventListener('click', () => this.toggleFullscreen());
    }
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => this.prevSlide());
    }
    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => this.nextSlide());
    }

    // Keyboard controls for slides
    window.addEventListener('keydown', (e) => {
      if (!this.isActive) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        this.nextSlide();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        this.prevSlide();
      } else if (e.key === 'Escape') {
        this.closePresentation();
      } else if (e.key === 'f' || e.key === 'F') {
        this.toggleFullscreen();
      }
    });
  }

  openPresentation(startSlide = 0) {
    this.isActive = true;
    this.currentSlideIndex = startSlide;
    this.modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    this.renderSlide();
  }

  closePresentation() {
    this.isActive = false;
    this.modal.classList.add('hidden');
    document.body.style.overflow = '';
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
  }

  toggleFullscreen() {
    if (!document.fullscreenElement) {
      this.modal.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }

  nextSlide() {
    if (this.currentSlideIndex < this.slides.length - 1) {
      this.currentSlideIndex++;
      this.renderSlide();
    }
  }

  prevSlide() {
    if (this.currentSlideIndex > 0) {
      this.currentSlideIndex--;
      this.renderSlide();
    }
  }

  renderSlide() {
    const slide = this.slides[this.currentSlideIndex];
    if (!slide) return;

    this.slideNumberEl.textContent = this.currentSlideIndex + 1;
    const progressPct = ((this.currentSlideIndex + 1) / this.slides.length) * 100;
    this.progressBar.style.width = `${progressPct}%`;

    this.prevBtn.disabled = (this.currentSlideIndex === 0);
    this.nextBtn.disabled = (this.currentSlideIndex === this.slides.length - 1);

    // Build Slide HTML based on type
    let html = `
      <div class="pres-slide-header">
        <span class="pres-slide-tag">Slide ${slide.slideNumber} of ${this.slides.length}</span>
        <h2 class="pres-slide-title">${slide.title}</h2>
        <h3 class="pres-slide-subtitle">${slide.subtitle}</h3>
      </div>
      <div class="pres-slide-body">
    `;

    if (slide.type === 'title') {
      const c = slide.content;
      html += `
        <div class="pres-title-slide">
          <p class="pres-hero-tagline">${c.tagline}</p>
          <div class="pres-course-badge">${c.course}</div>
          <div class="pres-academic-meta">
            <div><strong>Institution:</strong> ${c.institution}</div>
            <div><strong>Department:</strong> ${c.dept}</div>
            <div><strong>Group & Class:</strong> ${c.classGroup}</div>
          </div>
          <div class="pres-team-grid">
            ${c.team.map(m => `
              <div class="pres-member-card">
                <div class="pres-member-initial">${m.initial}</div>
                <div class="pres-member-info">
                  <div class="pres-member-name">${m.name}</div>
                  <div class="pres-member-prn">PRN: ${m.prn}</div>
                  <div class="pres-member-role">${m.role}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (slide.type === 'table') {
      html += `
        <div class="pres-table-wrapper">
          <table class="pres-table">
            <thead>
              <tr>
                ${slide.headers.map(h => `<th>${h}</th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${slide.rows.map(row => `
                <tr>
                  ${row.map((cell, idx) => `<td>${idx === 0 ? `<strong>${cell}</strong>` : cell}</td>`).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    } else {
      // Content / Timeline / Conclusion
      html += `
        <ul class="pres-bullet-list">
          ${slide.bullets.map((b, idx) => `
            <li class="pres-bullet-item" style="animation-delay: ${idx * 0.1}s">
              <span class="bullet-icon"><i class="fa-solid fa-circle-arrow-right"></i></span>
              <span class="bullet-text">${b}</span>
            </li>
          `).join('')}
        </ul>
      `;
    }

    html += `</div>`;
    this.slideContentContainer.innerHTML = html;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.presentationMode = new PresentationMode();
});
