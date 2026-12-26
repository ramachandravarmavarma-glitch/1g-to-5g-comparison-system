/**
 * 1G to 5G Comparison System - Interactive "Journey Through 1G to 5G" Tour
 * Auto-playing guided tour traveling through each generation
 */

class JourneyTour {
  constructor() {
    this.gens = ['1G', '2G', '3G', '4G', '5G'];
    this.currentIndex = 0;
    this.isPlaying = false;
    this.intervalId = null;
    this.autoAdvanceSecs = 7;
    this.timerCountdown = this.autoAdvanceSecs;
    this.speechSynth = window.speechSynthesis || null;
    this.voiceEnabled = false;

    this.initElements();
    this.bindEvents();
  }

  initElements() {
    this.modal = document.getElementById('journey-modal');
    this.openBtn = document.getElementById('open-journey-btn');
    this.closeBtn = document.getElementById('journey-close-btn');
    this.playPauseBtn = document.getElementById('journey-play-btn');
    this.prevBtn = document.getElementById('journey-prev-btn');
    this.nextBtn = document.getElementById('journey-next-btn');
    this.restartBtn = document.getElementById('journey-restart-btn');
    this.voiceBtn = document.getElementById('journey-voice-btn');
    this.timerBar = document.getElementById('journey-timer-bar');
    this.stageContainer = document.getElementById('journey-stage');
  }

