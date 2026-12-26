/**
 * 1G to 5G Comparison System - Wireless Calculators Module
 * Free-Space Path Loss (FSPL) and Radio Frequency / Wavelength (λ = c/f)
 */

class WirelessCalculators {
  constructor() {
    this.c = 299792458; // Speed of light in m/s
    this.initFSPL();
    this.initRF();
  }

  // --- 1. FREE-SPACE PATH LOSS CALCULATOR ---
  initFSPL() {
    const freqInput = document.getElementById('fspl-freq');
    const freqUnit = document.getElementById('fspl-freq-unit');
    const distInput = document.getElementById('fspl-dist');
    const distUnit = document.getElementById('fspl-dist-unit');
    const txPowerInput = document.getElementById('fspl-tx-power');
    const txGainInput = document.getElementById('fspl-tx-gain');
    const rxGainInput = document.getElementById('fspl-rx-gain');
    const calcBtn = document.getElementById('fspl-calc-btn');

    if (!calcBtn) return;

    const calculate = () => {
      let fVal = parseFloat(freqInput.value) || 1800;
      let fUnit = freqUnit.value;
      let dVal = parseFloat(distInput.value) || 1;
      let dUnit = distUnit.value;
      let pt = parseFloat(txPowerInput ? txPowerInput.value : 43) || 43; // dBm (e.g. 20W = 43 dBm)
      let gt = parseFloat(txGainInput ? txGainInput.value : 15) || 15; // dBi
      let gr = parseFloat(rxGainInput ? rxGainInput.value : 0) || 0; // dBi

      // Convert frequency to Hz and MHz
      let fHz = fVal;
      if (fUnit === 'kHz') fHz *= 1e3;
      else if (fUnit === 'MHz') fHz *= 1e6;
      else if (fUnit === 'GHz') fHz *= 1e9;
      let fMHz = fHz / 1e6;

      // Convert distance to meters and km
      let dMeters = dVal;
      if (dUnit === 'km') dMeters *= 1000;
      else if (dUnit === 'miles') dMeters *= 1609.34;
      let dKm = dMeters / 1000;

      if (dMeters <= 0 || fHz <= 0) {
        alert("Please enter valid positive numbers for frequency and distance.");
        return;
      }

      // Exact FSPL calculation
      // FSPL(dB) = 20*log10(d) + 20*log10(f) + 20*log10(4*pi/c)
      // Const 20*log10(4*pi / 299792458) = 20 * (-7.37768) = -147.5522
      // Standard engineering formula: FSPL(dB) = 32.44 + 20*log10(d_km) + 20*log10(f_MHz)
      const termD = 20 * Math.log10(dKm);
      const termF = 20 * Math.log10(fMHz);
      const fsplDb = 32.44 + termD + termF;

      // Received Power Pr = Pt + Gt + Gr - FSPL
      const prDbm = pt + gt + gr - fsplDb;
      const prWatts = Math.pow(10, (prDbm - 30) / 10);

      // Update Display
      document.getElementById('fspl-result-value').textContent = fsplDb.toFixed(2) + " dB";
      document.getElementById('fspl-pr-value').textContent = prDbm.toFixed(2) + " dBm";
      document.getElementById('fspl-pr-watts').textContent = prWatts < 1e-6 
        ? (prWatts * 1e9).toFixed(3) + " nW" 
        : (prWatts * 1e6).toFixed(3) + " µW";

      // Step-by-step breakdown HTML
      const stepsContainer = document.getElementById('fspl-step-breakdown');
      if (stepsContainer) {
        stepsContainer.innerHTML = `
          <div class="math-step">
            <span class="step-badge">Step 1</span>
            <strong>Standardized Inputs:</strong>
            <code>Frequency f = ${fMHz.toFixed(2)} MHz</code> (${(fHz/1e9).toFixed(4)} GHz), 
            <code>Distance d = ${dKm.toFixed(3)} km</code> (${dMeters.toFixed(1)} meters)
          </div>
          <div class="math-step">
            <span class="step-badge">Step 2</span>
            <strong>General Friis Formula:</strong>
            <code>FSPL (dB) = 20 · log₁₀(d) + 20 · log₁₀(f) + 20 · log₁₀(4π / c)</code>
          </div>
          <div class="math-step">
            <span class="step-badge">Step 3</span>
            <strong>Practical RF Engineering Formula:</strong>
            <code>FSPL (dB) = 32.44 + 20 · log₁₀(d_km) + 20 · log₁₀(f_MHz)</code>
          </div>
          <div class="math-step">
            <span class="step-badge">Step 4</span>
            <strong>Intermediate Logarithmic Terms:</strong>
            <code>20 · log₁₀(${dKm.toFixed(3)}) = ${termD.toFixed(3)} dB</code><br>
            <code>20 · log₁₀(${fMHz.toFixed(2)}) = ${termF.toFixed(3)} dB</code>
          </div>
          <div class="math-step">
            <span class="step-badge">Step 5</span>
            <strong>Final Free-Space Path Loss:</strong>
            <code>FSPL = 32.44 + (${termD.toFixed(3)}) + (${termF.toFixed(3)}) = <strong>${fsplDb.toFixed(2)} dB</strong></code>
          </div>
          <div class="math-step">
            <span class="step-badge">Step 6</span>
            <strong>Link Budget Received Signal Strength:</strong>
            <code>P_rx = P_tx (${pt} dBm) + G_tx (${gt} dBi) + G_rx (${gr} dBi) - FSPL (${fsplDb.toFixed(2)} dB) = <strong>${prDbm.toFixed(2)} dBm</strong></code>
          </div>
        `;
      }

      this.renderFSPLChart(fMHz);
    };

    calcBtn.addEventListener('click', calculate);
    // Auto-calculate on initial load
    setTimeout(calculate, 200);

    // Preset buttons
    document.querySelectorAll('.fspl-preset-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const freq = e.target.getAttribute('data-freq');
        const unit = e.target.getAttribute('data-unit') || 'MHz';
        freqInput.value = freq;
        freqUnit.value = unit;
        calculate();
      });
    });
  }

  renderFSPLChart(fMHz) {
    const canvas = document.getElementById('fspl-chart-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width = canvas.parentElement.clientWidth || 600;
    const height = canvas.height = 260;

    // Distances from 0.1 km to 10 km
    const dPoints = [];
    const fsplPoints = [];
    for (let d = 0.1; d <= 10; d += 0.2) {
      dPoints.push(d);
      fsplPoints.push(32.44 + 20 * Math.log10(d) + 20 * Math.log10(fMHz));
    }

    const minFspl = Math.floor(fsplPoints[0] - 5);
    const maxFspl = Math.ceil(fsplPoints[fsplPoints.length - 1] + 5);

    ctx.clearRect(0, 0, width, height);

    const padLeft = 55;
    const padBottom = 35;
    const padTop = 25;
    const padRight = 25;
    const chartW = width - padLeft - padRight;
    const chartH = height - padTop - padBottom;

    // Grid lines & labels
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px Inter, sans-serif';
    ctx.lineWidth = 1;

    // Y Axis (dB)
    const ySteps = 5;
    for (let i = 0; i <= ySteps; i++) {
      const yVal = minFspl + (maxFspl - minFspl) * (i / ySteps);
      const yPos = padTop + chartH - (i / ySteps) * chartH;
      ctx.beginPath();
      ctx.moveTo(padLeft, yPos);
      ctx.lineTo(width - padRight, yPos);
      ctx.stroke();
      ctx.fillText(yVal.toFixed(0) + " dB", 10, yPos + 4);
    }

    // X Axis (km)
    for (let d = 1; d <= 10; d += 2) {
      const xPos = padLeft + ((d - 0.1) / (10 - 0.1)) * chartW;
      ctx.beginPath();
      ctx.moveTo(xPos, padTop);
      ctx.lineTo(xPos, padTop + chartH);
      ctx.stroke();
      ctx.fillText(d + " km", xPos - 12, height - 12);
    }

    // Curve
    ctx.beginPath();
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 3;

    for (let i = 0; i < dPoints.length; i++) {
      const d = dPoints[i];
      const fspl = fsplPoints[i];
      const x = padLeft + ((d - 0.1) / (10 - 0.1)) * chartW;
      const y = padTop + chartH - ((fspl - minFspl) / (maxFspl - minFspl)) * chartH;

      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Fill area under curve
    ctx.lineTo(padLeft + chartW, padTop + chartH);
    ctx.lineTo(padLeft, padTop + chartH);
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, padTop, 0, padTop + chartH);
    grad.addColorStop(0, 'rgba(6, 182, 212, 0.25)');
    grad.addColorStop(1, 'rgba(6, 182, 212, 0.0)');
    ctx.fillStyle = grad;
    ctx.fill();

    // Chart title
    ctx.fillStyle = '#38bdf8';
    ctx.font = '600 12px Inter, sans-serif';
    ctx.fillText(`Path Loss vs Distance for f = ${fMHz.toFixed(0)} MHz`, padLeft + 10, padTop + 15);
  }

  // --- 2. RADIO FREQUENCY / WAVELENGTH CALCULATOR (λ = c / f) ---
  initRF() {
    const modeSelect = document.getElementById('rf-calc-mode');
    const inputVal = document.getElementById('rf-input-val');
    const inputUnit = document.getElementById('rf-input-unit');
    const calcBtn = document.getElementById('rf-calc-btn');

    if (!calcBtn) return;

    const updateUnitOptions = () => {
      const mode = modeSelect.value;
      inputUnit.innerHTML = '';
      if (mode === 'f_to_lambda') {
        const units = [
          { val: 'Hz', label: 'Hertz (Hz)' },
          { val: 'kHz', label: 'Kilohertz (kHz - 10³)' },
          { val: 'MHz', label: 'Megahertz (MHz - 10⁶)', selected: true },
          { val: 'GHz', label: 'Gigahertz (GHz - 10⁹)' },
          { val: 'THz', label: 'Terahertz (THz - 10¹²)' }
        ];
        units.forEach(u => {
          const opt = document.createElement('option');
          opt.value = u.val;
          opt.textContent = u.label;
          if (u.selected) opt.selected = true;
          inputUnit.appendChild(opt);
        });
        document.getElementById('rf-input-label').textContent = "Enter Frequency (f):";
      } else {
        const units = [
          { val: 'm', label: 'Meters (m)', selected: true },
          { val: 'cm', label: 'Centimeters (cm - 10⁻²)' },
          { val: 'mm', label: 'Millimeters (mm - 10⁻³)' },
          { val: 'um', label: 'Micrometers (µm - 10⁻⁶)' },
          { val: 'km', label: 'Kilometers (km - 10³)' }
        ];
        units.forEach(u => {
          const opt = document.createElement('option');
          opt.value = u.val;
          opt.textContent = u.label;
          if (u.selected) opt.selected = true;
          inputUnit.appendChild(opt);
        });
        document.getElementById('rf-input-label').textContent = "Enter Wavelength (λ):";
      }
    };

    modeSelect.addEventListener('change', updateUnitOptions);
    updateUnitOptions();

    const calculate = () => {
      const mode = modeSelect.value;
      const rawVal = parseFloat(inputVal.value);
      const unit = inputUnit.value;

      if (isNaN(rawVal) || rawVal <= 0) {
        alert("Please enter a positive numeric value.");
        return;
      }

      let lambdaMeters = 0;
      let freqHz = 0;

      if (mode === 'f_to_lambda') {
        freqHz = rawVal;
        if (unit === 'kHz') freqHz *= 1e3;
        else if (unit === 'MHz') freqHz *= 1e6;
        else if (unit === 'GHz') freqHz *= 1e9;
        else if (unit === 'THz') freqHz *= 1e12;

        lambdaMeters = this.c / freqHz;
      } else {
        lambdaMeters = rawVal;
        if (unit === 'cm') lambdaMeters /= 100;
        else if (unit === 'mm') lambdaMeters /= 1000;
        else if (unit === 'um') lambdaMeters /= 1e6;
        else if (unit === 'km') lambdaMeters *= 1000;

        freqHz = this.c / lambdaMeters;
      }

      // Format Wavelength outputs
      let lambdaText = "";
      if (lambdaMeters >= 1000) lambdaText = (lambdaMeters / 1000).toFixed(3) + " km";
      else if (lambdaMeters >= 1) lambdaText = lambdaMeters.toFixed(4) + " m";
      else if (lambdaMeters >= 0.01) lambdaText = (lambdaMeters * 100).toFixed(3) + " cm";
      else if (lambdaMeters >= 1e-3) lambdaText = (lambdaMeters * 1000).toFixed(3) + " mm";
      else lambdaText = (lambdaMeters * 1e6).toFixed(3) + " µm";

      // Format Frequency outputs
      let freqText = "";
      if (freqHz >= 1e12) freqText = (freqHz / 1e12).toFixed(4) + " THz";
      else if (freqHz >= 1e9) freqText = (freqHz / 1e9).toFixed(4) + " GHz";
      else if (freqHz >= 1e6) freqText = (freqHz / 1e6).toFixed(4) + " MHz";
      else if (freqHz >= 1e3) freqText = (freqHz / 1e3).toFixed(3) + " kHz";
      else freqText = freqHz.toFixed(1) + " Hz";

      // Spectrum Classification
      let spectrumBand = "";
      let antennaSizeQuarter = lambdaMeters / 4;
      let antennaText = antennaSizeQuarter >= 1 
        ? antennaSizeQuarter.toFixed(3) + " m" 
        : (antennaSizeQuarter * 100 >= 1 
          ? (antennaSizeQuarter * 100).toFixed(2) + " cm" 
          : (antennaSizeQuarter * 1000).toFixed(2) + " mm");

      if (freqHz < 3e5) spectrumBand = "VLF / LF (Low Frequency)";
      else if (freqHz < 3e6) spectrumBand = "MF (Medium Frequency - AM Radio)";
      else if (freqHz < 3e7) spectrumBand = "HF (High Frequency - Shortwave)";
      else if (freqHz < 3e8) spectrumBand = "VHF (Very High Frequency - FM/TV/1G)";
      else if (freqHz < 3e9) spectrumBand = "UHF (Ultra High Frequency - 2G/3G/4G/5G Sub-3GHz)";
      else if (freqHz < 3e10) spectrumBand = "SHF (Super High Frequency - 5G C-Band / Wi-Fi / Sat)";
      else if (freqHz < 3e11) spectrumBand = "EHF (Extremely High Frequency - 5G mmWave 24-40 GHz)";
      else spectrumBand = "THz (Sub-Terahertz / Optical)";

      // Update Result Elements
      document.getElementById('rf-lambda-result').textContent = lambdaText;
      document.getElementById('rf-freq-result').textContent = freqText;
      document.getElementById('rf-antenna-size').textContent = antennaText + " (λ/4 dipole)";
      document.getElementById('rf-band-badge').textContent = spectrumBand;

      // Mathematical Step-by-Step
      const breakdownEl = document.getElementById('rf-step-breakdown');
      if (breakdownEl) {
        breakdownEl.innerHTML = `
          <div class="math-step">
            <span class="step-badge">Constant</span>
            <strong>Speed of Light in Vacuum (c):</strong>
            <code>c = 299,792,458 m/s ≈ 3.00 × 10⁸ m/s</code>
          </div>
          <div class="math-step">
            <span class="step-badge">Formula</span>
            <strong>Fundamental Relationship:</strong>
            <code>c = f · λ &nbsp;⟹&nbsp; λ = c / f &nbsp;⟺&nbsp; f = c / λ</code>
          </div>
          <div class="math-step">
            <span class="step-badge">Substitution</span>
            <strong>Calculation:</strong>
            <code>λ = (${this.c.toLocaleString()} m/s) / (${freqHz.toExponential(4)} Hz)</code>
          </div>
          <div class="math-step">
            <span class="step-badge">Result</span>
            <strong>Free-Space Wavelength:</strong>
            <code>λ = <strong>${lambdaMeters.toFixed(6)} meters (${lambdaText})</strong></code>
          </div>
          <div class="math-step">
            <span class="step-badge">Antenna Engineering</span>
            <strong>Quarter-Wave Monopole (λ/4):</strong>
            <code>L = λ / 4 = ${lambdaMeters.toFixed(5)} / 4 = <strong>${antennaText}</strong></code>
            <small style="display:block;margin-top:4px;color:#94a3b8;">This is why 1G/2G phones needed long external antennas (~8 cm), while 5G mmWave antennas are microscopic (~2.5 mm) and integrated in arrays!</small>
          </div>
        `;
      }
    };

    calcBtn.addEventListener('click', calculate);
    setTimeout(calculate, 300);

    // Preset buttons
    document.querySelectorAll('.rf-preset-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        modeSelect.value = 'f_to_lambda';
        updateUnitOptions();
        const f = e.target.getAttribute('data-val');
        const u = e.target.getAttribute('data-unit') || 'MHz';
        inputVal.value = f;
        inputUnit.value = u;
        calculate();
      });
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.wirelessCalculators = new WirelessCalculators();
});
