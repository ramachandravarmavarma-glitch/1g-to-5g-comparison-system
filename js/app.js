/**
 * 1G to 5G Comparison System - Main Application Controller
 * Handles Theme, Global Search, Navigation, Filters, and Tab Interactivity
 */

class AppController {
  constructor() {
    this.initTheme();
    this.initNavigation();
    this.initGlobalSearch();
    this.initGenerationTabs();
    this.initComparisonTools();
    this.initApplicationsFilter();
    this.initGlossaryFilter();
    this.initTimelineInteractions();
  }

  // --- 1. THEME SWITCHER (DARK / LIGHT MODE) ---
  initTheme() {
    const themeBtn = document.getElementById('theme-toggle-btn');
    const storedTheme = localStorage.getItem('agy_wireless_theme') || 'dark';
    
    document.documentElement.setAttribute('data-theme', storedTheme);
    this.updateThemeIcon(storedTheme);

    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('agy_wireless_theme', next);
        this.updateThemeIcon(next);
      });
    }
  }

  updateThemeIcon(theme) {
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (!themeBtn) return;
    themeBtn.innerHTML = theme === 'dark' 
      ? '<i class="fa-solid fa-sun"></i><span class="theme-label">Light</span>' 
      : '<i class="fa-solid fa-moon"></i><span class="theme-label">Dark</span>';
  }

  // --- 2. NAVIGATION & MOBILE DRAWER & SCROLL-SPY ---
  initNavigation() {
    const navToggle = document.getElementById('nav-toggle-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
      navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const isOpen = navMenu.classList.contains('active');
        navToggle.innerHTML = isOpen 
          ? '<i class="fa-solid fa-xmark"></i>' 
          : '<i class="fa-solid fa-bars"></i>';
      });

      navLinks.forEach(link => {
        link.addEventListener('click', () => {
          navMenu.classList.remove('active');
          navToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
        });
      });
    }

    // Scroll-Spy for active navbar item
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
      const scrollY = window.pageYOffset;
      sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 120;
        const sectionId = current.getAttribute('id');
        const link = document.querySelector(`.nav-link[href*="${sectionId}"]`);

        if (link) {
          if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        }
      });
    });
  }

  // --- 3. GLOBAL SEARCH SYSTEM (CTRL + K) ---
  initGlobalSearch() {
    const searchModal = document.getElementById('search-modal');
    const openSearchBtns = document.querySelectorAll('.open-search-trigger');
    const closeSearchBtn = document.getElementById('search-close-btn');
    const searchInput = document.getElementById('global-search-input');
    const resultsContainer = document.getElementById('search-results-list');

    if (!searchModal) return;

    // Search Index Database
    const searchIndex = [
      { title: "1G — First Generation", type: "Generation", link: "#gen-1g", desc: "Analog voice cellular, AMPS, FDMA, frequency reuse" },
      { title: "2G — Second Generation", type: "Generation", link: "#gen-2g", desc: "Digital GSM, CDMA, SMS 160-char text, SIM cards, GPRS" },
      { title: "3G — Third Generation", type: "Generation", link: "#gen-3g", desc: "WCDMA, UMTS, HSPA+, mobile broadband, smartphone apps" },
      { title: "4G — Fourth Generation", type: "Generation", link: "#gen-4g", desc: "LTE, All-IP flat network, OFDMA, VoLTE, HD streaming" },
      { title: "5G — Fifth Generation", type: "Generation", link: "#gen-5g", desc: "5G NR, eMBB, URLLC, mMTC, Network Slicing, Massive MIMO" },
      { title: "Free-Space Path Loss Calculator", type: "Calculator", link: "#calculators-section", desc: "Calculate FSPL(dB) = 32.44 + 20log(d) + 20log(f)" },
      { title: "Radio Frequency Calculator (λ = c/f)", type: "Calculator", link: "#calculators-section", desc: "Bi-directional conversion between frequency and wavelength" },
      { title: "Wave Propagation Simulator", type: "Simulator", link: "#propagation-sim-card", desc: "Interactive reflection, diffraction, scattering, and line-of-sight" },
      { title: "Multipath Fading Simulator", type: "Simulator", link: "#fading-sim-card", desc: "Rayleigh vs Rician channel fading with mobile speed slider" },
      { title: "Noise & Interference Analyzer", type: "Simulator", link: "#noise-analyzer-card", desc: "Live 3-wave oscilloscope comparing pure signal, AWGN noise, and co-channel interference" },
      { title: "Antenna Radiation Pattern Visualizer", type: "Simulator", link: "#antenna-sim-card", desc: "Omnidirectional dipole vs 5G directional beamforming array" },
      { title: "Wi-Fi Spectrum Analyzer Simulation", type: "Simulator", link: "#wifi-sim-card", desc: "2.4 GHz channels 1-14 spectral overlaps and RSSI" },
      { title: "Zigbee Smart Home Mesh Network", type: "Simulator", link: "#zigbee-sim-card", desc: "Low-power mesh self-healing router failure simulation" },
      { title: "Satellite Communication Simulation", type: "Simulator", link: "#satellite-sim-card", desc: "LEO vs GEO orbital delays, uplink, and downlink transponders" },
      { title: "AI in Wireless Communication", type: "AI & ML", link: "#ai-wireless", desc: "Deep reinforcement learning for RRM, beamforming, and AI Assistant" },
      { title: "ML Signal Classifier", type: "AI & ML", link: "#ml-classifier-card", desc: "Constellation diagram classification of QPSK, BPSK, and 16-QAM" },
      { title: "20+ Question Wireless Quiz", type: "Assessment", link: "#quiz-section", desc: "Test your knowledge on 1G-5G, fading, antennas, and protocols" },
      { title: "Interactive Study Flashcards", type: "Study Tool", link: "#flashcards", desc: "16+ core definitions with 3D flip card controls" },
      { title: "College Presentation Mode (15 Slides)", type: "Presentation", link: "#", action: "open_pres", desc: "Complete 15-slide seminar presentation for professors" },
      { title: "Journey Through 1G to 5G Guided Tour", type: "Tour", link: "#", action: "open_journey", desc: "Automated guided tour with voice narration" },
      { title: "Academic Project Information & Full Team", type: "About", link: "#about-project", desc: "Sandip University, TE-AIML-D-01 team members with PRNs" }
    ];

    // Add Glossary terms to index
    GLOSSARY_DATA.forEach(g => {
      searchIndex.push({
        title: `Glossary: ${g.term}`,
        type: `Glossary (${g.category})`,
        link: "#glossary-section",
        desc: g.definition
      });
    });

    const openSearch = () => {
      searchModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      searchInput.value = '';
      renderSearchResults('');
      setTimeout(() => searchInput.focus(), 50);
    };

    const closeSearch = () => {
      searchModal.classList.add('hidden');
      document.body.style.overflow = '';
    };

    openSearchBtns.forEach(btn => btn.addEventListener('click', openSearch));
    if (closeSearchBtn) closeSearchBtn.addEventListener('click', closeSearch);

    // Keyboard shortcut Ctrl + K or /
    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey && e.key === 'k') || (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA')) {
        e.preventDefault();
        openSearch();
      } else if (e.key === 'Escape' && !searchModal.classList.contains('hidden')) {
        closeSearch();
      }
    });

    const renderSearchResults = (query) => {
      const q = query.toLowerCase().trim();
      const filtered = q === '' 
        ? searchIndex.slice(0, 8) // default top recommendations
        : searchIndex.filter(item => 
            item.title.toLowerCase().includes(q) || 
            item.desc.toLowerCase().includes(q) ||
            item.type.toLowerCase().includes(q)
          );

      if (filtered.length === 0) {
        resultsContainer.innerHTML = `<div class="search-empty">No results found for "${query}". Try searching for "5G", "fading", "antenna", or "quiz".</div>`;
        return;
      }

      resultsContainer.innerHTML = filtered.map(item => `
        <div class="search-result-item" data-link="${item.link}" data-action="${item.action || ''}">
          <div class="result-title-row">
            <span class="result-title">${item.title}</span>
            <span class="result-type-tag">${item.type}</span>
          </div>
          <div class="result-desc">${item.desc}</div>
        </div>
      `).join('');

      // Add click listeners to items
      resultsContainer.querySelectorAll('.search-result-item').forEach(el => {
        el.addEventListener('click', () => {
          const action = el.getAttribute('data-action');
          const link = el.getAttribute('data-link');
          closeSearch();

          if (action === 'open_pres' && window.presentationMode) {
            window.presentationMode.openPresentation();
          } else if (action === 'open_journey' && window.journeyTour) {
            window.journeyTour.openTour();
          } else if (link && link !== '#') {
            const target = document.querySelector(link);
            if (target) {
              target.scrollIntoView({ behavior: 'smooth' });
            }
          }
        });
      });
    };

    searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));
  }

  // --- 4. GENERATION TABS & DEEP DIVES ---
  initGenerationTabs() {
    const tabBtns = document.querySelectorAll('.gen-tab-btn');
    const tabPanes = document.querySelectorAll('.gen-tab-pane');

    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetGen = btn.getAttribute('data-target');
        tabBtns.forEach(b => b.classList.remove('active'));
        tabPanes.forEach(p => p.classList.remove('active'));

        btn.classList.add('active');
        const pane = document.getElementById(`pane-${targetGen}`);
        if (pane) pane.classList.add('active');
      });
    });
  }

  // --- 5. SIDE-BY-SIDE GENERATION COMPARISON TOOL ---
  initComparisonTools() {
    const genASelect = document.getElementById('comp-gen-a');
    const genBSelect = document.getElementById('comp-gen-b');
    const container = document.getElementById('side-by-side-cards');

    if (!genASelect || !genBSelect || !container) return;

    const renderSideBySide = () => {
      const gA = genASelect.value;
      const gB = genBSelect.value;
      const dataA = GENERATIONS_DATA[gA];
      const dataB = GENERATIONS_DATA[gB];

      if (!dataA || !dataB) return;

      container.innerHTML = `
        <div class="comp-col card-gen-${gA.toLowerCase()}">
          <div class="comp-card-header">
            <h3>${dataA.name}</h3>
            <span class="comp-era">${dataA.era}</span>
          </div>
          <div class="comp-spec-row"><strong>Mode:</strong> ${dataA.commType}</div>
          <div class="comp-spec-row"><strong>Standard:</strong> ${dataA.standard}</div>
          <div class="comp-spec-row"><strong>Typical Rate:</strong> <span class="highlight-val">${dataA.typicalDataRate}</span></div>
          <div class="comp-spec-row"><strong>Peak Rate:</strong> ${dataA.peakDataRate}</div>
          <div class="comp-spec-row"><strong>Latency:</strong> <span class="highlight-val">${dataA.latency}</span></div>
          <div class="comp-spec-row"><strong>Multiplexing:</strong> ${dataA.multipleAccess}</div>
          <div class="comp-spec-row"><strong>Switching:</strong> ${dataA.switching}</div>
          <div class="comp-spec-row"><strong>Security:</strong> ${dataA.security}</div>
          <div class="comp-spec-row"><strong>Major Innovation:</strong> ${dataA.improvements}</div>
        </div>

        <div class="comp-col card-gen-${gB.toLowerCase()}">
          <div class="comp-card-header">
            <h3>${dataB.name}</h3>
            <span class="comp-era">${dataB.era}</span>
          </div>
          <div class="comp-spec-row"><strong>Mode:</strong> ${dataB.commType}</div>
          <div class="comp-spec-row"><strong>Standard:</strong> ${dataB.standard}</div>
          <div class="comp-spec-row"><strong>Typical Rate:</strong> <span class="highlight-val">${dataB.typicalDataRate}</span></div>
          <div class="comp-spec-row"><strong>Peak Rate:</strong> ${dataB.peakDataRate}</div>
          <div class="comp-spec-row"><strong>Latency:</strong> <span class="highlight-val">${dataB.latency}</span></div>
          <div class="comp-spec-row"><strong>Multiplexing:</strong> ${dataB.multipleAccess}</div>
          <div class="comp-spec-row"><strong>Switching:</strong> ${dataB.switching}</div>
          <div class="comp-spec-row"><strong>Security:</strong> ${dataB.security}</div>
          <div class="comp-spec-row"><strong>Major Innovation:</strong> ${dataB.improvements}</div>
        </div>
      `;
    };

    genASelect.addEventListener('change', renderSideBySide);
    genBSelect.addEventListener('change', renderSideBySide);
    renderSideBySide();

    // Full Matrix Table Search Filter
    const matrixSearch = document.getElementById('matrix-search-input');
    if (matrixSearch) {
      matrixSearch.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const rows = document.querySelectorAll('#full-matrix-table tbody tr');
        rows.forEach(row => {
          const text = row.textContent.toLowerCase();
          row.style.display = text.includes(query) ? '' : 'none';
        });
      });
    }
  }

  // --- 6. APPLICATIONS EXPLORER FILTER ---
  initApplicationsFilter() {
    const filterBtns = document.querySelectorAll('.app-filter-btn');
    const container = document.getElementById('applications-grid');
    if (!container) return;

    const renderCards = (selectedCategory = 'all') => {
      const filtered = selectedCategory === 'all' 
        ? REAL_WORLD_APPLICATIONS 
        : REAL_WORLD_APPLICATIONS.filter(a => a.category.toLowerCase().includes(selectedCategory.toLowerCase()));

      container.innerHTML = filtered.map(app => `
        <div class="app-card">
          <div class="app-card-top">
            <span class="app-gen-tag gen-${app.gen.split('/')[0].trim().toLowerCase()}">${app.gen}</span>
            <div class="app-icon-box"><i class="fa-solid ${app.icon}"></i></div>
          </div>
          <h4 class="app-title">${app.title}</h4>
          <span class="app-category-label">${app.category}</span>
          <p class="app-desc">${app.description}</p>
          <div class="app-example-box">
            <strong>Real-World Deployment:</strong> ${app.example}
          </div>
          <div class="app-metrics-row">
            ${Object.entries(app.metrics).map(([k, v]) => `
              <div class="metric-pill"><span>${k}:</span> <strong>${v}</strong></div>
            `).join('')}
          </div>
        </div>
      `).join('');
    };

    filterBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');
        const cat = e.currentTarget.getAttribute('data-cat');
        renderCards(cat);
      });
    });

    renderCards('all');
  }

  // --- 7. TECHNICAL GLOSSARY SEARCH & FILTER ---
  initGlossaryFilter() {
    const input = document.getElementById('glossary-search-input');
    const pillContainer = document.getElementById('glossary-pills');
    const container = document.getElementById('glossary-grid');
    if (!container) return;

    let activeCat = 'all';

    // Populate category pills
    const categories = ['all', ...new Set(GLOSSARY_DATA.map(g => g.category))];
    if (pillContainer) {
      pillContainer.innerHTML = categories.map(cat => `
        <button class="glossary-pill ${cat === 'all' ? 'active' : ''}" data-cat="${cat}">
          ${cat === 'all' ? 'All Terms' : cat}
        </button>
      `).join('');

      pillContainer.querySelectorAll('.glossary-pill').forEach(btn => {
        btn.addEventListener('click', (e) => {
          pillContainer.querySelectorAll('.glossary-pill').forEach(b => b.classList.remove('active'));
          e.currentTarget.classList.add('active');
          activeCat = e.currentTarget.getAttribute('data-cat');
          renderGlossary();
        });
      });
    }

    const renderGlossary = () => {
      const q = input ? input.value.toLowerCase().trim() : '';
      const filtered = GLOSSARY_DATA.filter(item => {
        const matchesCat = (activeCat === 'all' || item.category === activeCat);
        const matchesQuery = item.term.toLowerCase().includes(q) || item.definition.toLowerCase().includes(q);
        return matchesCat && matchesQuery;
      });

      if (filtered.length === 0) {
        container.innerHTML = `<div class="glossary-empty">No glossary terms found matching your filter.</div>`;
        return;
      }

      container.innerHTML = filtered.map(item => `
        <div class="glossary-card">
          <div class="glossary-term-row">
            <h4 class="glossary-term">${item.term}</h4>
            <span class="glossary-badge">${item.category}</span>
          </div>
          <p class="glossary-def">${item.definition}</p>
        </div>
      `).join('');
    };

    if (input) {
      input.addEventListener('input', renderGlossary);
    }
    renderGlossary();
  }

  // --- 8. TIMELINE INTERACTION (CLICK NODE TO JUMP/INSPECT) ---
  initTimelineInteractions() {
    const nodes = document.querySelectorAll('.timeline-node');
    nodes.forEach(node => {
      node.addEventListener('click', () => {
        const gen = node.getAttribute('data-gen');
        // Activate corresponding deep-dive tab
        const tabBtn = document.querySelector(`.gen-tab-btn[data-target="${gen.toLowerCase()}"]`);
        if (tabBtn) tabBtn.click();
        
        // Scroll to generations section
        const target = document.getElementById('generations-section');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.appController = new AppController();
});