  bindEvents() {
    if (this.openBtn) {
      this.openBtn.addEventListener('click', () => this.openTour());
    }
    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.closeTour());
    }
    if (this.playPauseBtn) {
      this.playPauseBtn.addEventListener('click', () => this.togglePlay());
    }
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => this.prevStep());
    }
    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => this.nextStep());
    }
    if (this.restartBtn) {
      this.restartBtn.addEventListener('click', () => this.restartTour());
    }
    if (this.voiceBtn) {
      this.voiceBtn.addEventListener('click', () => this.toggleVoice());
    }

    // Step indicators
    document.querySelectorAll('.journey-step-indicator').forEach(ind => {
      ind.addEventListener('click', (e) => {
        const gen = e.currentTarget.getAttribute('data-gen');
        const idx = this.gens.indexOf(gen);
        if (idx !== -1) {
          this.currentIndex = idx;
          this.renderStep();
        }
      });
    });
  }

  openTour() {
    this.modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    this.currentIndex = 0;
    this.renderStep();
    this.startAutoPlay();
  }

  closeTour() {
    this.stopAutoPlay();
    this.stopSpeech();
    this.modal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  togglePlay() {
    if (this.isPlaying) {
      this.stopAutoPlay();
    } else {
      this.startAutoPlay();
    }
  }

  startAutoPlay() {
    this.isPlaying = true;
    if (this.playPauseBtn) {
      this.playPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i> Pause';
    }
    this.resetTimer();
  }

  stopAutoPlay() {
    this.isPlaying = false;
    if (this.playPauseBtn) {
      this.playPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i> Play';
    }
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.timerBar) {
      this.timerBar.style.width = '0%';
    }
  }

  resetTimer() {
    if (this.intervalId) clearInterval(this.intervalId);
    let elapsed = 0;
    const intervalMs = 100;
    const totalSteps = (this.autoAdvanceSecs * 1000) / intervalMs;

    this.intervalId = setInterval(() => {
      if (!this.isPlaying) return;
      elapsed++;
      const pct = (elapsed / totalSteps) * 100;
      if (this.timerBar) this.timerBar.style.width = `${pct}%`;

      if (elapsed >= totalSteps) {
        clearInterval(this.intervalId);
        this.nextStep();
      }
    }, intervalMs);
  }

  nextStep() {
    if (this.currentIndex < this.gens.length - 1) {
      this.currentIndex++;
      this.renderStep();
      if (this.isPlaying) this.resetTimer();
    } else {
      // Reached the end
      this.stopAutoPlay();
    }
  }

  prevStep() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.renderStep();
      if (this.isPlaying) this.resetTimer();
    }
  }

  restartTour() {
    this.currentIndex = 0;
    this.renderStep();
    this.startAutoPlay();
  }

  toggleVoice() {
    this.voiceEnabled = !this.voiceEnabled;
    this.voiceBtn.classList.toggle('active', this.voiceEnabled);
    this.voiceBtn.innerHTML = this.voiceEnabled 
      ? '<i class="fa-solid fa-volume-high"></i> Voice ON' 
      : '<i class="fa-solid fa-volume-xmark"></i> Voice OFF';
    
    if (this.voiceEnabled) {
      this.speakCurrentStep();
    } else {
      this.stopSpeech();
    }
  }

  stopSpeech() {
    if (this.speechSynth) {
      this.speechSynth.cancel();
    }
  }

  speakCurrentStep() {
    if (!this.speechSynth || !this.voiceEnabled) return;
    this.speechSynth.cancel();

    const gen = this.gens[this.currentIndex];
    const data = GENERATIONS_DATA[gen];
    const text = `${data.name}. Launched in the ${data.era}. Major Innovation: ${data.improvements} Key advantage: ${data.advantages[0]}`;
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    this.speechSynth.speak(utterance);
  }

  renderStep() {
    const gen = this.gens[this.currentIndex];
    const data = GENERATIONS_DATA[gen];
    if (!data || !this.stageContainer) return;

    // Update active pill indicator
    document.querySelectorAll('.journey-step-indicator').forEach(ind => {
      ind.classList.toggle('active', ind.getAttribute('data-gen') === gen);
    });

    // Icons mapping
    const icons = {
      '1G': 'fa-phone-volume',
      '2G': 'fa-envelope',
      '3G': 'fa-globe',
      '4G': 'fa-film',
      '5G': 'fa-microchip'
    };

    const colors = {
      '1G': '#ef4444',
      '2G': '#f97316',
      '3G': '#eab308',
      '4G': '#06b6d4',
      '5G': '#10b981'
    };

    const curColor = colors[gen];

    this.stageContainer.innerHTML = `
      <div class="journey-card" style="border-top: 4px solid ${curColor}">
        <div class="journey-header">
          <div class="journey-gen-badge" style="background: ${curColor}22; color: ${curColor}; border-color: ${curColor}">
            <i class="fa-solid ${icons[gen]}"></i> ${data.name}
          </div>
          <span class="journey-era-tag"><i class="fa-solid fa-clock"></i> ${data.era}</span>
        </div>

        <h3 class="journey-headline" style="color: ${curColor}">${data.commType}</h3>

        <div class="journey-grid">
          <div class="journey-box">
            <span class="box-label">Standard & Architecture</span>
            <span class="box-value">${data.standard} (${data.switching})</span>
          </div>
          <div class="journey-box">
            <span class="box-label">Typical Data Rate</span>
            <span class="box-value">${data.typicalDataRate}</span>
          </div>
          <div class="journey-box">
            <span class="box-label">Average Latency</span>
            <span class="box-value">${data.latency}</span>
          </div>
          <div class="journey-box">
            <span class="box-label">Multiple Access</span>
            <span class="box-value">${data.multipleAccess}</span>
          </div>
        </div>

        <div class="journey-highlight-box">
          <div class="highlight-title"><i class="fa-solid fa-award"></i> Major Architectural Innovation</div>
          <p>${data.improvements}</p>
        </div>

        <div class="journey-lists-row">
          <div class="journey-col">
            <h4 class="col-title success"><i class="fa-solid fa-circle-check"></i> Key Advantages</h4>
            <ul>
              ${data.advantages.slice(0, 3).map(a => `<li>${a}</li>`).join('')}
            </ul>
          </div>
          <div class="journey-col">
            <h4 class="col-title danger"><i class="fa-solid fa-circle-exclamation"></i> Limitations</h4>
            <ul>
              ${data.limitations.slice(0, 3).map(l => `<li>${l}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    `;

    if (this.voiceEnabled) {
      this.speakCurrentStep();
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.journeyTour = new JourneyTour();
});
