/**
 * 1G to 5G Comparison System - Interactive Simulators Engine
 * Canvas-based physical, architectural, and educational simulators
 */

class WirelessSimulators {
  constructor() {
    this.animationFrames = {};
    this.initHeroAnimation();
    this.initHexCellSimulator();
    this.initSmsSimulator();
    this.initVideoCallSimulator();
    this.initDownloadRace();
    this.init5gEcosystem();
    this.initDataRateChart();
    this.initLatencyReaction();
    this.initSpectrumVisualizer();
    this.initSignalFlow();
    this.initWavePropagation();
    this.initFadingSimulator();
    this.initNoiseAnalyzer();
    this.initAntennaVisualizer();
    this.initCoverageMap();
    this.initSignalStrengthRail();
    this.initWifiAnalyzer();
    this.initBluetoothDemo();
    this.initZigbeeMesh();
    this.initSatelliteDemo();
    this.initMLClassifier();
    this.initAINetworkOpt();
    this.initIntelligentSpectrum();
    this.initAIDenoising();
    this.initSmartHetNet();
  }

  // --- 1. HERO CELLULAR TOWER ANIMATION ---
  initHeroAnimation() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width, height;

    const resize = () => {
      width = canvas.width = canvas.parentElement.clientWidth || 800;
      height = canvas.height = canvas.parentElement.clientHeight || 450;
    };
    window.addEventListener('resize', resize);
    resize();

    let waves = [];
    let particles = [];
    const towerX = () => width * 0.5;
    const towerY = () => height * 0.45;

