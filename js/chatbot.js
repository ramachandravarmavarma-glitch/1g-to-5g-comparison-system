/**
 * 1G to 5G Comparison System - AI-Based 5G Network Assistant
 * Educational local knowledge-based conversational assistant
 */

class NetworkAssistant {
  constructor() {
    this.messages = [];
    this.initElements();
    this.bindEvents();
    this.addBotMessage(
      "Hello! I am your <strong>AI Wireless Network Assistant</strong>. Ask me anything about 1G to 5G evolution, fading channels, Shannon's capacity limit, MIMO beamforming, URLLC, or network slicing!"
    );
  }

  initElements() {
    this.chatBody = document.getElementById('chat-messages');
    this.input = document.getElementById('chat-input');
    this.sendBtn = document.getElementById('chat-send-btn');
    this.chips = document.querySelectorAll('.chat-chip');
  }

  bindEvents() {
    if (this.sendBtn) {
      this.sendBtn.addEventListener('click', () => this.handleSend());
    }
    if (this.input) {
      this.input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') this.handleSend();
      });
    }
    this.chips.forEach(chip => {
      chip.addEventListener('click', (e) => {
        const text = e.target.textContent.replace(/^[✨💡🚀❓]\s*/, '');
        this.input.value = text;
        this.handleSend();
      });
    });
  }

  handleSend() {
    const query = this.input.value.trim();
    if (!query) return;

    this.addUserMessage(query);
    this.input.value = '';

    // Simulate smart thinking delay
    setTimeout(() => {
      const response = this.generateResponse(query);
      this.addBotMessage(response);
    }, 400);
  }

  addUserMessage(text) {
    const el = document.createElement('div');
    el.className = 'chat-bubble user-msg';
    el.innerHTML = `<div class="bubble-content">${this.escapeHtml(text)}</div>`;
    this.chatBody.appendChild(el);
    this.chatBody.scrollTop = this.chatBody.scrollHeight;
  }

  addBotMessage(html) {
    const el = document.createElement('div');
    el.className = 'chat-bubble bot-msg';
    el.innerHTML = `
      <div class="bot-avatar"><i class="fa-solid fa-robot"></i></div>
      <div class="bubble-content">${html}</div>
    `;
    this.chatBody.appendChild(el);
    this.chatBody.scrollTop = this.chatBody.scrollHeight;
  }

  escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  generateResponse(rawQuery) {
    const q = rawQuery.toLowerCase();

    // 1G
    if (q.includes('1g') || q.includes('first generation') || q.includes('amps')) {
      return `<strong>1G (First Generation):</strong> Introduced in the early 1980s based on analog Frequency Modulation (FM) for voice. Its defining innovation was the <em>cellular concept</em> and frequency reuse. However, it had 0 digital encryption, 0 mobile data capability, and was easily eavesdropped using simple radio scanners.`;
    }

    // 2G
    if (q.includes('2g') || q.includes('gsm') || q.includes('sms') || q.includes('second generation')) {
      return `<strong>2G (Second Generation):</strong> Rolled out in 1991, converting networks from analog to digital. It introduced <strong>SIM cards</strong>, digital voice clarity, <strong>SMS (160-char text)</strong>, and basic packet data (GPRS 2.5G up to 64 kbps, EDGE 2.75G up to 384 kbps) using TDMA and CDMA multiplexing.`;
    }

    // 3G
    if (q.includes('3g') || q.includes('umts') || q.includes('wcdma') || q.includes('hspa')) {
      return `<strong>3G (Third Generation):</strong> Commercialized around 2001 using 5 MHz WCDMA. It brought genuine mobile broadband (up to 42 Mbps via HSPA+), enabling web browsing, smartphone app stores, video calling, and GPS mapping.`;
    }

    // 4G
    if (q.includes('4g') || q.includes('lte') || q.includes('volte') || q.includes('ofdma')) {
      return `<strong>4G (Fourth Generation - LTE):</strong> Launched around 2010. It eliminated circuit switching entirely, creating a pure <strong>All-IP Flat Network (EPC)</strong>. Using OFDMA and MIMO, it delivers 20-50 Mbps typical speeds with ~30ms latency, enabling HD 4K video streaming, online gaming, and VoLTE HD calls.`;
    }

    // 5G & Pillars
    if (q.includes('5g') || q.includes('new radio') || q.includes('nr')) {
      if (q.includes('pillar') || q.includes('embb') || q.includes('urllc') || q.includes('mmtc')) {
        return `<strong>5G's Three IMT-2020 Pillars:</strong><br>
        1. <strong>eMBB (Enhanced Mobile Broadband):</strong> Up to 10-20 Gbps peak for 8K VR and dense streaming.<br>
        2. <strong>URLLC (Ultra-Reliable Low-Latency Communication):</strong> &lt;1 ms air latency with 99.999% reliability for self-driving cars & telesurgery.<br>
        3. <strong>mMTC (Massive Machine-Type Communication):</strong> Supports 1,000,000 IoT sensors per km² with 10-year battery life.`;
      }
      return `<strong>5G (Fifth Generation):</strong> The current frontier operating across Sub-1GHz, Mid-band (3.5 GHz), and mmWave (24-40 GHz). It features <strong>Network Slicing</strong>, <strong>Massive MIMO (64T64R)</strong>, <strong>3D Beamforming</strong>, and <strong>Multi-Access Edge Computing (MEC)</strong> to connect not just phones, but autonomous machines and critical industries.`;
    }

    // Fading
    if (q.includes('fading') || q.includes('multipath') || q.includes('rayleigh') || q.includes('rician')) {
      return `<strong>Multipath Fading:</strong> Occurs when radio waves bounce off obstacles (reflection, diffraction, scattering) and arrive at the receiver via multiple paths with different phases. 
      <br>• <strong>Rayleigh Fading:</strong> Assumes no direct Line-of-Sight (NLOS).
      <br>• <strong>Rician Fading:</strong> Used when a strong direct Line-of-Sight (LOS) path exists alongside multipath scatterers.`;
    }

    // Noise & SNR
    if (q.includes('noise') || q.includes('snr') || q.includes('interference') || q.includes('awgn')) {
      return `<strong>Noise vs Interference:</strong>
      <br>• <strong>AWGN Thermal Noise:</strong> Inescapable physical noise generated by random electron motion in conductors (N = k·T·B).
      <br>• <strong>Co-Channel Interference:</strong> Unwanted signals from other base stations operating on the same frequency.
      <br>• <strong>SNR Formula:</strong> <code>SNR(dB) = 10 · log₁₀(P_signal / P_noise)</code>. Higher SNR yields higher Shannon channel capacity!`;
    }

    // Antennas & Beamforming
    if (q.includes('antenna') || q.includes('beamforming') || q.includes('mimo')) {
      return `<strong>Beamforming & Massive MIMO:</strong>
      <br>Traditional antennas broadcast radio waves equally in wide patterns, wasting energy. Massive MIMO antenna arrays (e.g. 64 transmitters / 64 receivers) adjust phase shifts across elements to constructively combine waves into <strong>narrow directed spatial beams</strong> targeted directly at active user terminals!`;
    }

    // Spectrum & Wavelength
    if (q.includes('spectrum') || q.includes('frequency') || q.includes('wavelength') || q.includes('formula')) {
      return `<strong>Electromagnetic Wave Relationship:</strong>
      <br><code>λ = c / f</code> where c ≈ 3.00 × 10⁸ m/s.
      <br>• As frequency rises (e.g. 28 GHz mmWave), wavelength shrinks (λ ≈ 10.7 mm).
      <br>• <strong>Trade-off:</strong> Higher frequencies offer massive bandwidth (multi-gigabit speed), but suffer extreme path loss and cannot penetrate solid walls.`;
    }

    // Network Slicing
    if (q.includes('slicing') || q.includes('slice')) {
      return `<strong>Network Slicing:</strong>
      <br>Using Software-Defined Networking (SDN) and Network Functions Virtualization (NFV), 5G carves multiple independent, isolated virtual networks atop one shared physical network. For example: an Autonomous Vehicle slice gets guaranteed 1ms latency, while an IoT Smart Meter slice gets ultra-low bandwidth with high density.`;
    }

    // AI in Wireless
    if (q.includes('ai') || q.includes('machine learning') || q.includes('optimization')) {
      return `<strong>AI in Wireless Networks:</strong>
      <br>Modern networks leverage Deep Reinforcement Learning (DRL) and neural networks for:
      <br>1. <strong>Predictive Beam Tracking:</strong> Pre-steering beams to fast-moving cars.
      <br>2. <strong>Intelligent Radio Resource Management:</strong> Allocating subcarriers in microsecond timescales.
      <br>3. <strong>Cognitive Dynamic Spectrum Access:</strong> Sensing idle spectrum holes for secondary users.
      <br>4. <strong>Green Telecom:</strong> Putting power amplifiers into deep micro-sleep during low traffic.`;
    }

    // Team info
    if (q.includes('team') || q.includes('prn') || q.includes('author') || q.includes('student')) {
      return `<strong>Project Team (TE-AIML-D-01):</strong><br>
      • ALUR PRANIL REDDY — PRN: 250105232019<br>
      • KOMMANABOINA RAMA SWAMY — PRN: 240105131203<br>
      • S V P K H RAMA CHANDRA VARMA — PRN: 240105131187<br>
      • CHUNDRU HEMANTH — PRN: 240105231340<br>
      Department of Artificial Intelligence & Machine Learning, Sandip University.`;
    }

    // Fallback default
    return `That's an interesting wireless question! You can ask about:
    <br>• <strong>Generations:</strong> "How did 2G introduce SMS?", "What makes 5G faster than 4G?"
    <br>• <strong>RF Physics:</strong> "Explain Free Space Path Loss", "What is Rayleigh fading?"
    <br>• <strong>5G Features:</strong> "Explain URLLC and mMTC", "What is 5G Network Slicing?"
    <br>• <strong>Calculators:</strong> Check out the FSPL or λ = c/f calculators in the Simulators tab!`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.networkAssistant = new NetworkAssistant();
});
