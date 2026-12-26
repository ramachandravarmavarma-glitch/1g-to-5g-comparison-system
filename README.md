# 1G to 5G Comparison System — Mobile Network Evolution
### Course: NYECM03 – Introduction to Wireless Communication
**Sandip University | School of Computer Sciences and Engineering**  
**Department of Artificial Intelligence and Machine Learning**  
**Class:** T.E. AIML – Division D | **Group:** TE-AIML-D-01 | **Academic Year:** 2026–27 (Odd Semester)

---

## 👥 Project Team Members

| Name | Permanent Registration Number (PRN) | Project Role |
| :--- | :--- | :--- |
| **ALUR PRANIL REDDY** | `250105232019` | Network Architecture & Systems Lead |
| **KOMMANABOINA RAMA SWAMY** | `240105131203` | Wireless Propagation & Simulation Lead |
| **S V P K H RAMA CHANDRA VARMA** | `240105131187` | AI & Signal Processing Systems Lead |
| **CHUNDRU HEMANTH** | `240105231340` | Performance Analytics & Verification Lead |

---

## 🚀 Project Overview

The **1G to 5G Comparison System** is a comprehensive, interactive educational web platform designed to facilitate deep conceptual understanding of four decades of mobile cellular telecommunications evolution. Moving from the analog voice circuits of 1G (1980s) to the multi-gigabit, AI-native, network-sliced ecosystem of 5G (2020s+), the application combines **mathematical computational engines**, **real-time 60 FPS Canvas physical simulators**, **interactive comparison matrices**, and **machine learning workflows**.

---

## 🔬 Core System Features & Modules

### 1. Interactive Evolution Timeline & Deep Dives
* **1G (First Generation):** Analog FM voice, AMPS standard, FDMA, cellular concept, frequency reuse cluster mathematical modeling ($N = i^2 + ij + j^2$).
* **2G (Second Generation):** Digital signaling, GSM TDMA/CDMA, 160-character SMS pipeline, SIM cards, GPRS (2.5G) and EDGE (2.75G).
* **3G (Third Generation):** Mobile broadband, 5 MHz Wideband CDMA (WCDMA), HSPA+ (42 Mbps), video telephony, USIM mutual authentication.
* **4G (Fourth Generation):** All-IP Flat Network Architecture (EPC), OFDMA downlink / SC-FDMA uplink, 4x4 MIMO, VoLTE, buffer-free HD streaming.
* **5G (Fifth Generation):** The 3 IMT-2020 pillars (**eMBB**, **URLLC**, **mMTC**), Network Slicing, Massive MIMO (64T64R), 3D Beamforming, SUCI privacy protection against IMSI catchers.

### 2. Working Mathematical Calculators
* **Free-Space Path Loss (FSPL) Calculator:**
  $$\text{FSPL (dB)} = 32.44 + 20\log_{10}(d_{\text{km}}) + 20\log_{10}(f_{\text{MHz}})$$
  Features step-by-step mathematical logs, received signal strength link budget ($P_{\text{rx}} = P_{\text{tx}} + G_{\text{tx}} + G_{\text{rx}} - \text{FSPL}$), and dynamic path loss vs distance canvas plot.
* **Radio Frequency ↔ Wavelength Calculator:**
  $$\lambda = \frac{c}{f} \quad \Longleftrightarrow \quad f = \frac{c}{\lambda} \quad (c = 299,792,458 \text{ m/s})$$
  Bi-directional conversion across Hz, kHz, MHz, GHz, THz and meters, centimeters, millimeters, micrometers with quarter-wave ($\lambda/4$) antenna dimensions.

### 3. Interactive Physics & Network Simulators
* **Multipath Fading Channel Simulator:** Rayleigh (NLOS) vs Rician (LOS with K-factor) fading envelope with Doppler spread ($f_d = v / \lambda$) slider.
* **Wave Propagation Simulator:** Demonstrates Reflection, Huygens-Fresnel Knife-Edge Diffraction, Rough-Surface Scattering, and Direct Line-of-Sight.
* **Noise & Interference Oscilloscope:** Visualizes Clean Carrier, Signal + AWGN Thermal Noise, and Signal + AWGN + Co-Channel Interference with real-time SNR and SINR computation.
* **Antenna Radiation Pattern Visualizer:** Compares 360° omnidirectional dipole radiation with 5G high-gain steerable beamforming lobes.
* **Cellular Coverage Heatmap:** RF attenuation contours with building obstruction shadowing.
* **Signal Strength Rail Simulator:** Draggable smartphone terminal showing 5-bar meter and dBm levels from $-50$ dBm to $-115$ dBm.
* **Wi-Fi Spectrum Analyzer Simulation:** 2.4 GHz channels 1–14 showing spectral overlaps and non-interfering channels (1, 6, 11).
* **Bluetooth Low Energy State Machine:** Step-by-step inquiry, pairing, AES link encryption, and GATT packet streaming.
* **Zigbee Smart Home Mesh Network:** Demonstrates self-healing mesh: simulates router failure with instant packet rerouting.
* **Satellite Orbital Link Simulation:** Visualizes LEO (550 km) vs GEO (35,786 km) propagation latency and uplink/downlink transponders.

### 4. AI & Machine Learning in Wireless
* **Local Knowledge-Based AI 5G Assistant Chatbot:** Natural conversational engine answering questions regarding 1G–5G, fading, noise, antennas, and slicing.
* **Machine Learning Modulation Classifier:** Simulated Deep Learning pipeline classifying BPSK, QPSK, and 16-QAM in presence of noise with constellation diagram and confidence score.
* **AI Radio Resource Management (RRM) Scheduler:** Compares Traditional Proportional Fair scheduling against Deep Reinforcement Learning (DRL) under high traffic congestion.
* **Cognitive Dynamic Spectrum Access (DSA):** Senses Primary User activity and dynamically allocates Secondary Users into vacant white spaces.

### 5. Academic Evaluation & Presentation Tools
* **College Presentation Mode (15 Full-Screen Slides):** Dedicated viva / seminar slide deck strictly following academic guidelines with arrow keys, fullscreen toggle, and team credentials.
* **"Journey Through 1G to 5G" Interactive Guided Tour:** Auto-advancing guided tour with timer bar, pause/resume, and optional Web Speech API narration.
* **22-Question Wireless Examination Quiz:** Rigorous multiple-choice quiz with instantaneous pedagogical explanations, score tally, and final grade scorecard.
* **16-Card Study Flashcards:** 3D card flip animation, shuffle, keyboard shortcuts, and key terminology definitions.
* **Searchable Technical Glossary:** 25+ definitions spanning bandwidth, latency, OFDMA, massive MIMO, and network slicing.
* **Global Search (Ctrl+K):** Instant fuzzy search indexing all modules, calculators, and concepts.

---

## 💻 How to Run the Application Locally

1. **Option A (Instant Direct Launch — Zero Installation Required):**
   * Simply double-click `index.html` or `start.bat` in this directory to open in Google Chrome, Microsoft Edge, Mozilla Firefox, or Brave.
2. **Option B (Python Local Web Server):**
   ```bash
   python -m http.server 8000
   ```
   Open `http://localhost:8000` in your web browser.

---

## 🏛️ Academic Institutional Details
* **University:** Sandip University
* **School:** School of Computer Sciences and Engineering (SOCSE)
* **Department:** Department of Artificial Intelligence and Machine Learning
* **Course Code & Title:** NYECM03 – Introduction to Wireless Communication
* **Group:** TE-AIML-D-01 | **Class:** T.E. AIML – Division D
* **Academic Year:** 2026–27 (Odd Semester)