    // Initialize network nodes
    const nodeCount = 12;
    for (let i = 0; i < nodeCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        radius: 3 + Math.random() * 3,
        gen: ['1G', '2G', '3G', '4G', '5G'][Math.floor(Math.random() * 5)]
      });
    }

    let waveTimer = 0;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Radiating waves from tower
      waveTimer++;
      if (waveTimer % 40 === 0) {
        waves.push({ r: 10, alpha: 0.8, maxR: Math.max(width, height) * 0.7 });
      }

      ctx.save();
      for (let i = waves.length - 1; i >= 0; i--) {
        const w = waves[i];
        w.r += 1.8;
        w.alpha -= 0.0035;

        if (w.alpha <= 0 || w.r >= w.maxR) {
          waves.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(towerX(), towerY() - 30, w.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(6, 182, 212, ${w.alpha * 0.6})`;
        ctx.lineWidth = 1.8;
        ctx.stroke();

        // 5G beam accents
        ctx.beginPath();
        ctx.arc(towerX(), towerY() - 30, w.r * 0.6, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(168, 85, 247, ${w.alpha * 0.4})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.restore();

      // Draw cellular tower graphic
      const tx = towerX();
      const ty = towerY();

      // Tower lattice legs
      ctx.save();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;

      ctx.beginPath();
      ctx.moveTo(tx - 35, ty + 90);
      ctx.lineTo(tx, ty - 40);
      ctx.lineTo(tx + 35, ty + 90);
      ctx.stroke();

      // Horizontal braces
      ctx.lineWidth = 1.2;
      for (let y = ty - 10; y < ty + 80; y += 18) {
        const span = ((y - (ty - 40)) / 130) * 35;
        ctx.beginPath();
        ctx.moveTo(tx - span, y);
        ctx.lineTo(tx + span, y);
        ctx.stroke();

        // Cross truss
        if (y + 18 < ty + 90) {
          const nextSpan = ((y + 18 - (ty - 40)) / 130) * 35;
          ctx.beginPath();
          ctx.moveTo(tx - span, y);
          ctx.lineTo(tx + nextSpan, y + 18);
          ctx.moveTo(tx + span, y);
          ctx.lineTo(tx - nextSpan, y + 18);
          ctx.stroke();
        }
      }

      // Antenna mast & flashing beacon
      ctx.beginPath();
      ctx.moveTo(tx, ty - 40);
      ctx.lineTo(tx, ty - 70);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Pulsing beacon red light
      const beaconGlow = 0.5 + 0.5 * Math.sin(Date.now() / 250);
      ctx.beginPath();
      ctx.arc(tx, ty - 72, 4 + beaconGlow * 3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(239, 68, 68, ${0.4 + beaconGlow * 0.6})`;
      ctx.fill();

      // Antenna panels
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(tx - 18, ty - 50, 6, 20);
      ctx.fillRect(tx + 12, ty - 50, 6, 20);
      ctx.fillRect(tx - 3, ty - 58, 6, 20);
      ctx.restore();

      // Draw mobile particles and connection links
      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 20 || p.x > width - 20) p.vx *= -1;
        if (p.y < 20 || p.y > height - 20) p.vy *= -1;

        // Draw line to tower if in range
        const dist = Math.hypot(p.x - tx, p.y - ty);
        if (dist < 320) {
          ctx.beginPath();
          ctx.moveTo(tx, ty - 40);
          ctx.lineTo(p.x, p.y);
          const linkAlpha = (1 - dist / 320) * 0.35;
          ctx.strokeStyle = `rgba(14, 165, 233, ${linkAlpha})`;
          ctx.setLineDash([3, 4]);
          ctx.stroke();
          ctx.setLineDash([]);
        }

        // Particle dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.gen === '5G' ? '#10b981' : (p.gen === '4G' ? '#06b6d4' : '#a855f7');
        ctx.fill();

        // Node label
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '10px Inter, sans-serif';
        ctx.fillText(p.gen, p.x + 6, p.y + 3);
      });

      this.animationFrames['hero'] = requestAnimationFrame(animate);
    };

    animate();
  }

  // --- 2. 1G CELLULAR CONCEPT & HEXAGONAL CLUSTER SIMULATOR ---
  initHexCellSimulator() {
    const canvas = document.getElementById('hex-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width = 560;
    const height = canvas.height = 360;

    let clusterSize = 7; // Standard N=7 frequency reuse
    const r = 38; // Hexagon radius
    const h = r * Math.sqrt(3);

    // Hexagon drawing helper
    const drawHex = (cx, cy, radius, label, color, isHighlight = false) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i;
        const x = cx + radius * Math.cos(angle);
        const y = cy + radius * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();

      ctx.fillStyle = color;
      ctx.fill();
      ctx.lineWidth = isHighlight ? 2.5 : 1.2;
      ctx.strokeStyle = isHighlight ? '#00f0ff' : 'rgba(255, 255, 255, 0.2)';
      ctx.stroke();

      // Cell Tower icon & Frequency Group Label
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 12px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(label, cx, cy + 4);

      // Tower dot
      ctx.beginPath();
      ctx.arc(cx, cy - 14, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#38bdf8';
      ctx.fill();
    };

    // 19-cell cellular grid layout
    const cellColors = [
      'rgba(239, 68, 68, 0.25)',  // Freq A (Red)
      'rgba(249, 115, 22, 0.25)', // Freq B (Orange)
      'rgba(234, 179, 8, 0.25)',  // Freq C (Yellow)
      'rgba(34, 197, 94, 0.25)',  // Freq D (Green)
      'rgba(6, 182, 212, 0.25)',  // Freq E (Cyan)
      'rgba(59, 130, 246, 0.25)', // Freq F (Blue)
      'rgba(168, 85, 247, 0.25)'  // Freq G (Purple)
    ];

    const freqLabels = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];

    // Moving mobile phone for handoff simulation
    let phoneT = 0;
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      const originX = width / 2;
      const originY = height / 2;

      // Hexagon coordinates relative to center (q, r axial)
      const hexCoords = [
        { q: 0, r: 0, f: 0 },
        { q: 1, r: -1, f: 1 }, { q: 1, r: 0, f: 2 }, { q: 0, r: 1, f: 3 },
        { q: -1, r: 1, f: 4 }, { q: -1, r: 0, f: 5 }, { q: 0, r: -1, f: 6 },
        // Outer ring (frequency reuse demonstration)
        { q: 2, r: -2, f: 0 }, { q: 2, r: -1, f: 1 }, { q: 2, r: 0, f: 2 },
        { q: 1, r: 1, f: 3 },  { q: 0, r: 2, f: 4 },  { q: -1, r: 2, f: 5 },
        { q: -2, r: 2, f: 0 }, { q: -2, r: 1, f: 1 }, { q: -2, r: 0, f: 2 },
        { q: -1, r: -1, f: 3 },{ q: 0, r: -2, f: 4 }, { q: 1, r: -2, f: 5 }
      ];

      hexCoords.forEach(c => {
        const cx = originX + r * (3/2 * c.q);
        const cy = originY + r * (Math.sqrt(3)/2 * c.q + Math.sqrt(3) * c.r);
        const isCoChannelA = (c.f === 0);
        drawHex(cx, cy, r - 2, `F${freqLabels[c.f]}`, cellColors[c.f], isCoChannelA);
      });

      // Mobile car moving from Cell A to Cell B (Handoff visualization)
      phoneT += 0.008;
      const startX = originX - 30;
      const startY = originY;
      const endX = originX + 55;
      const endY = originY - 30;

      const progress = (Math.sin(phoneT) + 1) / 2;
      const carX = startX + (endX - startX) * progress;
      const carY = startY + (endY - startY) * progress;

      // Signal line to active base station
      const targetBSX = progress < 0.5 ? originX : originX + r * (3/2);
      const targetBSY = progress < 0.5 ? originY : originY + r * (Math.sqrt(3)/2 * 1 - Math.sqrt(3));

      ctx.beginPath();
      ctx.moveTo(carX, carY);
      ctx.lineTo(targetBSX, targetBSY);
      ctx.strokeStyle = progress < 0.5 ? '#ef4444' : '#f97316';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Car dot
      ctx.beginPath();
      ctx.arc(carX, carY, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.strokeStyle = '#00f0ff';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Status annotation
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '11px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(`Active Channel: ${progress < 0.5 ? 'Cell F_A (850.02 MHz)' : 'Cell F_B (850.05 MHz)'}`, 15, 25);
      ctx.fillText(`Handoff State: ${Math.abs(progress - 0.5) < 0.1 ? '⚡ FREQUENCY HANDOFF IN PROGRESS' : 'Connected'}`, 15, 42);

      this.animationFrames['hex'] = requestAnimationFrame(animate);
    };

    animate();
  }

  // --- 3. 2G SMS TRANSMISSION DEMO ---
  initSmsSimulator() {
    const sendBtn = document.getElementById('sms-send-btn');
    const input = document.getElementById('sms-input');
    const log = document.getElementById('sms-log');
    const canvas = document.getElementById('sms-canvas');
    if (!sendBtn || !canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width = 560;
    const height = canvas.height = 200;

    let packet = null;

    const nodes = {
      phoneA: { x: 50, y: 100, label: "Phone A\n(MS)", icon: "📱" },
      btsA:   { x: 170, y: 100, label: "BTS A\n(Base)", icon: "🗼" },
      smsc:   { x: 290, y: 100, label: "SMSC / Core\n(Store & Fwd)", icon: "🏢" },
      btsB:   { x: 410, y: 100, label: "BTS B\n(Base)", icon: "🗼" },
      phoneB: { x: 510, y: 100, label: "Phone B\n(MS)", icon: "📱" }
    };

    const drawTopology = () => {
      ctx.clearRect(0, 0, width, height);

      // Connection lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(nodes.phoneA.x, nodes.phoneA.y);
      ctx.lineTo(nodes.btsA.x, nodes.btsA.y);
      ctx.lineTo(nodes.smsc.x, nodes.smsc.y);
      ctx.lineTo(nodes.btsB.x, nodes.btsB.y);
      ctx.lineTo(nodes.phoneB.x, nodes.phoneB.y);
      ctx.stroke();

      // Nodes
      for (const key in nodes) {
        const n = nodes[key];
        ctx.beginPath();
        ctx.arc(n.x, n.y, 22, 0, Math.PI * 2);
        ctx.fillStyle = '#1e293b';
        ctx.fill();
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.font = '16px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(n.icon, n.x, n.y + 6);

        ctx.font = '10px Inter, sans-serif';
        ctx.fillStyle = '#94a3b8';
        const lines = n.label.split('\n');
        ctx.fillText(lines[0], n.x, n.y + 35);
        if (lines[1]) ctx.fillText(lines[1], n.x, n.y + 47);
      }

      // Moving packet
      if (packet) {
        ctx.beginPath();
        ctx.arc(packet.x, packet.y, 8, 0, Math.PI * 2);
        ctx.fillStyle = '#22c55e';
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 9px Inter, sans-serif';
        ctx.fillText("SMS", packet.x, packet.y - 12);
      }
    };

    drawTopology();

    sendBtn.addEventListener('click', () => {
      const msg = input.value.trim() || "Hello 2G World!";
      log.innerHTML = `<div class="log-entry"><strong>[0.0s]</strong> Sending SMS: "${msg}" (${msg.length}/160 chars 7-bit GSM)</div>`;

      let stage = 0;
      const stages = [
        { from: nodes.phoneA, to: nodes.btsA, desc: "Step 1: Phone A transmits SMS via SDCCH signaling channel to BTS A" },
        { from: nodes.btsA, to: nodes.smsc, desc: "Step 2: BTS forwards packet via BSC to SMSC (Short Message Service Center)" },
        { from: nodes.smsc, to: nodes.btsB, desc: "Step 3: SMSC queries HLR/VLR, locates Phone B and routes to BTS B" },
        { from: nodes.btsB, to: nodes.phoneB, desc: "Step 4: BTS B pages Phone B and delivers SMS over air interface" }
      ];

      let prog = 0;
      const animatePacket = () => {
        if (stage >= stages.length) {
          packet = null;
          drawTopology();
          log.innerHTML += `<div class="log-entry success"><strong>[Success]</strong> Delivered! SMS Delivery Report received back at Phone A.</div>`;
          return;
        }

        const current = stages[stage];
        prog += 0.035;

        packet = {
          x: current.from.x + (current.to.x - current.from.x) * prog,
          y: current.from.y + (current.to.y - current.from.y) * prog
        };

        drawTopology();

        if (prog >= 1) {
          prog = 0;
          log.innerHTML += `<div class="log-entry"><strong>[Step ${stage+1}]</strong> ${current.desc}</div>`;
          log.scrollTop = log.scrollHeight;
          stage++;
        }

        requestAnimationFrame(animatePacket);
      };

      animatePacket();
    });
  }

  // --- 4. 3G VIDEO CALL & PACKET STREAM VISUALIZATION ---
  initVideoCallSimulator() {
    const canvas = document.getElementById('videocall-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width = 560;
    const height = canvas.height = 200;

    let t = 0;
    const animate = () => {
      t += 0.03;
      ctx.clearRect(0, 0, width, height);

      // Two video phones
      const p1 = { x: 70, y: 100 };
      const p2 = { x: 490, y: 100 };

      // Phone 1 Screen
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(p1.x - 40, p1.y - 60, 80, 120);
      ctx.strokeStyle = '#38bdf8';
      ctx.strokeRect(p1.x - 40, p1.y - 60, 80, 120);
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(p1.x - 35, p1.y - 50, 70, 80);
      ctx.fillStyle = '#ffffff';
      ctx.font = '10px Inter';
      ctx.textAlign = 'center';
      ctx.fillText("User 1 (Caller)", p1.x, p1.y + 48);

      // Phone 2 Screen
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(p2.x - 40, p2.y - 60, 80, 120);
      ctx.strokeStyle = '#10b981';
      ctx.strokeRect(p2.x - 40, p2.y - 60, 80, 120);
      ctx.fillStyle = '#059669';
      ctx.fillRect(p2.x - 35, p2.y - 50, 70, 80);
      ctx.fillStyle = '#ffffff';
      ctx.font = '10px Inter';
      ctx.fillText("User 2 (Receiver)", p2.x, p2.y + 48);

      // Center UMTS WCDMA Base Station
      const bs = { x: 280, y: 100 };
      ctx.beginPath();
      ctx.arc(bs.x, bs.y, 24, 0, Math.PI * 2);
      ctx.fillStyle = '#0f172a';
      ctx.fill();
      ctx.strokeStyle = '#eab308';
      ctx.stroke();
      ctx.fillStyle = '#eab308';
      ctx.fillText("NodeB", bs.x, bs.y + 4);
      ctx.font = '9px Inter';
      ctx.fillText("WCDMA 384k", bs.x, bs.y + 36);

      // Stream of packets moving both ways
      const numPackets = 6;
      for (let i = 0; i < numPackets; i++) {
        // Uplink
        const uProg = (t + i / numPackets) % 1;
        const ux = p1.x + 40 + (bs.x - 24 - (p1.x + 40)) * uProg;
        const uy = p1.y - 10 + Math.sin(uProg * Math.PI * 2) * 8;
        ctx.beginPath();
        ctx.arc(ux, uy, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#38bdf8';
        ctx.fill();

        // Downlink
        const dProg = (t + i / numPackets) % 1;
        const dx = bs.x + 24 + (p2.x - 40 - (bs.x + 24)) * dProg;
        const dy = p2.y + 10 + Math.cos(dProg * Math.PI * 2) * 8;
        ctx.beginPath();
        ctx.arc(dx, dy, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#10b981';
        ctx.fill();
      }

      this.animationFrames['videocall'] = requestAnimationFrame(animate);
    };

    animate();
  }

  // --- 5. 3G vs 4G vs 5G DOWNLOAD SPEED RACE ---
  initDownloadRace() {
    const startBtn = document.getElementById('race-start-btn');
    const fileSizeSelect = document.getElementById('race-file-size');
    if (!startBtn) return;

    let running = false;

    startBtn.addEventListener('click', () => {
      if (running) return;
      running = true;
      startBtn.disabled = true;
      startBtn.textContent = "Simulating Download...";

      const fileSizeMB = parseFloat(fileSizeSelect.value) || 1000; // Default 1GB = 1000MB

      // Speeds in MB/s:
      // 3G HSPA: 384 kbps - 4 Mbps ≈ 0.4 MB/s
      // 4G LTE: 35 Mbps ≈ 4.3 MB/s
      // 5G Mid/mmWave: 400 Mbps - 1.5 Gbps ≈ 50 - 150 MB/s
      const speeds = {
        '3g': 0.35,  // MB/s
        '4g': 4.5,   // MB/s
        '5g': 85.0   // MB/s
      };

      let p3g = 0;
      let p4g = 0;
      let p5g = 0;

      const bar3g = document.getElementById('race-bar-3g');
      const bar4g = document.getElementById('race-bar-4g');
      const bar5g = document.getElementById('race-bar-5g');

      const time3g = document.getElementById('race-time-3g');
      const time4g = document.getElementById('race-time-4g');
      const time5g = document.getElementById('race-time-5g');

      // Theoretical time in seconds
      const t3gTotal = fileSizeMB / speeds['3g'];
      const t4gTotal = fileSizeMB / speeds['4g'];
      const t5gTotal = fileSizeMB / speeds['5g'];

      time3g.textContent = `Est: ${(t3gTotal/60).toFixed(1)} mins (${(fileSizeMB/1000).toFixed(1)} GB)`;
      time4g.textContent = `Est: ${t4gTotal < 60 ? t4gTotal.toFixed(1) + 's' : (t4gTotal/60).toFixed(1) + ' mins'}`;
      time5g.textContent = `Est: ${t5gTotal.toFixed(2)}s (Instant!)`;

      let startTime = Date.now();
      const simDurationMs = 5000; // Scale race to 5 visual seconds

      const step = () => {
        const elapsed = (Date.now() - startTime) / 1000;
        const normTime = elapsed / (simDurationMs / 1000);

        // 5G completes very rapidly
        p5g = Math.min(100, (normTime / 0.15) * 100);
        // 4G completes in middle
        p4g = Math.min(100, (normTime / 0.7) * 100);
        // 3G reaches only small portion
        p3g = Math.min(100, (normTime / 3.0) * 100);

        bar5g.style.width = p5g + '%';
        bar4g.style.width = p4g + '%';
        bar3g.style.width = p3g + '%';

        document.getElementById('race-pct-5g').textContent = p5g.toFixed(0) + '%';
        document.getElementById('race-pct-4g').textContent = p4g.toFixed(0) + '%';
        document.getElementById('race-pct-3g').textContent = p3g.toFixed(0) + '%';

        if (normTime < 1.0) {
          requestAnimationFrame(step);
        } else {
          running = false;
          startBtn.disabled = false;
          startBtn.textContent = "Restart Download Race";
        }
      };

      step();
    });
  }

  // --- 6. 5G DYNAMIC ECOSYSTEM CANVAS ---
  init5gEcosystem() {
    const canvas = document.getElementById('ecosystem-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width = 620;
    const height = canvas.height = 380;

    const gNodeB = { x: width / 2, y: height / 2 };

    const sectors = [
      { name: "Autonomous C-V2X", slice: "URLLC (<1ms)", angle: -Math.PI * 0.8, dist: 140, icon: "🚗", color: "#10b981" },
      { name: "Robotic Tele-Surgery", slice: "URLLC (99.999%)", angle: -Math.PI * 0.45, dist: 130, icon: "🏥", color: "#10b981" },
      { name: "Smart Factory AGV", slice: "URLLC / eMBB", angle: -Math.PI * 0.1, dist: 145, icon: "🏭", color: "#06b6d4" },
      { name: "8K Cloud AR/VR", slice: "eMBB (20 Gbps)", angle: Math.PI * 0.25, dist: 135, icon: "🥽", color: "#a855f7" },
      { name: "Smart City Grid", slice: "mMTC (1M/km²)", angle: Math.PI * 0.6, dist: 140, icon: "🏙️", color: "#f59e0b" },
      { name: "IoT Agri Sensors", slice: "mMTC (Low Power)", angle: Math.PI * 0.95, dist: 130, icon: "🌱", color: "#f59e0b" },
      { name: "Connected Homes", slice: "FWA (Gigabit)", angle: -Math.PI * 0.65, dist: 150, icon: "🏡", color: "#38bdf8" }
    ];

    let t = 0;
    const animate = () => {
      t += 0.025;
      ctx.clearRect(0, 0, width, height);

      // Draw gNodeB Center
      ctx.beginPath();
      ctx.arc(gNodeB.x, gNodeB.y, 36, 0, Math.PI * 2);
      ctx.fillStyle = '#0f172a';
      ctx.fill();
      ctx.strokeStyle = '#00f0ff';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Pulsing halo
      const pulse = 36 + Math.sin(t * 3) * 6;
      ctx.beginPath();
      ctx.arc(gNodeB.x, gNodeB.y, pulse, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.3)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 12px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText("5G gNodeB", gNodeB.x, gNodeB.y + 4);

      // Draw beamformed rays and sector endpoints
      sectors.forEach((sec, idx) => {
        const destX = gNodeB.x + Math.cos(sec.angle) * sec.dist;
        const destY = gNodeB.y + Math.sin(sec.angle) * sec.dist;

        // Beamforming RF energy beam (wedge)
        ctx.beginPath();
        ctx.moveTo(gNodeB.x, gNodeB.y);
        ctx.arc(gNodeB.x, gNodeB.y, sec.dist, sec.angle - 0.12, sec.angle + 0.12);
        ctx.closePath();
        ctx.fillStyle = sec.color.replace(')', ', 0.12)').replace('rgb', 'rgba');
        ctx.fill();

        // Main line
        ctx.beginPath();
        ctx.moveTo(gNodeB.x, gNodeB.y);
        ctx.lineTo(destX, destY);
        ctx.strokeStyle = sec.color;
        ctx.lineWidth = 1.8;
        ctx.stroke();

        // Pulsing data packet along beam
        const packetProg = (t + idx * 0.18) % 1;
        const px = gNodeB.x + (destX - gNodeB.x) * packetProg;
        const py = gNodeB.y + (destY - gNodeB.y) * packetProg;
        ctx.beginPath();
        ctx.arc(px, py, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();

        // Endpoint Node Card
        ctx.beginPath();
        ctx.arc(destX, destY, 22, 0, Math.PI * 2);
        ctx.fillStyle = '#1e293b';
        ctx.fill();
        ctx.strokeStyle = sec.color;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.font = '16px Inter';
        ctx.fillText(sec.icon, destX, destY + 6);

        // Labels
        ctx.fillStyle = '#e2e8f0';
        ctx.font = 'bold 10px Inter';
        ctx.fillText(sec.name, destX, destY + 33);
        ctx.fillStyle = sec.color;
        ctx.font = '9px Inter';
        ctx.fillText(sec.slice, destX, destY + 44);
      });

      this.animationFrames['ecosystem'] = requestAnimationFrame(animate);
    };

    animate();
  }

  // --- 7. DATA RATE EVOLUTION CHART (LOGARITHMIC) ---
  initDataRateChart() {
    const canvas = document.getElementById('datarate-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width = 620;
    const height = canvas.height = 320;

    let viewMode = 'typical'; // 'typical' or 'peak'
    const toggleBtn = document.getElementById('datarate-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        viewMode = viewMode === 'typical' ? 'peak' : 'typical';
        toggleBtn.textContent = `Showing: ${viewMode === 'typical' ? 'Typical Rates' : 'Theoretical Peak'}`;
        renderChart();
      });
    }

    const renderChart = () => {
      ctx.clearRect(0, 0, width, height);

      const padLeft = 65;
      const padBottom = 40;
      const padTop = 25;
      const padRight = 20;
      const chartW = width - padLeft - padRight;
      const chartH = height - padTop - padBottom;

      // Logarithmic scaling from 1 kbps (10^0) to 20 Gbps (2*10^7 kbps)
      const minLog = 0; // log10(1 kbps) = 0
      const maxLog = 7.3; // log10(20,000,000 kbps) ≈ 7.3

      const logY = (kbps) => {
        const val = Math.max(1, kbps);
        const logVal = Math.log10(val);
        return padTop + chartH - (logVal / maxLog) * chartH;
      };

      // Y-axis grid lines (Decades)
      const decades = [
        { val: 1, label: "1 kbps" },
        { val: 10, label: "10 kbps" },
        { val: 100, label: "100 kbps" },
        { val: 1000, label: "1 Mbps" },
        { val: 10000, label: "10 Mbps" },
        { val: 100000, label: "100 Mbps" },
        { val: 1000000, label: "1 Gbps" },
        { val: 10000000, label: "10 Gbps" }
      ];

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.fillStyle = '#94a3b8';
      ctx.font = '10px Inter, sans-serif';
      ctx.textAlign = 'right';

      decades.forEach(d => {
        const y = logY(d.val);
        ctx.beginPath();
        ctx.moveTo(padLeft, y);
        ctx.lineTo(width - padRight, y);
        ctx.stroke();
        ctx.fillText(d.label, padLeft - 8, y + 3);
      });

      // Plot bars for each generation
      const items = DATA_RATES_CHART;
      const barWidth = chartW / items.length - 12;

      ctx.textAlign = 'center';

      items.forEach((item, idx) => {
        const x = padLeft + idx * (chartW / items.length) + 6;
        const kbps = viewMode === 'typical' ? item.typicalKbps : item.peakKbps;
        const y = logY(kbps);
        const barH = (padTop + chartH) - y;

        // Gradient bar
        const grad = ctx.createLinearGradient(0, y, 0, y + barH);
        if (item.gen.includes('5G')) {
          grad.addColorStop(0, '#10b981');
          grad.addColorStop(1, '#047857');
        } else if (item.gen.includes('4G')) {
          grad.addColorStop(0, '#06b6d4');
          grad.addColorStop(1, '#0e7490');
        } else if (item.gen.includes('3G')) {
          grad.addColorStop(0, '#eab308');
          grad.addColorStop(1, '#a16207');
        } else if (item.gen.includes('2G')) {
          grad.addColorStop(0, '#f97316');
          grad.addColorStop(1, '#c2410c');
        } else {
          grad.addColorStop(0, '#ef4444');
          grad.addColorStop(1, '#b91c1c');
        }

        ctx.fillStyle = grad;
        ctx.fillRect(x, y, barWidth, barH);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.strokeRect(x, y, barWidth, barH);

        // X Label (Gen & Year)
        ctx.fillStyle = '#cbd5e1';
        ctx.font = 'bold 10px Inter';
        ctx.fillText(item.gen, x + barWidth / 2, height - 22);
        ctx.font = '9px Inter';
        ctx.fillStyle = '#64748b';
        ctx.fillText(item.year, x + barWidth / 2, height - 10);

        // Value on top of bar
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 9px Inter';
        let displayStr = kbps >= 1e6 ? (kbps/1e6).toFixed(1) + "G" : (kbps >= 1e3 ? (kbps/1e3).toFixed(1) + "M" : kbps + "k");
        ctx.fillText(displayStr, x + barWidth / 2, y - 6);
      });
    };

    renderChart();
  }

  // --- 8. LATENCY COMPARISON & VEHICLE BRAKING SIMULATION ---
  initLatencyReaction() {
    const testBtn = document.getElementById('latency-test-btn');
    if (!testBtn) return;

    const car4G = document.getElementById('car-4g');
    const car5G = document.getElementById('car-5g');
    const dist4G = document.getElementById('dist-4g');
    const dist5G = document.getElementById('dist-5g');

    testBtn.addEventListener('click', () => {
      testBtn.disabled = true;
      testBtn.textContent = "Triggering Emergency Hazard...";

      // Reset positions
      car4G.style.transform = 'translateX(0px)';
      car5G.style.transform = 'translateX(0px)';
      dist4G.textContent = "0.00 m";
      dist5G.textContent = "0.00 m";

      setTimeout(() => {
        // Vehicle traveling at 100 km/h = 27.78 meters/second = 0.02778 meters/millisecond
        // 4G Latency = ~50 ms -> Vehicle travels: 50 * 0.02778 = 1.39 meters before brake actuates!
        // 5G Latency = ~1 ms  -> Vehicle travels: 1 * 0.02778 = 0.028 meters (2.8 cm)!
        
        // 5G reacts almost instantly (10px shift)
        car5G.style.transition = 'transform 0.05s ease-out';
        car5G.style.transform = 'translateX(15px)';
        dist5G.textContent = "0.028 m (2.8 cm!)";

        // 4G reacts after delay (150px shift)
        setTimeout(() => {
          car4G.style.transition = 'transform 0.4s ease-out';
          car4G.style.transform = 'translateX(160px)';
          dist4G.textContent = "1.39 meters (High Collision Risk)";

          testBtn.disabled = false;
          testBtn.textContent = "Simulate Again (At 100 km/h)";
        }, 300);
      }, 500);
    });
  }

  // --- 9. FREQUENCY & SPECTRUM VISUALIZER ---
  initSpectrumVisualizer() {
    const slider = document.getElementById('spectrum-slider');
    const canvas = document.getElementById('spectrum-canvas');
    if (!slider || !canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width = 580;
    const height = canvas.height = 180;

    let phase = 0;

    const render = () => {
      phase += 0.04;
      const freqGHz = parseFloat(slider.value); // 0.8 to 60 GHz
      const c = 3e8; // m/s
      const lambdaMeters = c / (freqGHz * 1e9);
      const lambdaMm = lambdaMeters * 1000;

      // Update text displays
      document.getElementById('spectrum-freq-val').textContent = freqGHz >= 1 ? freqGHz.toFixed(1) + " GHz" : (freqGHz * 1000).toFixed(0) + " MHz";
      document.getElementById('spectrum-lambda-val').textContent = lambdaMm >= 10 ? (lambdaMm/10).toFixed(2) + " cm" : lambdaMm.toFixed(2) + " mm";
      
      let penetration = "High (Penetrates concrete & walls easily)";
      let bandName = "Sub-1GHz (Coverage Layer)";
      if (freqGHz > 20) {
        penetration = "Very Low (Blocked by glass, rain, foliage, human hand)";
        bandName = "mmWave (FR2 - Extreme Capacity)";
      } else if (freqGHz >= 3) {
        penetration = "Moderate (Good for indoor Wi-Fi & C-Band)";
        bandName = "Mid-Band C-Band (FR1 - Balanced)";
      }
      document.getElementById('spectrum-penetration-val').textContent = penetration;
      document.getElementById('spectrum-band-val').textContent = bandName;

      ctx.clearRect(0, 0, width, height);

      // Center reference line
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      ctx.lineTo(width, height / 2);
      ctx.stroke();

      // Sine wave dynamic density: higher freq = denser waves
      const waveCycles = 2 + (freqGHz / 60) * 28;
      ctx.beginPath();
      ctx.lineWidth = 2.5;

      const grad = ctx.createLinearGradient(0, 0, width, 0);
      grad.addColorStop(0, '#06b6d4');
      grad.addColorStop(0.5, '#a855f7');
      grad.addColorStop(1, '#ec4899');
      ctx.strokeStyle = grad;

      for (let x = 0; x < width; x++) {
        const angle = (x / width) * waveCycles * Math.PI * 2 - phase;
        const y = height / 2 + Math.sin(angle) * 50;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      this.animationFrames['spectrum'] = requestAnimationFrame(render);
    };

    slider.addEventListener('input', () => {
      // triggers on frame
    });

    render();
  }

  // --- 10. WIRELESS SIGNAL FLOW PIPELINE ---
  initSignalFlow() {
    const canvas = document.getElementById('signalflow-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width = 620;
    const height = canvas.height = 240;

    let packetT = 0;

    const stages = [
      { name: "Source\nInfo", x: 40, y: 60, col: "#38bdf8" },
      { name: "Channel\nEncoding", x: 120, y: 60, col: "#38bdf8" },
      { name: "Digital\nModulation", x: 200, y: 60, col: "#38bdf8" },
      { name: "RF Tx\nAntenna", x: 280, y: 60, col: "#38bdf8" },

      // Channel (Middle)
      { name: "Wireless\nChannel (AWGN)", x: 340, y: 140, col: "#f59e0b" },

      // Receiver (Bottom)
      { name: "Rx\nAntenna", x: 280, y: 200, col: "#10b981" },
      { name: "RF Down\nDemod", x: 200, y: 200, col: "#10b981" },
      { name: "Channel\nDecoding", x: 120, y: 200, col: "#10b981" },
      { name: "Sink\nOutput", x: 40, y: 200, col: "#10b981" }
    ];

    const animate = () => {
      packetT += 0.008;
      ctx.clearRect(0, 0, width, height);

      // Draw blocks
      stages.forEach((st, idx) => {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(st.x - 28, st.y - 20, 56, 40);
        ctx.strokeStyle = st.col;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(st.x - 28, st.y - 20, 56, 40);

        ctx.fillStyle = '#f8fafc';
        ctx.font = '9px Inter, sans-serif';
        ctx.textAlign = 'center';
        const lines = st.name.split('\n');
        ctx.fillText(lines[0], st.x, st.y - 2);
        if (lines[1]) ctx.fillText(lines[1], st.x, st.y + 11);
      });

      // Pipeline lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < 3; i++) {
        ctx.moveTo(stages[i].x + 28, stages[i].y);
        ctx.lineTo(stages[i+1].x - 28, stages[i+1].y);
      }
      // Tx to Channel
      ctx.moveTo(stages[3].x + 28, stages[3].y);
      ctx.lineTo(stages[4].x, stages[4].y - 20);
      // Channel to Rx
      ctx.moveTo(stages[4].x, stages[4].y + 20);
      ctx.lineTo(stages[5].x + 28, stages[5].y);
      // Rx chain reverse
      for (let i = 5; i < 8; i++) {
        ctx.moveTo(stages[i].x - 28, stages[i].y);
        ctx.lineTo(stages[i+1].x + 28, stages[i+1].y);
      }
      ctx.stroke();

      // Moving packet
      const totalProg = packetT % 1;
      let currX, currY;
      if (totalProg < 0.35) {
        // Transmitter chain (x: 40 -> 280, y: 60)
        currX = 40 + (280 - 40) * (totalProg / 0.35);
        currY = 60;
      } else if (totalProg < 0.65) {
        // Wireless Channel
        const cP = (totalProg - 0.35) / 0.30;
        currX = 280 + (340 - 280) * Math.sin(cP * Math.PI);
        currY = 60 + (200 - 60) * cP;
      } else {
        // Receiver chain (x: 280 -> 40, y: 200)
        currX = 280 - (280 - 40) * ((totalProg - 0.65) / 0.35);
        currY = 200;
      }

      ctx.beginPath();
      ctx.arc(currX, currY, 6, 0, Math.PI * 2);
      ctx.fillStyle = totalProg > 0.35 && totalProg < 0.65 ? '#ef4444' : '#00f0ff';
      ctx.fill();

      this.animationFrames['signalflow'] = requestAnimationFrame(animate);
    };

    animate();
  }

  // --- 11. WAVE PROPAGATION SIMULATOR ---
  initWavePropagation() {
    const canvas = document.getElementById('propagation-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width = 580;
    const height = canvas.height = 300;

    let mode = 'reflection'; // reflection, diffraction, scattering, los
    document.querySelectorAll('.prop-mode-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('.prop-mode-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        mode = e.target.getAttribute('data-mode');
      });
    });

    let waveT = 0;
    const animate = () => {
      waveT += 0.03;
      ctx.clearRect(0, 0, width, height);

      const tx = { x: 70, y: 150 };
      const rx = { x: 510, y: 150 };

      // Draw Tx & Rx
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(tx.x, tx.y, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '10px Inter';
      ctx.textAlign = 'center';
      ctx.fillText("Tx", tx.x, tx.y + 4);

      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.arc(rx.x, rx.y, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillText("Rx", rx.x, rx.y + 4);

      if (mode === 'los') {
        // Direct Line of Sight
        ctx.beginPath();
        ctx.moveTo(tx.x + 14, tx.y);
        ctx.lineTo(rx.x - 14, rx.y);
        ctx.strokeStyle = '#00f0ff';
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = '#94a3b8';
        ctx.fillText("Direct Friis Free-Space Line-of-Sight Path", width/2, height - 20);
      } else if (mode === 'reflection') {
        // Ground / Wall plane
        const wallY = 60;
        ctx.fillStyle = '#475569';
        ctx.fillRect(150, wallY - 12, 280, 12);
        ctx.fillStyle = '#cbd5e1';
        ctx.fillText("Reflective Surface / Building Facade", width/2, wallY - 18);

        // Incident and reflected ray
        const bounceX = width / 2;
        ctx.beginPath();
        ctx.moveTo(tx.x, tx.y);
        ctx.lineTo(bounceX, wallY);
        ctx.lineTo(rx.x, rx.y);
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Normal dashed line
        ctx.beginPath();
        ctx.moveTo(bounceX, wallY - 15);
        ctx.lineTo(bounceX, wallY + 30);
        ctx.strokeStyle = 'rgba(255,255,255,0.4)';
        ctx.setLineDash([3, 3]);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#94a3b8';
        ctx.fillText("Angle of Incidence (θ_i) = Angle of Reflection (θ_r)", width/2, height - 20);
      } else if (mode === 'diffraction') {
        // Knife-edge obstacle in center
        const obstX = 290;
        ctx.fillStyle = '#64748b';
        ctx.fillRect(obstX - 10, 80, 20, 200);

        // Wave bending over knife edge
        ctx.beginPath();
        ctx.moveTo(tx.x, tx.y);
        ctx.lineTo(obstX, 80);
        ctx.lineTo(rx.x, rx.y);
        ctx.strokeStyle = '#a855f7';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Secondary Huygens wavelets
        for (let r = 15; r < 90; r += 18) {
          ctx.beginPath();
          ctx.arc(obstX, 80, r, 0, Math.PI * 0.7);
          ctx.strokeStyle = `rgba(168, 85, 247, ${1 - r/90})`;
          ctx.stroke();
        }

        ctx.fillStyle = '#94a3b8';
        ctx.fillText("Huygens-Fresnel Knife-Edge Diffraction around Obstacle", width/2, height - 20);
      } else if (mode === 'scattering') {
        // Rough textured object
        const scX = 290;
        const scY = 150;
        ctx.fillStyle = '#e11d48';
        ctx.beginPath();
        ctx.arc(scX, scY, 20, 0, Math.PI * 2);
        ctx.fill();

        // Incident ray
        ctx.beginPath();
        ctx.moveTo(tx.x, tx.y);
        ctx.lineTo(scX, scY);
        ctx.strokeStyle = '#00f0ff';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Multiple scattered rays in all directions
        const angles = [0, 0.4, -0.4, 0.8, -0.8, 1.2, -1.2, 1.6];
        angles.forEach(a => {
          ctx.beginPath();
          ctx.moveTo(scX, scY);
          ctx.lineTo(scX + Math.cos(a) * 90, scY + Math.sin(a) * 90);
          ctx.strokeStyle = 'rgba(225, 29, 72, 0.7)';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        });

        ctx.fillStyle = '#94a3b8';
        ctx.fillText("Rough Surface Dimensions comparable to Wavelength λ causing Scattering", width/2, height - 20);
      }

      this.animationFrames['propagation'] = requestAnimationFrame(animate);
    };

    animate();
  }

  // --- 12. FADING CHANNEL SIMULATOR (RAYLEIGH / RICIAN) ---
  initFadingSimulator() {
    const canvas = document.getElementById('fading-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width = 580;
    const height = canvas.height = 220;

    let fadingData = new Array(120).fill(-75);

    const speedSlider = document.getElementById('fading-speed');
    const modelSelect = document.getElementById('fading-model');

    const animate = () => {
      const speed = parseFloat(speedSlider ? speedSlider.value : 50); // km/h
      const model = modelSelect ? modelSelect.value : 'rayleigh';

      // Generate new RSS sample based on multipath
      const kFactor = model === 'rician' ? 6 : 0; // K-factor in dB
      const dopplerShift = (speed / 3.6) * (1800e6 / 3e8); // Max Doppler spread fd = v/lambda
      
      // Stochastic simulation
      const noise = (Math.random() - 0.5) * 8;
      const multipathFade = model === 'rayleigh' 
        ? -Math.abs(Math.sin(Date.now() / (2500 / (speed || 1))) * 22) - Math.random() * 8
        : -Math.abs(Math.sin(Date.now() / (2500 / (speed || 1))) * 8) - Math.random() * 3;

      const currentRss = -65 + multipathFade;
      fadingData.push(currentRss);
      fadingData.shift();

      ctx.clearRect(0, 0, width, height);

      // Threshold lines
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.4)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      const dropThresholdY = height - 30; // -100 dBm
      ctx.moveTo(0, dropThresholdY);
      ctx.lineTo(width, dropThresholdY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#ef4444';
      ctx.font = '10px Inter';
      ctx.fillText("Sensitivity Threshold (-100 dBm Deep Fade)", 10, dropThresholdY - 4);

      // Plot curve
      ctx.beginPath();
      ctx.lineWidth = 2;
      ctx.strokeStyle = model === 'rayleigh' ? '#f59e0b' : '#10b981';

      fadingData.forEach((val, idx) => {
        const x = (idx / fadingData.length) * width;
        // Map -110 dBm to -40 dBm onto height
        const y = height - ((val - (-110)) / 70) * height;
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      // Readout
      document.getElementById('fading-rss-val').textContent = currentRss.toFixed(1) + " dBm";
      document.getElementById('fading-status-val').textContent = currentRss < -95 ? "⚠️ Deep Fade / Packet Loss" : "Normal Channel";

      this.animationFrames['fading'] = requestAnimationFrame(animate);
    };

    animate();
  }

  // --- 13. NOISE & INTERFERENCE ANALYZER ---
  initNoiseAnalyzer() {
    const canvas = document.getElementById('noise-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width = 580;
    const height = canvas.height = 240;

    const noiseSlider = document.getElementById('noise-level');
    const interSlider = document.getElementById('inter-level');

    let t = 0;
    const animate = () => {
      t += 0.06;
      ctx.clearRect(0, 0, width, height);

      const noiseAmp = parseFloat(noiseSlider ? noiseSlider.value : 20) / 100;
      const interAmp = parseFloat(interSlider ? interSlider.value : 10) / 100;

      // 3 Waveform bands
      const h3 = height / 3;

      // Clean Signal
      ctx.beginPath();
      ctx.strokeStyle = '#00f0ff';
      ctx.lineWidth = 2;
      for (let x = 0; x < width; x++) {
        const y = h3 * 0.5 + Math.sin(x * 0.05 + t) * 22;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.fillStyle = '#38bdf8';
      ctx.font = '10px Inter';
      ctx.fillText("1. Pure Transmitted Signal (Clean Carrier)", 10, 18);

      // Signal + AWGN Noise
      ctx.beginPath();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.5;
      for (let x = 0; x < width; x++) {
        const pure = Math.sin(x * 0.05 + t) * 22;
        const noise = (Math.random() - 0.5) * 45 * noiseAmp;
        const y = h3 * 1.5 + pure + noise;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.fillStyle = '#f59e0b';
      ctx.fillText("2. Signal + Additive White Gaussian Noise (AWGN)", 10, h3 + 18);

      // Signal + Noise + Interference
      ctx.beginPath();
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 1.5;
      for (let x = 0; x < width; x++) {
        const pure = Math.sin(x * 0.05 + t) * 22;
        const noise = (Math.random() - 0.5) * 45 * noiseAmp;
        const inter = Math.sin(x * 0.18 + t * 2.5) * 28 * interAmp;
        const y = h3 * 2.5 + pure + noise + inter;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.fillText("3. Signal + AWGN + Co-Channel Interference (Degraded)", 10, h3 * 2 + 18);

      // Calculate SNR (dB)
      const snr = 20 - noiseAmp * 25;
      const sinr = snr - interAmp * 15;
      document.getElementById('analyzer-snr-val').textContent = snr.toFixed(1) + " dB";
      document.getElementById('analyzer-sinr-val').textContent = sinr.toFixed(1) + " dB";

      this.animationFrames['noise'] = requestAnimationFrame(animate);
    };

    animate();
  }

  // --- 14. ANTENNA RADIATION PATTERN VISUALIZER ---
  initAntennaVisualizer() {
    const canvas = document.getElementById('antenna-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width = 560;
    const height = canvas.height = 300;

    let type = 'omni'; // omni or directional
    const typeSelect = document.getElementById('antenna-type');
    if (typeSelect) {
      typeSelect.addEventListener('change', (e) => {
        type = e.target.value;
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const maxR = 110;

      // Polar concentric circles
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 1;
      for (let r = 25; r <= maxR; r += 25) {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      // Radial spokes
      for (let a = 0; a < Math.PI * 2; a += Math.PI / 6) {
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(a) * maxR, cy + Math.sin(a) * maxR);
        ctx.stroke();
      }

      // Draw radiation pattern
      ctx.beginPath();
      ctx.lineWidth = 2.5;

      if (type === 'omni') {
        // Dipole donut in azimuth (circle)
        ctx.strokeStyle = '#06b6d4';
        ctx.arc(cx, cy, maxR * 0.85, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(6, 182, 212, 0.2)';
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#cbd5e1';
        ctx.font = '11px Inter';
        ctx.textAlign = 'center';
        ctx.fillText("Omnidirectional Dipole Pattern (360° Uniform Azimuth Coverage)", cx, height - 15);
      } else {
        // 5G Directional Beamforming Main lobe + Side lobes
        ctx.strokeStyle = '#10b981';
        ctx.fillStyle = 'rgba(16, 185, 129, 0.25)';

        for (let theta = 0; theta <= Math.PI * 2; theta += 0.02) {
          // Cardioid or sinc beam pattern: r = maxR * (cos(theta)^4)
          const beam = Math.max(0.1, Math.pow(Math.cos(theta), 6) + 0.15 * Math.sin(theta * 3));
          const r = maxR * Math.abs(beam);
          const x = cx + Math.cos(theta) * r;
          const y = cy + Math.sin(theta) * r;
          if (theta === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#cbd5e1';
        ctx.font = '11px Inter';
        ctx.textAlign = 'center';
        ctx.fillText("5G Beamforming Pattern: High Gain Narrow Main Lobe (18 dBi)", cx, height - 15);
      }

      this.animationFrames['antenna'] = requestAnimationFrame(animate);
    };

    animate();
  }

  // --- 15. WIRELESS COVERAGE MAP SIMULATOR ---
  initCoverageMap() {
    const canvas = document.getElementById('coveragemap-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width = 580;
    const height = canvas.height = 320;

    const powerSlider = document.getElementById('coverage-power');

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      const bs = { x: width / 2, y: height / 2 };
      const power = parseFloat(powerSlider ? powerSlider.value : 40); // 10 to 60W
      const maxDist = 80 + (power / 60) * 140;

      // Heat map concentric coverage contours
      const zones = [
        { r: maxDist * 0.4, col: 'rgba(34, 197, 94, 0.45)', label: 'Excellent (-65 dBm)' },
        { r: maxDist * 0.7, col: 'rgba(234, 179, 8, 0.35)', label: 'Good (-80 dBm)' },
        { r: maxDist * 0.95, col: 'rgba(249, 115, 22, 0.25)', label: 'Fair (-95 dBm)' },
        { r: maxDist * 1.15, col: 'rgba(239, 68, 68, 0.15)', label: 'Cell Edge (-105 dBm)' }
      ];

      zones.reverse().forEach(z => {
        ctx.beginPath();
        ctx.arc(bs.x, bs.y, z.r, 0, Math.PI * 2);
        ctx.fillStyle = z.col;
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.stroke();
      });

      // Buildings casting RF shadows
      ctx.fillStyle = '#334155';
      ctx.fillRect(bs.x + 60, bs.y - 40, 50, 80);
      ctx.fillStyle = '#0f172a';
      ctx.fillText("Building", bs.x + 65, bs.y);

      // Base Station Icon
      ctx.beginPath();
      ctx.arc(bs.x, bs.y, 8, 0, Math.PI * 2);
      ctx.fillStyle = '#00f0ff';
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px Inter';
      ctx.textAlign = 'center';
      ctx.fillText("Base Station", bs.x, bs.y - 12);

      this.animationFrames['coveragemap'] = requestAnimationFrame(animate);
    };

    animate();
  }

  // --- 16. SIGNAL STRENGTH RAIL SIMULATOR ---
  initSignalStrengthRail() {
    const rail = document.getElementById('signal-rail');
    if (!rail) return;

    const updateSignal = () => {
      const dist = parseFloat(rail.value); // 0 to 5000 meters
      // Model RSS: -50 dBm at 10m to -115 dBm at 5000m
      const rss = -50 - 20 * Math.log10(Math.max(10, dist) / 10);
      
      let bars = 5;
      let status = "Excellent Signal";
      let color = "#10b981";

      if (rss < -105) { bars = 1; status = "Very Weak / Call Drop Risk"; color = "#ef4444"; }
      else if (rss < -95) { bars = 2; status = "Weak"; color = "#f97316"; }
      else if (rss < -85) { bars = 3; status = "Fair"; color = "#eab308"; }
      else if (rss < -70) { bars = 4; status = "Good"; color = "#06b6d4"; }

      document.getElementById('signal-dist-txt').textContent = dist.toFixed(0) + " meters";
      document.getElementById('signal-dbm-txt').textContent = rss.toFixed(1) + " dBm";
      document.getElementById('signal-bars-txt').textContent = "📶".repeat(bars);
      document.getElementById('signal-status-txt').textContent = status;
      document.getElementById('signal-status-txt').style.color = color;
    };

    rail.addEventListener('input', updateSignal);
    updateSignal();
  }

  // --- 17. WI-FI SIGNAL ANALYZER SIMULATION ---
  initWifiAnalyzer() {
    const canvas = document.getElementById('wifi-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width = 580;
    const height = canvas.height = 240;

    const simulatedAps = [
      { ssid: "Campus_Secure", ch: 1, rssi: -48, col: "#06b6d4" },
      { ssid: "Lab_AIML_WiFi", ch: 6, rssi: -55, col: "#10b981" },
      { ssid: "Guest_Access", ch: 6, rssi: -72, col: "#a855f7" },
      { ssid: "Prof_Cabin_AP", ch: 11, rssi: -62, col: "#f59e0b" },
      { ssid: "IoT_Gateway_2G", ch: 3, rssi: -82, col: "#ef4444" } // Overlapping rogue channel
    ];

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // 2.4 GHz channel baseline (Channels 1 to 14)
      const padLeft = 40;
      const padRight = 20;
      const padBottom = 30;
      const chartW = width - padLeft - padRight;
      const chartH = height - padBottom - 20;

      // Draw channel lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.fillStyle = '#94a3b8';
      ctx.font = '10px Inter';
      ctx.textAlign = 'center';

      for (let ch = 1; ch <= 14; ch++) {
        const x = padLeft + ((ch - 1) / 13) * chartW;
        ctx.beginPath();
        ctx.moveTo(x, 20);
        ctx.lineTo(x, height - padBottom);
        ctx.stroke();
        ctx.fillText(`Ch ${ch}`, x, height - 12);
      }

      // Draw spectral parabolas for each AP
      simulatedAps.forEach(ap => {
        const centerX = padLeft + ((ap.ch - 1) / 13) * chartW;
        const channelWidthPx = (4 / 13) * chartW; // 22 MHz spread over ~4 channels
        // RSSI mapped: -95 dBm (bottom) to -40 dBm (top)
        const peakY = height - padBottom - ((ap.rssi - (-95)) / 55) * chartH;

        ctx.beginPath();
        ctx.moveTo(centerX - channelWidthPx / 2, height - padBottom);
        ctx.quadraticCurveTo(centerX, peakY, centerX + channelWidthPx / 2, height - padBottom);

        ctx.strokeStyle = ap.col;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = ap.col.replace(')', ', 0.15)').replace('rgb', 'rgba');
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 9px Inter';
        ctx.fillText(ap.ssid, centerX, peakY - 6);
      });

      this.animationFrames['wifi'] = requestAnimationFrame(animate);
    };

    animate();
  }

  // --- 18. BLUETOOTH PAIRING & DATA TRANSFER ---
  initBluetoothDemo() {
    const pairBtn = document.getElementById('bt-pair-btn');
    const log = document.getElementById('bt-log');
    if (!pairBtn || !log) return;

    let state = 0;
    const states = [
      "1. Device Discovery: BLE Advertisement Packets broadcasted.",
      "2. Paging & Pairing: Numeric PIN comparison matched (6-digit passkey).",
      "3. Connection Established: AES-128 cryptographic link active.",
      "4. GATT Profile Data Transfer: Heart Rate Sensor -> Smartphone.",
      "5. Power Saving Mode: Sniff mode entered to conserve battery."
    ];

    pairBtn.addEventListener('click', () => {
      log.innerHTML = `<div class="log-entry"><strong>Starting Bluetooth Connection...</strong></div>`;
      state = 0;

      const interval = setInterval(() => {
        if (state < states.length) {
          log.innerHTML += `<div class="log-entry success">✔ ${states[state]}</div>`;
          state++;
        } else {
          clearInterval(interval);
          log.innerHTML += `<div class="log-entry"><strong>Complete: Session connected via Bluetooth 5.3 Low Energy.</strong></div>`;
        }
      }, 700);
    });
  }

  // --- 19. ZIGBEE SMART HOME MESH SIMULATOR ---
  initZigbeeMesh() {
    const failBtn = document.getElementById('zigbee-fail-btn');
    const canvas = document.getElementById('zigbee-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width = 580;
    const height = canvas.height = 240;

    let routerFailed = false;

    if (failBtn) {
      failBtn.addEventListener('click', () => {
        routerFailed = !routerFailed;
        failBtn.textContent = routerFailed ? "Restore Router 1" : "Simulate Router 1 Failure";
      });
    }

    const nodes = {
      coord: { x: 80, y: 120, label: "Coordinator\n(Gateway)", col: "#00f0ff" },
      r1:    { x: 260, y: 60,  label: "Router 1\n(Smart Plug)", col: "#10b981" },
      r2:    { x: 260, y: 180, label: "Router 2\n(Smart Bulb)", col: "#10b981" },
      end1:  { x: 480, y: 60,  label: "Sensor 1\n(Door Lock)", col: "#f59e0b" },
      end2:  { x: 480, y: 180, label: "Sensor 2\n(Temp IoT)", col: "#f59e0b" }
    };

    let t = 0;
    const animate = () => {
      t += 0.03;
      ctx.clearRect(0, 0, width, height);

      // Draw mesh links
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.lineWidth = 1.5;

      // Active routes
      if (!routerFailed) {
        // Normal route: Coord -> R1 -> End1
        ctx.beginPath();
        ctx.moveTo(nodes.coord.x, nodes.coord.y);
        ctx.lineTo(nodes.r1.x, nodes.r1.y);
        ctx.lineTo(nodes.end1.x, nodes.end1.y);
        ctx.strokeStyle = '#10b981';
        ctx.stroke();
      } else {
        // Self-healed route: Coord -> R2 -> End1 (rerouted!)
        ctx.beginPath();
        ctx.moveTo(nodes.coord.x, nodes.coord.y);
        ctx.lineTo(nodes.r2.x, nodes.r2.y);
        ctx.lineTo(nodes.end1.x, nodes.end1.y);
        ctx.strokeStyle = '#f59e0b';
        ctx.setLineDash([4, 4]);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Route Coord -> R2 -> End2
      ctx.beginPath();
      ctx.moveTo(nodes.coord.x, nodes.coord.y);
      ctx.lineTo(nodes.r2.x, nodes.r2.y);
      ctx.lineTo(nodes.end2.x, nodes.end2.y);
      ctx.strokeStyle = '#10b981';
      ctx.stroke();

      // Inter-router link
      if (!routerFailed) {
        ctx.beginPath();
        ctx.moveTo(nodes.r1.x, nodes.r1.y);
        ctx.lineTo(nodes.r2.x, nodes.r2.y);
        ctx.strokeStyle = 'rgba(255,255,255,0.2)';
        ctx.stroke();
      }

      // Draw node circles
      for (const k in nodes) {
        const n = nodes[k];
        const isDead = (k === 'r1' && routerFailed);

        ctx.beginPath();
        ctx.arc(n.x, n.y, 20, 0, Math.PI * 2);
        ctx.fillStyle = isDead ? '#7f1d1d' : '#1e293b';
        ctx.fill();
        ctx.strokeStyle = isDead ? '#ef4444' : n.col;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = '9px Inter';
        ctx.textAlign = 'center';
        const lines = n.label.split('\n');
        ctx.fillText(lines[0], n.x, n.y + 3);
        ctx.fillStyle = '#94a3b8';
        if (lines[1]) ctx.fillText(lines[1], n.x, n.y + 32);
      }

      this.animationFrames['zigbee'] = requestAnimationFrame(animate);
    };

    animate();
  }

  // --- 20. SATELLITE COMMUNICATION SIMULATION ---
  initSatelliteDemo() {
    const canvas = document.getElementById('satellite-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width = 580;
    const height = canvas.height = 240;

    let satAngle = 0;
    const animate = () => {
      satAngle += 0.015;
      ctx.clearRect(0, 0, width, height);

      // Earth arc at bottom
      ctx.beginPath();
      ctx.arc(width / 2, height + 350, 440, 0, Math.PI * 2);
      ctx.fillStyle = '#0f2942';
      ctx.fill();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.stroke();

      const gsA = { x: 120, y: height - 40 };
      const gsB = { x: 460, y: height - 40 };

      // Ground Stations
      ctx.fillStyle = '#38bdf8';
      ctx.fillText("📡 Ground Station A", gsA.x, gsA.y + 20);
      ctx.fillText("📡 Ground Station B", gsB.x, gsB.y + 20);

      // Orbiting Satellite
      const satX = width / 2 + Math.sin(satAngle) * 160;
      const satY = 55;

      // Uplink Beam (GS-A -> Sat)
      ctx.beginPath();
      ctx.moveTo(gsA.x, gsA.y);
      ctx.lineTo(satX, satY);
      ctx.strokeStyle = '#00f0ff';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // Downlink Beam (Sat -> GS-B)
      ctx.beginPath();
      ctx.moveTo(satX, satY);
      ctx.lineTo(gsB.x, gsB.y);
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // Satellite Body & Solar Panels
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(satX - 10, satY - 8, 20, 16);
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(satX - 35, satY - 5, 20, 10);
      ctx.fillRect(satX + 15, satY - 5, 20, 10);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 9px Inter';
      ctx.fillText("LEO Satellite (550 km)", satX, satY - 14);

      this.animationFrames['satellite'] = requestAnimationFrame(animate);
    };

    animate();
  }

  // --- 21. ML SIGNAL CLASSIFIER SIMULATOR ---
  initMLClassifier() {
    const runBtn = document.getElementById('ml-classify-btn');
    const signalSelect = document.getElementById('ml-signal-select');
    const canvas = document.getElementById('ml-constellation-canvas');
    if (!runBtn || !canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width = 280;
    const height = canvas.height = 240;

    const renderConstellation = (type) => {
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      // In-phase / Quadrature axes
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.beginPath();
      ctx.moveTo(cx, 10); ctx.lineTo(cx, height - 10);
      ctx.moveTo(10, cy); ctx.lineTo(width - 10, cy);
      ctx.stroke();

      let points = [];
      if (type === 'BPSK') {
        points = [{ i: -60, q: 0 }, { i: 60, q: 0 }];
      } else if (type === 'QPSK') {
        points = [
          { i: -50, q: -50 }, { i: 50, q: -50 },
          { i: -50, q: 50 },  { i: 50, q: 50 }
        ];
      } else if (type === '16QAM') {
        for (let i of [-60, -20, 20, 60]) {
          for (let q of [-60, -20, 20, 60]) {
            points.push({ i, q });
          }
        }
      }

      // Draw constellation clouds with Gaussian noise
      points.forEach(p => {
        for (let k = 0; k < 25; k++) {
          const ni = (Math.random() - 0.5) * 16;
          const nq = (Math.random() - 0.5) * 16;
          ctx.beginPath();
          ctx.arc(cx + p.i + ni, cy + p.q + nq, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = '#00f0ff';
          ctx.fill();
        }
      });
    };

    runBtn.addEventListener('click', () => {
      const selected = signalSelect.value;
      renderConstellation(selected);
      document.getElementById('ml-pred-val').textContent = selected;
      document.getElementById('ml-conf-val').textContent = (97.5 + Math.random() * 2).toFixed(1) + "%";
    });

    renderConstellation('QPSK');
  }

  // --- 22. AI NETWORK RESOURCE OPTIMIZATION ---
  initAINetworkOpt() {
    const slider = document.getElementById('opt-users');
    if (!slider) return;

    const update = () => {
      const u = parseInt(slider.value) || 100;
      // Compare Traditional Proportional Fair vs AI Deep RL
      const tradThroughput = (u * 12 * Math.exp(-u / 300)).toFixed(0);
      const aiThroughput = (u * 18 * Math.exp(-u / 450)).toFixed(0);

      document.getElementById('opt-users-txt').textContent = u + " active users";
      document.getElementById('opt-trad-tp').textContent = tradThroughput + " Mbps";
      document.getElementById('opt-ai-tp').textContent = aiThroughput + " Mbps (+35% AI Gain)";
    };

    slider.addEventListener('input', update);
    update();
  }

  // --- 23. INTELLIGENT SPECTRUM MANAGEMENT ---
  initIntelligentSpectrum() {
    const canvas = document.getElementById('spectrum-mgmt-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width = 580;
    const height = canvas.height = 140;

    let timer = 0;
    const animate = () => {
      timer++;
      ctx.clearRect(0, 0, width, height);

      const channels = 8;
      const chW = width / channels - 10;

      for (let ch = 0; ch < channels; ch++) {
        const x = ch * (chW + 10) + 5;
        // Periodic occupancy
        const isPrimary = Math.sin(timer * 0.03 + ch) > 0.3;
        const isSecondaryAI = !isPrimary && (ch % 2 === 0);

        ctx.fillStyle = isPrimary ? '#ef4444' : (isSecondaryAI ? '#10b981' : '#1e293b');
        ctx.fillRect(x, 20, chW, 80);
        ctx.strokeStyle = '#ffffff';
        ctx.strokeRect(x, 20, chW, 80);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 9px Inter';
        ctx.textAlign = 'center';
        ctx.fillText(`Ch ${ch+1}`, x + chW/2, 55);
        ctx.fillText(isPrimary ? "Primary (Lic)" : (isSecondaryAI ? "AI Sec" : "Idle"), x + chW/2, 70);
      }

      this.animationFrames['specmgmt'] = requestAnimationFrame(animate);
    };

    animate();
  }

  // --- 24. AI SIGNAL DETECTION & DENOISING ---
  initAIDenoising() {
    const canvas = document.getElementById('denoising-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width = 580;
    const height = canvas.height = 180;

    let t = 0;
    const animate = () => {
      t += 0.05;
      ctx.clearRect(0, 0, width, height);

      // Top: Noisy received signal
      ctx.beginPath();
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 1.5;
      for (let x = 0; x < width; x++) {
        const sig = Math.sin(x * 0.06 + t) * 20;
        const noise = (Math.random() - 0.5) * 35;
        const y = 45 + sig + noise;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.font = '10px Inter';
      ctx.fillText("Raw Input with Impairments (Noise & Multipath)", 10, 18);

      // Bottom: AI Denoised output (Autoencoder filtered)
      ctx.beginPath();
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2.5;
      for (let x = 0; x < width; x++) {
        const sig = Math.sin(x * 0.06 + t) * 20;
        const y = 135 + sig;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.fillStyle = '#10b981';
      ctx.fillText("AI Neural Denoised Output (Recovered Symbols)", 10, 108);

      this.animationFrames['denoise'] = requestAnimationFrame(animate);
    };

    animate();
  }

  // --- 25. SMART WIRELESS HETNET SIMULATOR ---
  initSmartHetNet() {
    const canvas = document.getElementById('hetnet-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width = 580;
    const height = canvas.height = 260;

    let carX = 40;
    const animate = () => {
      carX = (carX + 1.2) % width;
      ctx.clearRect(0, 0, width, height);

      // Macro Cell
      const macro = { x: 140, y: 80 };
      ctx.beginPath();
      ctx.arc(macro.x, macro.y, 90, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(6, 182, 212, 0.1)';
      ctx.fill();
      ctx.strokeStyle = '#06b6d4';
      ctx.stroke();
      ctx.fillStyle = '#06b6d4';
      ctx.fillText("Macro gNodeB", macro.x, macro.y - 12);

      // Small Cell 1
      const small1 = { x: 380, y: 140 };
      ctx.beginPath();
      ctx.arc(small1.x, small1.y, 50, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(168, 85, 247, 0.15)';
      ctx.fill();
      ctx.strokeStyle = '#a855f7';
      ctx.stroke();
      ctx.fillStyle = '#a855f7';
      ctx.fillText("Small Cell mmWave", small1.x, small1.y - 8);

      // Moving Connected Vehicle
      const carY = 180;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(carX, carY, 6, 0, Math.PI * 2);
      ctx.fill();

      // Handover logic line
      const distToSmall = Math.hypot(carX - small1.x, carY - small1.y);
      const connectedTo = distToSmall < 50 ? small1 : macro;

      ctx.beginPath();
      ctx.moveTo(carX, carY);
      ctx.lineTo(connectedTo.x, connectedTo.y);
      ctx.strokeStyle = distToSmall < 50 ? '#a855f7' : '#06b6d4';
      ctx.setLineDash([3, 3]);
      ctx.stroke();
      ctx.setLineDash([]);

      this.animationFrames['hetnet'] = requestAnimationFrame(animate);
    };

    animate();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.wirelessSimulators = new WirelessSimulators();
});
