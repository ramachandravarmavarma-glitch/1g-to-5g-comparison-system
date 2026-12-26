/**
 * 1G to 5G Comparison System - Core Technical Datasets
 * Course: NYECM03 – Introduction to Wireless Communication
 * Sandip University | School of Computer Sciences and Engineering
 * Department: Artificial Intelligence and Machine Learning
 * Group: TE-AIML-D-01 | Academic Year: 2026–27
 */

const PROJECT_INFO = {
  title: "1G to 5G Comparison System",
  subtitle: "Mobile Network Evolution",
  course: "NYECM03 – Introduction to Wireless Communication",
  college: "Sandip University",
  school: "School of Computer Sciences and Engineering",
  department: "Artificial Intelligence and Machine Learning",
  classInfo: "T.E. AIML – Division D",
  semester: "V Semester",
  academicYear: "2026–27 (Odd Semester)",
  group: "TE-AIML-D-01",
  team: [
    { name: "ALUR PRANIL REDDY", prn: "250105232019", role: "Network Architecture & Systems", initial: "AP" },
    { name: "KOMMANABOINA RAMA SWAMY", prn: "240105131203", role: "Wireless Propagation & Simulation", initial: "KR" },
    { name: "S V P K H RAMA CHANDRA VARMA", prn: "240105131187", role: "AI & Signal Processing Module", initial: "SR" },
    { name: "CHUNDRU HEMANTH", prn: "240105231340", role: "Performance Metrics & Analytics", initial: "CH" }
  ]
};

const GENERATIONS_DATA = {
  "1G": {
    id: "1G",
    name: "1G — First Generation",
    era: "1980s (Commercial launch ~1979-1981)",
    standard: "AMPS, NMT, TACS, C-Netz",
    commType: "Analog Voice Cellular Communication",
    bandwidth: "30 kHz channel bandwidth (AMPS)",
    freqBands: "800 – 900 MHz (VHF/UHF)",
    typicalDataRate: "No data service (Theoretical max modem 2.4 kbps)",
    peakDataRate: "2.4 kbps (analog acoustic coupler/fax)",
    latency: "~400 – 600 ms (analog circuit setup & switching)",
    modulation: "Frequency Modulation (FM) for voice, FSK for signaling",
    switching: "Circuit Switching",
    multipleAccess: "FDMA (Frequency Division Multiple Access)",
    coverageRadius: "Macrocells (10 – 30 km)",
    security: "Analog transmission with zero encryption; highly vulnerable to eavesdropping and electronic serial number (ESN) cloning.",
    coreTech: "Cellular frequency reuse, analog FM transceivers, basic handoff between hexagonal cells, dedicated base stations.",
    services: ["Analog voice telephony", "Basic mobile vehicular phone service", "Operator-assisted roaming"],
    improvements: "Introduced the foundational cellular concept, enabling frequency reuse and basic mobility instead of high-power single broadcast towers.",
    advantages: [
      "First true mobile commercial voice communication without fixed wires",
      "Pioneered the cellular concept and frequency reuse cluster topology",
      "Basic vehicular and portable handset mobility",
      "Laid mathematical foundation for cellular network planning"
    ],
    limitations: [
      "Pure analog transmission prone to severe noise, static, and cross-talk",
      "Extremely limited system capacity due to dedicated 30 kHz channels per active call",
      "No security or encryption; open to eavesdropping and illegal handset cloning",
      "Poor battery efficiency; bulky mobile terminals ('brick phones')",
      "No mainstream mobile digital data, SMS, or internet capability",
      "Severe co-channel and adjacent-channel interference"
    ],
    applications: "Mobile analog business voice calling, emergency vehicular dispatch, marine analog telephony."
  },
  "2G": {
    id: "2G",
    name: "2G — Second Generation",
    era: "1990s (Launched ~1991 in Finland)",
    standard: "GSM (Global System for Mobile), IS-95 (cdmaOne), D-AMPS (IS-136)",
    commType: "Digital Cellular Communication",
    bandwidth: "200 kHz carrier (GSM), 1.25 MHz (cdmaOne)",
    freqBands: "850 MHz, 900 MHz, 1800 MHz, 1900 MHz",
    typicalDataRate: "9.6 – 14.4 kbps (GSM), 40 – 64 kbps (GPRS 2.5G), 100 – 170 kbps (EDGE 2.75G)",
    peakDataRate: "64 kbps (GPRS Class 10), 384 kbps (EDGE Class 12)",
    latency: "~300 – 800 ms (packet latency over GPRS/EDGE)",
    modulation: "GMSK (GSM), QPSK / BPSK (IS-95), 8-PSK (EDGE)",
    switching: "Circuit Switching (Voice), Packet Switching added in 2.5G (GPRS core)",
    multipleAccess: "TDMA / FDMA (GSM 8 time slots per carrier), CDMA (IS-95)",
    coverageRadius: "Macro & Microcells (2 – 15 km)",
    security: "Digital authentication via SIM card, A5/1 and A5/2 stream ciphers on radio link, PIN protection.",
    coreTech: "GSM architecture: MS (Mobile Station), BSS (BTS + BSC), NSS (MSC, HLR, VLR, EIR, AUC), SMSC, SIM card standard.",
    services: ["Crystal clear digital voice", "Short Message Service (SMS - 160 chars)", "Multimedia Messaging (MMS)", "WAP mobile internet browsing"],
    improvements: "Shifted from analog to digital signaling; introduced SMS, SIM cards, international roaming, and high spectral efficiency.",
    advantages: [
      "Significantly superior voice clarity compared to noisy 1G analog FM",
      "Introduced global Short Message Service (SMS), creating a messaging revolution",
      "SIM cards enabled portable user identities and international roaming",
      "Digitally encrypted air interface eliminated casual eavesdropping",
      "High spectral capacity via TDMA/CDMA time and code multiplexing",
      "Extended mobile handset battery standby time"
    ],
    limitations: [
      "Very low data rates; downloading simple web pages took minutes",
      "High packet latency (~500 ms) made real-time multimedia impossible",
      "Limited multimedia capability (monochrome displays, simple polyphonic audio)",
      "Vulnerable to A5/1 cipher degradation and fake base stations (IMSI catchers)"
    ],
    applications: "Person-to-person SMS texting, mobile banking alerts, voice calls, basic WAP news headlines."
  },
  "3G": {
    id: "3G",
    name: "3G — Third Generation",
    era: "2000s (Commercialized ~2001 in Japan by NTT DoCoMo)",
    standard: "UMTS, WCDMA, CDMA2000 (1xEV-DO), HSPA / HSPA+",
    commType: "Mobile Broadband Multimedia Packet Network",
    bandwidth: "5 MHz channel bandwidth (WCDMA)",
    freqBands: "1.9 – 2.1 GHz, 850 / 900 / 1800 MHz",
    typicalDataRate: "384 kbps (basic WCDMA), 2 – 7 Mbps (HSDPA), 14 – 21 Mbps (HSPA+)",
    peakDataRate: "42 Mbps (Dual-Carrier HSPA+ Rel 8)",
    latency: "~100 – 150 ms (HSPA reduces to ~50-80 ms)",
    modulation: "QPSK, 16-QAM, 64-QAM (in HSPA+)",
    switching: "Dual Circuit-Switched (Voice) & Packet-Switched (Data) Core Network",
    multipleAccess: "WCDMA (Wideband CDMA with 3.84 Mcps chip rate), TD-SCDMA",
    coverageRadius: "Microcells & Picocells (1 – 5 km, cell breathing phenomenon)",
    security: "Mutual authentication (UE validates network & network validates UE), USIM card, KASUMI 128-bit encryption cipher.",
    coreTech: "NodeB, RNC (Radio Network Controller), SGSN, GGSN, Packet Switched IP backbone, Power Control at 1500 Hz.",
    services: ["Mobile internet broadband", "Early video calling (3G-324M)", "App store ecosystems", "Music/video streaming", "Location-based GPS apps"],
    improvements: "Transformed mobile phones into web-connected smartphones; enabled video calling, app downloads, and constant packet data.",
    advantages: [
      "Enabled the modern smartphone boom (iPhone 3G, Android revolution)",
      "Reliable web browsing, email with attachments, and app store downloads",
      "First commercial mobile video telephony and digital audio streaming",
      "Mutual cryptographic authentication prevented fake base stations",
      "Soft and softer handoffs via wideband spread spectrum"
    ],
    limitations: [
      "High spectrum license auction costs for telecom operators",
      "Cell breathing effect: cell coverage shrinks under heavy user data load",
      "High handset battery drain compared to 2G",
      "Split circuit-switched voice / packet-switched data architecture added complexity"
    ],
    applications: "Smartphones, mobile GPS mapping, social media browsing (Facebook, early YouTube), mobile email."
  },
  "4G": {
    id: "4G",
    name: "4G — Fourth Generation",
    era: "2010s (Deployed ~2009-2011, standard LTE Rel 8/10)",
    standard: "LTE (Long Term Evolution), LTE-Advanced, LTE-Advanced Pro, WiMAX (802.16m)",
    commType: "All-IP High-Speed Mobile Broadband",
    bandwidth: "Scalable 1.4, 3, 5, 10, 15, 20 MHz (up to 100 MHz via Carrier Aggregation)",
    freqBands: "700 MHz, 800 MHz, 1800 MHz, 2100 MHz, 2300 MHz, 2600 MHz",
    typicalDataRate: "20 – 50 Mbps downlink, 10 – 25 Mbps uplink",
    peakDataRate: "100 Mbps (high mobility), 1 Gbps (LTE-A Cat 16 stationary)",
    latency: "~20 – 50 ms (sub-50 ms round trip time)",
    modulation: "QPSK, 16-QAM, 64-QAM, 256-QAM",
    switching: "Pure All-IP Packet Switching (Circuit-switching completely eliminated)",
    multipleAccess: "OFDMA (Downlink - Orthogonal Frequency Division Multiple Access), SC-FDMA (Uplink)",
    coverageRadius: "Heterogeneous Networks (HetNets: Macrocells, Small Cells, Picocells 500m – 5km)",
    security: "EPS-AKA authentication, 128-bit / 256-bit AES & SNOW 3G encryption, IPsec tunneling for backhaul.",
    coreTech: "EPC (Evolved Packet Core): MME, SGW, PGW, HSS; eNodeB flat RAN, 4x4 / 8x8 MIMO, Carrier Aggregation, VoLTE.",
    services: ["High-Definition (HD) 1080p/4K video streaming", "VoLTE (Voice over LTE) crystal HD voice", "Online multiplayer gaming", "Cloud SaaS apps", "Video conferencing (Zoom/Teams)"],
    improvements: "Eliminated legacy circuit-switched infrastructure; delivered high-speed multi-megabit mobile broadband with low latency.",
    advantages: [
      "All-IP flat architecture simplified network hierarchy and minimized latency",
      "Smooth buffer-free Full HD and 4K mobile video streaming (Netflix, YouTube)",
      "High spectral efficiency via OFDMA eliminating multipath inter-symbol interference",
      "Carrier Aggregation allows bonding non-contiguous spectrum bands",
      "VoLTE delivers superior high-definition voice and ultra-fast call connection"
    ],
    limitations: [
      "Still struggles with dense crowds (stadiums, festivals) causing radio congestion",
      "Latency (~30ms) is too high for autonomous vehicles and haptic tele-surgery",
      "Energy consumption of base stations under maximum continuous RF transmission",
      "Sub-optimal support for billions of battery-constrained low-power IoT sensors"
    ],
    applications: "Ride-hailing (Uber), HD streaming, mobile commerce, live video broadcasting, collaborative cloud office apps."
  },
  "5G": {
    id: "5G",
    name: "5G — Fifth Generation",
    era: "2020s+ (Commercial rollout ~2019-present, 3GPP Rel 15/16/17/18)",
    standard: "5G NR (New Radio), Standalone (SA) & Non-Standalone (NSA) architectures",
    commType: "Intelligent, Heterogeneous, Ultra-Dense Wireless Ecosystem",
    bandwidth: "Up to 100 MHz (Sub-6 GHz FR1) and up to 400 – 800 MHz (mmWave FR2)",
    freqBands: "Low-Band (<1 GHz), Mid-Band / C-Band (3.3 – 3.8 GHz), High-Band / mmWave (24 – 40+ GHz)",
    typicalDataRate: "150 – 500 Mbps (Mid-band), 1 – 3 Gbps (mmWave typical)",
    peakDataRate: "10 – 20 Gbps (theoretical peak downlink per IMT-2020 specification)",
    latency: "<1 ms (URLLC air-interface limit), 1 – 5 ms end-to-end",
    modulation: "QPSK, 16-QAM, 64-QAM, 256-QAM, with configurable numerology (subcarrier spacing 15 to 120 kHz)",
    switching: "Service-Based Architecture (SBA), Cloud-Native Virtualized All-IP Packet Slicing",
    multipleAccess: "Scalable OFDMA (flexible numerology) with DFT-s-OFDM for uplink, dynamic TDD",
    coverageRadius: "Ultra-dense small cells (50 – 300 m for mmWave), Macro coverage via Sub-1GHz",
    security: "5G-AKA & EAP-AKA' authentication, SUPI/SUCI (Subscription Concealed Identifier) encryption preventing IMSI catchers, Zero Trust architecture, 256-bit encryption.",
    coreTech: "Three IMT-2020 Pillars (eMBB, URLLC, mMTC), Network Slicing, Massive MIMO (64T64R), 3D Beamforming, Multi-Access Edge Computing (MEC), Open RAN (O-RAN).",
    services: [
      "eMBB: Ultra-fast mobile broadband (8K AR/VR, holographic calls)",
      "URLLC: Mission-critical autonomous vehicles (C-V2X), remote telesurgery, smart electrical grid",
      "mMTC: Massive IoT (1 million devices/km²), smart cities, precision agriculture"
    ],
    improvements: "Moves beyond human smartphone connectivity into an intelligent nervous system for industry, autonomous machines, and critical infrastructure.",
    advantages: [
      "Extreme peak speeds (10-20 Gbps) and ultra-low latency (<1 ms URLLC)",
      "Network Slicing creates customized virtual networks on shared physical infrastructure",
      "Massive connection density supports up to 1,000,000 IoT devices per square kilometer",
      "3D Beamforming focuses RF energy directly at active users, drastically reducing waste",
      "Edge Computing (MEC) brings cloud compute within milliseconds of end devices",
      "Enhanced user privacy using SUCI prevents rogue IMSI stingray tracking"
    ],
    limitations: [
      "High millimeter-wave (mmWave) frequencies suffer severe atmospheric absorption and cannot penetrate foliage, walls, or human bodies",
      "Requires massive deployment of small cell base stations every 100-200 meters",
      "Significant capital expenditure (CapEx) for optical fiber fronthaul and base stations",
      "High device thermal load and power dissipation during continuous gigabit transmission"
    ],
    applications: "Autonomous driving, robotic telesurgery, smart factory automation (Industry 4.0), smart city grids, immersive metaverse AR/VR."
  }
};

const COMPARISON_MATRIX = [
  {
    feature: "Generation & Era",
    oneG: "1G (1980s)",
    twoG: "2G (1990s)",
    threeG: "3G (2000s)",
    fourG: "4G (2010s)",
    fiveG: "5G (2020s+)"
  },
  {
    feature: "Communication Type",
    oneG: "Analog Voice Cellular",
    twoG: "Digital Voice & Basic Data",
    threeG: "Mobile Broadband Packet Data",
    fourG: "All-IP High-Speed Broadband",
    fiveG: "Intelligent Multi-Service Ecosystem"
  },
  {
    feature: "Main Services",
    oneG: "Voice telephony only",
    twoG: "Digital voice, SMS text, WAP",
    threeG: "Mobile web, video calling, apps",
    fourG: "HD 4K streaming, VoLTE, cloud apps",
    fiveG: "eMBB, URLLC, mMTC, Slicing"
  },
  {
    feature: "Typical Data Rate",
    oneG: "None (~2.4 kbps modem)",
    twoG: "9.6 – 64 kbps (170 kbps EDGE)",
    threeG: "384 kbps – 7.2 Mbps (21 Mbps HSPA+)",
    fourG: "20 – 50 Mbps",
    fiveG: "150 – 1000+ Mbps"
  },
  {
    feature: "Theoretical Peak Rate",
    oneG: "2.4 kbps",
    twoG: "384 kbps (EDGE)",
    threeG: "42 Mbps (DC-HSPA+)",
    fourG: "1 Gbps (LTE-Advanced)",
    fiveG: "10 – 20 Gbps (IMT-2020 Spec)"
  },
  {
    feature: "Average Latency",
    oneG: "N/A (~500 ms circuit setup)",
    twoG: "~300 – 800 ms",
    threeG: "~100 – 150 ms",
    fourG: "~20 – 50 ms",
    fiveG: "<1 – 5 ms (URLLC < 1ms)"
  },
  {
    feature: "Major Technology",
    oneG: "AMPS, NMT, TACS",
    twoG: "GSM, IS-95 CDMA, GPRS",
    threeG: "WCDMA, UMTS, EV-DO, HSPA",
    fourG: "LTE, LTE-A, OFDMA, MIMO",
    fiveG: "5G NR, Massive MIMO, Slicing"
  },
  {
    feature: "Multiple Access",
    oneG: "FDMA",
    twoG: "TDMA / CDMA",
    threeG: "CDMA (WCDMA / CDMA2000)",
    fourG: "OFDMA (DL) / SC-FDMA (UL)",
    fiveG: "Flexible Scalable OFDMA"
  },
  {
    feature: "Frequency Bands",
    oneG: "800 – 900 MHz",
    twoG: "850, 900, 1800, 1900 MHz",
    threeG: "1.9 – 2.1 GHz",
    fourG: "700 MHz – 2.6 GHz",
    fiveG: "Sub-1GHz, 3.5GHz, 24-40GHz mmWave"
  },
  {
    feature: "Switching Architecture",
    oneG: "Circuit Switching",
    twoG: "Circuit (Voice) + Packet (2.5G)",
    threeG: "Hybrid Circuit / Packet Core",
    fourG: "All-IP Packet Switched Core (EPC)",
    fiveG: "Cloud-Native Service-Based (SBA)"
  },
  {
    feature: "Device Connection Density",
    oneG: "Low (~few per cell)",
    twoG: "Thousands / cell",
    threeG: "Tens of thousands / cell",
    fourG: "~100,000 devices / km²",
    fiveG: "1,000,000 devices / km² (mMTC)"
  },
  {
    feature: "Security Architecture",
    oneG: "No encryption; open analog",
    twoG: "A5/1 cipher, SIM authentication",
    threeG: "Mutual authentication, KASUMI",
    fourG: "EPS-AKA, 128/256-bit AES, IPsec",
    fiveG: "SUCI Privacy, Zero Trust, 256-bit"
  },
  {
    feature: "Major Innovation",
    oneG: "Cellular concept & Frequency reuse",
    twoG: "Digital signaling, SMS & SIM cards",
    threeG: "Mobile broadband & Smartphone apps",
    fourG: "Flat All-IP network & HD streaming",
    fiveG: "Network slicing, URLLC & Massive IoT"
  }
];

const DATA_RATES_CHART = [
  { gen: "1G", year: 1981, typicalKbps: 2.4, peakKbps: 2.4, label: "2.4 kbps", tech: "AMPS" },
  { gen: "2G", year: 1991, typicalKbps: 14.4, peakKbps: 64, label: "14.4 - 64 kbps", tech: "GSM / GPRS" },
  { gen: "2.5G", year: 2000, typicalKbps: 115, peakKbps: 384, label: "384 kbps", tech: "EDGE" },
  { gen: "3G", year: 2001, typicalKbps: 2000, peakKbps: 7200, label: "2 - 7.2 Mbps", tech: "WCDMA / HSPA" },
  { gen: "3.5G", year: 2008, typicalKbps: 14000, peakKbps: 42000, label: "14 - 42 Mbps", tech: "HSPA+ Dual Carrier" },
  { gen: "4G", year: 2011, typicalKbps: 35000, peakKbps: 150000, label: "35 - 150 Mbps", tech: "LTE Rel 8" },
  { gen: "4.5G", year: 2015, typicalKbps: 100000, peakKbps: 1000000, label: "100 Mbps - 1 Gbps", tech: "LTE-Advanced Pro" },
  { gen: "5G Sub-6", year: 2020, typicalKbps: 300000, peakKbps: 3000000, label: "300 Mbps - 3 Gbps", tech: "5G NR Mid-band" },
  { gen: "5G mmWave", year: 2023, typicalKbps: 1500000, peakKbps: 20000000, label: "1.5 - 20 Gbps", tech: "5G NR mmWave" }
];

const LATENCY_COMPARISON = [
  { gen: "1G", latencyMs: 500, label: "~500 ms", color: "#ef4444", desc: "Analog circuit switching call setup latency" },
  { gen: "2G", latencyMs: 350, label: "300 - 800 ms", color: "#f97316", desc: "Packet delay over GPRS / EDGE radio link" },
  { gen: "3G", latencyMs: 120, label: "100 - 150 ms", color: "#eab308", desc: "WCDMA round trip time; acceptable for slow web" },
  { gen: "4G", latencyMs: 35, label: "20 - 50 ms", color: "#06b6d4", desc: "LTE All-IP architecture; enables HD video & gaming" },
  { gen: "5G URLLC", latencyMs: 1, label: "<1 - 5 ms", color: "#10b981", desc: "Ultra-Reliable Low-Latency Communication" }
];

const REAL_WORLD_APPLICATIONS = [
  {
    category: "Healthcare",
    gen: "5G",
    title: "Remote Robotic Tele-Surgery",
    description: "Surgeons operating robotic arms across thousands of miles require sub-millisecond tactile haptic feedback to prevent tissue damage.",
    example: "First 5G remote human brain and orthopedic surgeries successfully conducted in real time without lag.",
    icon: "fa-heart-pulse",
    metrics: { latency: "< 2 ms", reliability: "99.9999%", speed: "100+ Mbps" }
  },
  {
    category: "Autonomous Vehicles",
    gen: "5G",
    title: "Cellular Vehicle-to-Everything (C-V2X)",
    description: "Self-driving cars communicate with other vehicles, smart traffic lights, and pedestrians to negotiate blind intersections and emergency braking.",
    example: "At 100 km/h, 5G reduces vehicle braking reaction distance from 1.4 meters (4G) down to less than 3 centimeters.",
    icon: "fa-car-side",
    metrics: { latency: "< 5 ms", speed: "50 Mbps", density: "High Mobility" }
  },
  {
    category: "Smart Cities",
    gen: "5G",
    title: "Intelligent Municipal Infrastructure",
    description: "Massive deployments of millions of sensors monitor water grids, air pollution, structural bridge health, and adaptive street lighting.",
    example: "Over 100,000 smart water meters per square kilometer communicating without cellular network congestion via mMTC.",
    icon: "fa-city",
    metrics: { density: "1M devices/km²", batteryLife: "10+ years", latency: "Non-critical" }
  },
  {
    category: "Industry & Manufacturing",
    gen: "5G",
    title: "Industry 4.0 Smart Factory Automation",
    description: "Wires are replaced with ultra-reliable wireless links controlling autonomous guided vehicles (AGVs), CNC machines, and digital twins.",
    example: "Automated warehouse logistics with hundreds of wireless swarm robots synchronizing in real time.",
    icon: "fa-industry",
    metrics: { latency: "< 1 ms", reliability: "99.999%", speed: "1 Gbps" }
  },
  {
    category: "Entertainment",
    gen: "4G / 5G",
    title: "8K Cloud Gaming & Holographic AR/VR",
    description: "Renders complex 3D graphics in cloud edge servers and streams pixels to lightweight glasses, eliminating motion sickness.",
    example: "Zero-latency cloud gaming on smartphones (Xbox Cloud, GeForce NOW) and multi-angle 360-degree stadium live streaming.",
    icon: "fa-gamepad",
    metrics: { latency: "< 15 ms", speed: "100 - 500 Mbps", jitter: "< 2 ms" }
  },
  {
    category: "Emergency & Disaster",
    gen: "4G / 5G",
    title: "Mission-Critical Public Safety Networks",
    description: "Dedicated priority slices ensure first responders (firefighters, police, paramedics) retain 100% throughput during public emergencies.",
    example: "FirstNet and emergency drone swarm relays providing instant mobile mesh coverage during natural floods or earthquakes.",
    icon: "fa-truck-medical",
    metrics: { priority: "Guaranteed QoS", slicing: "Preemptive Slicing", reliability: "99.999%" }
  },
  {
    category: "Agriculture",
    gen: "3G / 4G / 5G",
    title: "Precision Farming & Autonomous Drones",
    description: "Soil moisture probes, autonomous tractors, and multispectral drone imagery optimize fertilizer usage and water conservation.",
    example: "Autonomous John Deere tractors guided by high-precision RTK GPS and 5G low-latency telemetry.",
    icon: "fa-seedling",
    metrics: { range: "Wide Area Macro", power: "Ultra-low power IoT", latency: "Moderate" }
  },
  {
    category: "Education",
    gen: "4G / 5G",
    title: "Immersive Virtual Classrooms & Telepresence",
    description: "Students participate in spatial 3D science dissections and engineering labs with remote professors via holographic avatars.",
    example: "Medical students performing complex virtual heart dissections simultaneously from different continents.",
    icon: "fa-graduation-cap",
    metrics: { speed: "250 Mbps", latency: "< 20 ms", format: "Volumetric 3D" }
  },
  {
    category: "Smart Homes",
    gen: "2G / 3G / 4G / 5G",
    title: "Pervasive Home Automation & Matter Protocol",
    description: "Interconnection of security cameras, smart locks, thermostats, and appliances via Zigbee, Wi-Fi 6, and 5G fixed wireless access (FWA).",
    example: "5G Home Internet replacing optical fiber with multi-gigabit wireless millimeter-wave modems.",
    icon: "fa-house-signal",
    metrics: { throughput: "300 - 1000 Mbps", coverage: "Indoor FWA", devices: "50+ nodes" }
  },
  {
    category: "Transportation & Logistics",
    gen: "3G / 4G",
    title: "Fleet Tracking & Supply Chain Cold-Chain",
    description: "Continuous telemetry tracking refrigerated vaccine containers, cargo containers, and commercial trucking routes worldwide.",
    example: "Real-time temperature and shock alerts on sensitive pharmaceuticals transported across shipping lanes.",
    icon: "fa-boxes-packing",
    metrics: { coverage: "Global Roaming", power: "Years on Battery", tech: "LTE-M / NB-IoT" }
  },
  {
    category: "Telephony & Messaging",
    gen: "1G / 2G",
    title: "Universal Mobile Voice & SMS",
    description: "The pioneering foundation that allowed humanity to communicate anywhere on earth using voice calls and 160-character text messages.",
    example: "Two-factor authentication (2FA) SMS codes and emergency disaster broadcast text alerts.",
    icon: "fa-comments",
    metrics: { payload: "160 characters", reliability: "Store-and-forward", tech: "GSM SS7" }
  },
  {
    category: "IoT & Utilities",
    gen: "4G / 5G",
    title: "Smart Electrical Grid & Renewable Management",
    description: "Balancing microgrids, solar feed-in fluctuation, and automated high-voltage circuit breaker trip signals within milliseconds.",
    example: "Substation synchrophasor PMU measurements synchronized across electrical power grids via 5G URLLC.",
    icon: "fa-bolt",
    metrics: { latency: "< 4 ms", jitter: "< 10 µs", reliability: "99.9999%" }
  }
];

const QUIZ_QUESTIONS = [
  {
    id: 1,
    topic: "1G Basics",
    question: "Which transmission technology was exclusively used for voice in First Generation (1G) cellular networks?",
    options: ["Digital Packet Switching", "Analog Frequency Modulation (FM)", "Orthogonal Frequency Division Multiplexing", "Wideband Code Division Multiple Access"],
    answer: 1,
    explanation: "1G networks (such as AMPS and TACS) relied entirely on analog Frequency Modulation (FM) for voice transmission, with FSK used only for supervisory signaling."
  },
  {
    id: 2,
    topic: "2G Innovation",
    question: "What was the most significant architectural paradigm shift introduced by 2G (GSM) over 1G?",
    options: ["Transition from analog to digital cellular transmission and introduction of SIM cards & SMS", "Introduction of millimeter wave spectrum", "Elimination of cell towers in favor of satellites", "Pure All-IP packet switching core"],
    answer: 0,
    explanation: "2G transformed mobile communication from analog to digital, introducing SIM cards, cryptographic security on the radio link, and Short Message Service (SMS)."
  },
  {
    id: 3,
    topic: "Cellular Concept",
    question: "In cellular network engineering, what is the primary purpose of 'frequency reuse'?",
    options: ["To increase handset battery life", "To reuse the same radio frequencies in non-adjacent cells to increase total system capacity", "To prevent mobile phones from connecting to Wi-Fi", "To eliminate the need for base station antennas"],
    answer: 1,
    explanation: "Frequency reuse allows the same set of carrier frequencies to be reused in geographically separated cells (clusters) without causing unacceptable co-channel interference, drastically expanding capacity."
  },
  {
    id: 4,
    topic: "3G Evolution",
    question: "Which multiple access technique formed the foundation of 3G UMTS networks?",
    options: ["FDMA", "TDMA", "WCDMA (Wideband Code Division Multiple Access)", "OFDMA"],
    answer: 2,
    explanation: "3G UMTS utilized WCDMA with a 3.84 Mcps chip rate and 5 MHz channel bandwidth, allowing multiple users to share the same frequency band separated by orthogonal pseudo-noise codes."
  },
  {
    id: 5,
    topic: "4G Architecture",
    question: "4G LTE completely eliminated which legacy telephone switching mechanism?",
    options: ["Packet Switching", "Circuit Switching", "IP Routing", "Time Division Multiplexing"],
    answer: 1,
    explanation: "4G LTE eliminated legacy circuit-switched cores entirely in favor of the All-IP Evolved Packet Core (EPC). Voice is handled as packetized IP data via VoLTE (Voice over LTE)."
  },
  {
    id: 6,
    topic: "4G Multiplexing",
    question: "Why does 4G LTE utilize SC-FDMA instead of OFDMA in the uplink (from phone to cell tower)?",
    options: ["SC-FDMA has a lower Peak-to-Average Power Ratio (PAPR), saving mobile battery and RF power amplifier efficiency", "SC-FDMA offers 10x higher data rates", "SC-FDMA is cheaper to implement in software", "OFDMA is prohibited on uplink frequencies by ITU-R"],
    answer: 0,
    explanation: "SC-FDMA (Single Carrier FDMA) exhibits a significantly lower PAPR than OFDMA. This avoids severe non-linear distortion in the mobile handset's power amplifier, conserving battery life."
  },
  {
    id: 7,
    topic: "5G Pillars",
    question: "Which of the following is NOT one of the three primary usage scenarios defined by ITU-R IMT-2020 for 5G?",
    options: ["eMBB (Enhanced Mobile Broadband)", "URLLC (Ultra-Reliable Low-Latency Communication)", "mMTC (Massive Machine-Type Communication)", "aCS (Analog Circuit Switched Telephony)"],
    answer: 3,
    explanation: "The three definitive ITU-R 5G pillars are eMBB (high speed), URLLC (mission-critical sub-millisecond latency), and mMTC (massive IoT). Analog Circuit Switching is an obsolete 1G technology."
  },
  {
    id: 8,
    topic: "5G Network Slicing",
    question: "What is 'Network Slicing' in 5G standalone architecture?",
    options: ["Physically cutting fiber optic cables for maintenance", "Creating multiple virtual, isolated end-to-end networks customized for specific QoS requirements on shared physical hardware", "Dividing mobile handsets into smaller pieces", "Splitting cell towers between two competing operators"],
    answer: 1,
    explanation: "Network Slicing uses NFV (Network Functions Virtualization) and SDN to multiplex virtualized independent logical networks (e.g. an autonomous vehicle slice vs an IoT sensor slice) on common physical infrastructure."
  },
  {
    id: 9,
    topic: "Wave Physics",
    question: "According to the fundamental electromagnetic wave equation λ = c / f, what happens to wavelength as frequency increases?",
    options: ["Wavelength increases proportionally", "Wavelength remains unchanged", "Wavelength decreases inversely", "Wavelength drops to zero immediately"],
    answer: 2,
    explanation: "Because the speed of light c is constant (~3 × 10⁸ m/s), wavelength λ is inversely proportional to frequency f (λ = c / f). Higher frequency produces shorter physical wavelengths."
  },
  {
    id: 10,
    topic: "Free Space Path Loss",
    question: "According to the Free-Space Path Loss (FSPL) equation, what happens to signal attenuation when the distance between transmitter and receiver doubles?",
    options: ["Path loss increases by approximately 6 dB (signal power drops to one-quarter)", "Path loss decreases by half", "Path loss increases by 30 dB", "Signal power remains constant"],
    answer: 0,
    explanation: "FSPL follows the inverse-square law (20 log10(d)). Doubling the distance (d × 2) results in 20 × log10(2) ≈ +6.02 dB additional loss, meaning received power drops to 1/4 of previous power."
  },
  {
    id: 11,
    topic: "Fading Channels",
    question: "What physical propagation phenomenon causes multi-path fading in wireless channels?",
    options: ["Only atmospheric oxygen absorption", "Multiple copies of the transmitted signal arriving at the receiver with different delays and phases due to reflection, diffraction, and scattering", "Handset display brightness settings", "Solar flares altering base station software"],
    answer: 1,
    explanation: "Multipath fading occurs when radio waves reflect off buildings, hills, and obstacles. The multiple arriving paths interfere constructively or destructively depending on relative phase shifts, creating rapid fluctuations in signal strength."
  },
  {
    id: 12,
    topic: "Rayleigh vs Rician",
    question: "When is a Rician fading channel model used instead of a Rayleigh fading model?",
    options: ["When there is a strong dominant Line-of-Sight (LOS) path between transmitter and receiver", "When there are zero obstacles whatsoever", "When the signal frequency is strictly below 100 kHz", "When communicating underwater only"],
    answer: 0,
    explanation: "Rayleigh fading assumes non-line-of-sight (NLOS) with no dominant path. Rician fading is used when a strong Line-of-Sight (LOS) or specular path is present alongside multipath scatterers (parameterized by the K-factor)."
  },
  {
    id: 13,
    topic: "Noise and Interference",
    question: "What is the difference between thermal noise (AWGN) and co-channel interference?",
    options: ["Noise is generated by internal thermal agitation of electrons, whereas interference originates from other transmitters operating on the same frequency", "Noise only occurs in 5G, while interference only occurred in 1G", "Noise can be completely eliminated with an antenna, interference cannot", "They are identical mathematical concepts with different names"],
    answer: 0,
    explanation: "Thermal noise (AWGN) is an inescapable physical thermodynamic phenomenon (kTB). Co-channel interference arises from unwanted radio signals transmitted by other base stations or users on the same frequency."
  },
  {
    id: 14,
    topic: "Antennas & Beamforming",
    question: "What is the primary advantage of Massive MIMO 3D Beamforming in 5G compared to legacy omnidirectional antennas?",
    options: ["It radiates radio energy equally in all directions for universal coverage", "It concentrates RF energy into narrow directed beams focused specifically toward active users, increasing SNR and reducing interference", "It eliminates the need for radio frequency transceivers", "It lowers base station height to ground level"],
    answer: 1,
    explanation: "Massive MIMO utilizes large antenna arrays (e.g. 64T64R) to dynamically synthesize narrow directional beams toward specific user terminals. This maximizes signal-to-noise ratio and minimizes interference to neighbors."
  },
  {
    id: 15,
    topic: "Security Evolution",
    question: "Which critical security flaw in 2G/3G/4G was resolved in 5G Standalone by introducing the Subscription Concealed Identifier (SUCI)?",
    options: ["Weak password requirements", "Vulnerability to rogue IMSI Catchers ('Stingrays') that intercepted unencrypted subscriber identities over the air", "Lack of SIM cards", "Inability to use Wi-Fi"],
    answer: 1,
    explanation: "In 2G-4G, the permanent IMSI was broadcast in cleartext during initial network attach, enabling IMSI catchers (Stingrays) to track users. In 5G, the mobile encrypts the SUPI using the operator's public key to create SUCI before transmission."
  },
  {
    id: 16,
    topic: "Latency Impact",
    question: "Why is ultra-low latency (<1 ms) strictly required for autonomous vehicle platooning and collision avoidance?",
    options: ["To download movies faster while driving", "At high highway speeds, a 100 ms delay translates to several meters of unbraked travel before the car reacts to an emergency stop", "To save car battery power", "Because vehicle sensors cannot operate above 2 ms"],
    answer: 1,
    explanation: "A vehicle traveling at 120 km/h covers 3.33 cm every single millisecond. A 100 ms network lag means the vehicle travels 3.3 meters before even receiving an emergency braking signal from a lead car!"
  },
  {
    id: 17,
    topic: "AI in Wireless",
    question: "How does Artificial Intelligence / Deep Reinforcement Learning optimize 5G Radio Resource Management (RRM)?",
    options: ["By predicting user traffic patterns, channel variations, and mobility to dynamically allocate resource blocks and beam angles in real-time", "By manually editing XML configuration files once a year", "By replacing all radio towers with computer servers", "By turning off the entire cellular network during the day"],
    answer: 0,
    explanation: "AI models (like DRL agents) continuously observe channel state information (CSI) and user traffic loads to optimize subcarrier allocation, modulation schemes, beam directions, and sleep modes far faster than static heuristic algorithms."
  },
  {
    id: 18,
    topic: "Spectrum Bands",
    question: "Why does millimeter-wave (mmWave) 5G spectrum (24 GHz - 40 GHz) deliver gigabit speeds but have very limited propagation range?",
    options: ["High frequency allows massive channel bandwidth (up to 400 MHz), but experiences severe free-space attenuation, atmospheric oxygen absorption, and cannot penetrate obstacles", "mmWave frequencies are restricted by law from traveling more than 10 meters", "Cell towers deliberately lower power to avoid blinding users", "Because mmWave signals travel at one-tenth the speed of light"],
    answer: 0,
    explanation: "Bandwidth governs capacity (Shannon-Hartley theorem); mmWave offers huge contiguous bandwidth. However, very high frequencies suffer massive path loss and are easily blocked by walls, glass, trees, and even heavy rain."
  },
  {
    id: 19,
    topic: "IoT Technologies",
    question: "Which 3GPP cellular standard was engineered specifically for low-power, low-data-rate, long-battery-life IoT sensor devices?",
    options: ["LTE Cat 16", "NB-IoT (Narrowband IoT)", "VoLTE", "5G eMBB mmWave"],
    answer: 1,
    explanation: "NB-IoT (Narrowband IoT) operates in a narrow 180 kHz carrier with deep indoor penetration, minimal transceiver complexity, and power saving modes (PSM/eDRX) enabling up to 10 years of battery life."
  },
  {
    id: 20,
    topic: "Short Range Tech",
    question: "What is the defining network topology of Zigbee (IEEE 802.15.4) that makes it popular for smart home automation?",
    options: ["Star topology with single point of failure", "Self-healing, multi-hop Mesh network topology where routers forward packets for neighboring nodes", "Linear daisy-chain only", "Pure point-to-point analog broadcast"],
    answer: 1,
    explanation: "Zigbee utilizes a low-power mesh networking topology with Coordinators, Routers, and End Devices. If one router node fails, packets dynamically reroute through adjacent nodes, ensuring resilient home coverage."
  },
  {
    id: 21,
    topic: "Satellite Communications",
    question: "Why do Low Earth Orbit (LEO) satellite constellations (e.g. Starlink) have much lower latency than Geostationary (GEO) satellites?",
    options: ["LEO satellites travel faster than the speed of light", "LEO satellites orbit at 500-1,200 km altitude compared to GEO at 35,786 km, drastically reducing electromagnetic propagation time", "GEO satellites do not use radio waves", "LEO satellites connect with copper cables to the ground"],
    answer: 1,
    explanation: "Radio waves travel at ~300,000 km/s. A round-trip to GEO (35,786 km each way) introduces an unavoidable physical propagation delay of ~240-280 ms, whereas LEO (~550 km) introduces only ~15-25 ms round-trip delay."
  },
  {
    id: 22,
    topic: "Wi-Fi Spectrum",
    question: "In the 2.4 GHz Wi-Fi spectrum, why are channels 1, 6, and 11 universally recommended in North America and standard deployments?",
    options: ["They are the only channels with legal licenses", "They are the only three standard 20 MHz channels that do not overlap or cause adjacent-channel interference with each other", "Channels 2 through 5 are reserved for military submarines", "They consume half the electrical power of other channels"],
    answer: 1,
    explanation: "2.4 GHz Wi-Fi channels are spaced 5 MHz apart, but each transmission occupies ~20-22 MHz of bandwidth. Channels 1, 6, and 11 have sufficient spectral separation (25 MHz apart) to operate simultaneously without overlapping."
  }
];

const FLASHCARDS_DATA = [
  {
    id: 1,
    term: "1G (First Generation)",
    front: "What is 1G and what was its core technological basis?",
    back: "First-generation analog cellular voice communication introduced in the 1980s (AMPS, TACS). It pioneered the cellular frequency-reuse concept and basic mobility, but had no digital encryption or mainstream data capabilities."
  },
  {
    id: 2,
    term: "2G (Second Generation)",
    front: "What key innovations distinguished 2G from 1G?",
    back: "Transitioned from analog to digital cellular signaling (GSM, CDMA). Introduced digital voice clarity, SIM cards, Short Message Service (SMS), radio link encryption (A5/1), and basic packet data (GPRS/EDGE)."
  },
  {
    id: 3,
    term: "3G (Third Generation)",
    front: "What was the primary breakthrough of 3G networks?",
    back: "Mobile broadband multimedia communication based on WCDMA/HSPA. Enabled mobile web browsing, app store ecosystems, early video calls, and transformed phones into web-connected smartphones."
  },
  {
    id: 4,
    term: "4G (Fourth Generation)",
    front: "What is the defining architecture of 4G LTE?",
    back: "An All-IP flat packet architecture (Evolved Packet Core) that eliminated circuit switching entirely. Uses OFDMA downlink and SC-FDMA uplink, enabling buffer-free HD streaming, VoLTE, and sub-50ms latency."
  },
  {
    id: 5,
    term: "5G (Fifth Generation)",
    front: "What are the 3 foundational pillars of 5G (IMT-2020)?",
    back: "1. eMBB (Enhanced Mobile Broadband - up to 20 Gbps)\n2. URLLC (Ultra-Reliable Low-Latency Communication - <1ms)\n3. mMTC (Massive Machine-Type Communication - 1M devices/km²)."
  },
  {
    id: 6,
    term: "Frequency Reuse",
    front: "What is Frequency Reuse in cellular engineering?",
    back: "The technique of using the same radio frequencies in geographically separated cells (clusters) without causing co-channel interference, allowing infinite theoretical capacity expansion as cells become smaller."
  },
  {
    id: 7,
    term: "Multipath Fading",
    front: "What causes Multipath Fading in a wireless channel?",
    back: "Signals reflecting, diffracting, and scattering off obstacles arrive at the receiver via multiple paths with differing delays and phase shifts, interfering constructively or destructively to cause rapid signal dips."
  },
  {
    id: 8,
    term: "Free-Space Path Loss (FSPL)",
    front: "What is Free-Space Path Loss (FSPL) and its formula?",
    back: "The attenuation of RF power as an electromagnetic wave spreads in free space. Expressed as:\nFSPL(dB) = 20 log10(d) + 20 log10(f) + 20 log10(4π/c). Power drops by ~6 dB each time distance doubles."
  },
  {
    id: 9,
    term: "Wavelength (λ = c / f)",
    front: "How are Frequency and Wavelength related?",
    back: "Inversely related by the speed of light c (3 × 10⁸ m/s): λ = c / f. Higher frequencies have shorter wavelengths (e.g. 900 MHz ≈ 33 cm, while 30 GHz mmWave ≈ 10 mm)."
  },
  {
    id: 10,
    term: "Network Slicing",
    front: "What is 5G Network Slicing?",
    back: "A software architecture utilizing SDN/NFV to carve independent, isolated virtual networks atop shared physical infrastructure, guaranteeing customized latency, security, and bandwidth for specific use cases."
  },
  {
    id: 11,
    term: "Massive MIMO & Beamforming",
    front: "What is Massive MIMO with Beamforming?",
    back: "Using dozens or hundreds of antenna elements (e.g. 64T64R) to shape and direct radio energy into focused, steerable spatial beams directly toward active users rather than broadcasting in a wide broadcast pattern."
  },
  {
    id: 12,
    term: "URLLC",
    front: "What is URLLC and why does it matter?",
    back: "Ultra-Reliable Low-Latency Communication: provides <1 ms radio latency with 99.9999% packet delivery success for mission-critical applications like autonomous driving, smart electrical grids, and tele-surgery."
  },
  {
    id: 13,
    term: "OFDMA",
    front: "What is OFDMA and why is it used in 4G/5G?",
    back: "Orthogonal Frequency Division Multiple Access: splits wide bandwidth into hundreds of closely spaced orthogonal narrowband subcarriers, effectively neutralizing multipath delay spread and inter-symbol interference."
  },
  {
    id: 14,
    term: "SUPI / SUCI Privacy",
    front: "How does 5G eliminate IMSI Catcher vulnerabilities?",
    back: "Replaces cleartext IMSI with Subscription Concealed Identifier (SUCI). The mobile device encrypts the identity using the operator's public key before transmitting over the air, preventing rogue stingrays from tracking users."
  },
  {
    id: 15,
    term: "AWGN vs Interference",
    front: "Differentiate AWGN (Noise) from Co-Channel Interference.",
    back: "AWGN is white Gaussian thermal noise intrinsic to all electronic components (kTB). Interference is unwanted human-made RF power from other transmitters radiating on the exact same carrier frequency."
  },
  {
    id: 16,
    term: "Edge Computing (MEC)",
    front: "What is Multi-Access Edge Computing (MEC)?",
    back: "Deploying cloud computing servers directly inside cellular base stations or regional aggregators, eliminating long internet backhaul delays and enabling single-digit millisecond latency for AI and AR/VR."
  }
];

const GLOSSARY_DATA = [
  {
    term: "Bandwidth",
    category: "RF Fundamentals",
    definition: "The range of frequencies within a given band used for transmitting a signal, measured in Hertz (Hz). According to Shannon's Theorem, channel capacity is directly proportional to bandwidth."
  },
  {
    term: "Frequency",
    category: "RF Fundamentals",
    definition: "The rate at which an electromagnetic wave oscillates, measured in cycles per second (Hertz, Hz). Higher frequencies provide greater bandwidth but experience higher propagation attenuation."
  },
  {
    term: "Wavelength (λ)",
    category: "RF Fundamentals",
    definition: "The physical distance over which an electromagnetic wave's shape repeats, governed by the formula λ = c / f, where c is the speed of light in vacuum."
  },
  {
    term: "Latency",
    category: "Networking",
    definition: "The time required for a data packet to travel from the source node to the destination node across the communication link, typically measured in milliseconds (ms)."
  },
  {
    term: "Modulation",
    category: "Signal Processing",
    definition: "The process of varying one or more properties of a high-frequency periodic carrier wave (amplitude, frequency, or phase) with an information-bearing modulating signal."
  },
  {
    term: "Demodulation",
    category: "Signal Processing",
    definition: "The reverse process of modulation performed at the receiver, extracting original baseband information from the received modulated carrier signal."
  },
  {
    term: "Fading",
    category: "Propagation",
    definition: "The variation of signal attenuation over time, distance, or frequency due to multipath propagation effects (reflection, diffraction, scattering) and mobile user velocity."
  },
  {
    term: "Thermal Noise (AWGN)",
    category: "Signal Processing",
    definition: "Additive White Gaussian Noise caused by random thermal motion of charge carriers inside electronic conductors, mathematically represented by power spectral density N0 = k * T."
  },
  {
    term: "Interference",
    category: "RF Fundamentals",
    definition: "Superposition of unwanted radio frequency signals on the desired carrier, categorised into Co-Channel Interference (CCI) and Adjacent Channel Interference (ACI)."
  },
  {
    term: "Radio Spectrum",
    category: "RF Fundamentals",
    definition: "The portion of the electromagnetic spectrum spanning from 3 Hz to 3000 GHz allocated by regulatory bodies (such as ITU and FCC) for wireless communications."
  },
  {
    term: "Antenna",
    category: "Hardware",
    definition: "A specialized transducer that converts guided electrical currents inside transmission lines into propagating electromagnetic waves in free space, and vice-versa."
  },
  {
    term: "Cellular Network",
    category: "Architecture",
    definition: "A radio network distributed across land areas called 'cells', each served by at least one fixed-location transceiver known as a base station or cell site."
  },
  {
    term: "GSM",
    category: "2G Standard",
    definition: "Global System for Mobile Communications: the world's most widely adopted 2G standard, introducing digital TDMA/FDMA, SIM cards, and SMS messaging."
  },
  {
    term: "CDMA",
    category: "Access Techniques",
    definition: "Code Division Multiple Access: a spread spectrum technique where multiple transmitters send simultaneous signals over the same frequency band, separated by unique orthogonal codes."
  },
  {
    term: "LTE",
    category: "4G Standard",
    definition: "Long Term Evolution: the 4G 3GPP standard based on OFDMA and an All-IP Evolved Packet Core, offering multi-megabit mobile broadband and low latency."
  },
  {
    term: "OFDMA",
    category: "Access Techniques",
    definition: "Orthogonal Frequency Division Multiple Access: a multi-user version of digital OFDM that assigns subsets of subcarriers to individual users, providing resilience against multipath delay spread."
  },
  {
    term: "Massive MIMO",
    category: "5G Technology",
    definition: "Multiple-Input Multiple-Output using large arrays of antennas (e.g., 64T64R) at the base station to serve multiple user terminals simultaneously in the same frequency band."
  },
  {
    term: "Beamforming",
    category: "5G Technology",
    definition: "A signal processing technique used in antenna arrays for directional signal transmission or reception, concentrating RF energy toward target devices to improve SNR."
  },
  {
    term: "Network Slicing",
    category: "5G Technology",
    definition: "A network virtualization architecture that allows multiplexing of virtualized and independent logical networks on the same physical infrastructure."
  },
  {
    term: "eMBB",
    category: "5G Pillars",
    definition: "Enhanced Mobile Broadband: 5G usage scenario targeting data rates of up to 10-20 Gbps for bandwidth-hungry applications like 8K video, AR, and VR."
  },
  {
    term: "URLLC",
    category: "5G Pillars",
    definition: "Ultra-Reliable Low-Latency Communication: 5G specification guaranteeing sub-millisecond radio latency with 99.999% reliability for mission-critical industrial and vehicular applications."
  },
  {
    term: "mMTC",
    category: "5G Pillars",
    definition: "Massive Machine-Type Communication: 5G specification engineered to support up to 1 million battery-operated low-power IoT devices per square kilometer."
  },
  {
    term: "Free-Space Path Loss (FSPL)",
    category: "Propagation",
    definition: "The loss in signal strength of an electromagnetic wave resulting from a line-of-sight path through free space with no obstacles, reflecting surfaces, or reflections."
  },
  {
    term: "Base Station (BTS / eNodeB / gNodeB)",
    category: "Architecture",
    definition: "The fixed transceiving equipment in a cellular network that communicates directly over the radio interface with mobile stations or user equipment (UE)."
  },
  {
    term: "Handover / Handoff",
    category: "Networking",
    definition: "The automatic process of transferring an ongoing call or active data session from one cellular channel or base station to another without user disruption."
  },
  {
    term: "Cognitive Radio",
    category: "AI & Spectrum",
    definition: "An intelligent radio system that senses its spectral environment and dynamically adapts its transmission parameters to communicate on vacant channels without interfering with licensed users."
  }
];

const REFERENCES_DATA = {
  established: [
    {
      title: "Wireless Communications: Principles and Practice (2nd Edition)",
      author: "Theodore S. Rappaport",
      publisher: "Prentice Hall PTR / Pearson",
      details: "Comprehensive textbook detailing cellular frequency reuse, multipath fading channels, mobile radio propagation models, and classical 1G-3G systems.",
      year: "2002"
    },
    {
      title: "Wireless Communications",
      author: "Andrea Goldsmith",
      publisher: "Cambridge University Press",
      details: "Mathematical foundations of wireless capacity, multi-antenna MIMO systems, spread spectrum CDMA, and digital modulation techniques.",
      year: "2005"
    },
    {
      title: "3GPP Technical Specification 36.300: E-UTRA and E-UTRAN Overall Description (Rel 8-15)",
      author: "3rd Generation Partnership Project (3GPP)",
      publisher: "ETSI Standards",
      details: "Definitive technical specifications for 4G LTE physical layer OFDMA/SC-FDMA, MIMO, and Evolved Packet Core (EPC) network architecture.",
      year: "2008–2018"
    },
    {
      title: "Recommendation ITU-R M.2083-0: IMT Vision - Framework and overall objectives of the future development of IMT for 2020 and beyond",
      author: "International Telecommunication Union (ITU-R)",
      publisher: "ITU Geneva",
      details: "Establishes the three definitive pillars of 5G: eMBB, URLLC, and mMTC with standardized performance metrics.",
      year: "2015"
    },
    {
      title: "Principles of Mobile Communication (4th Edition)",
      author: "Gordon L. Stüber",
      publisher: "Springer International Publishing",
      details: "Rigorous treatment of co-channel interference, diversity combining, Rayleigh fading, and cellular system engineering.",
      year: "2017"
    }
  ],
  emerging: [
    {
      title: "3GPP Release 18: 5G-Advanced and AI-Native Radio Interface",
      author: "3GPP Technical Specification Group",
      publisher: "3GPP Technical Reports (TR 38.843 / TR 38.875)",
      details: "Standardization of machine learning techniques for CSI feedback compression, beam management, and predictive positioning in 5G-Advanced.",
      year: "2023–2024"
    },
    {
      title: "AI-Native Wireless Networks: Architecture, Key Technologies, and Challenges",
      author: "IEEE Communications Magazine (Vol. 60, Issue 11)",
      publisher: "IEEE",
      details: "Surveys deep reinforcement learning for dynamic spectrum sharing, intelligent reflecting surfaces, and edge intelligence in emerging wireless systems.",
      year: "2022"
    },
    {
      title: "ITU-R IMT-2030 (6G) Framework: Future Technology Trends of Terrestrial IMT Systems",
      author: "ITU-R Working Party 5D",
      publisher: "International Telecommunication Union",
      details: "Exploratory research trends towards 6G including Sub-THz communications, Integrated Sensing and Communication (ISAC), and ubiquitous AI integration.",
      year: "2023"
    },
    {
      title: "Reconfigurable Intelligent Surfaces for 6G Wireless Communications: Principles and Challenges",
      author: "IEEE Transactions on Wireless Communications",
      publisher: "IEEE",
      details: "Investigation of programmable meta-surfaces that reshape wireless propagation environments through smart phase shifts.",
      year: "2024"
    }
  ]
};

const PRESENTATION_SLIDES = [
  {
    slideNumber: 1,
    title: "1G to 5G Comparison System",
    subtitle: "Mobile Network Evolution",
    type: "title",
    content: {
      tagline: "A Comprehensive Academic Micro-Project on Four Decades of Cellular Communication Evolution",
      course: "NYECM03 – Introduction to Wireless Communication",
      institution: "Sandip University | School of Computer Sciences and Engineering",
      dept: "Department of Artificial Intelligence and Machine Learning",
      classGroup: "T.E. AIML – Division D | Group: TE-AIML-D-01 | Academic Year: 2026–27",
      team: PROJECT_INFO.team
    }
  },
  {
    slideNumber: 2,
    title: "Introduction to Mobile Wireless Communication",
    subtitle: "Connecting the World Wirelessly",
    type: "content",
    bullets: [
      "Wireless cellular communication represents one of humankind's greatest engineering triumphs, evolving from basic analog car phones to a multi-gigabit intelligent societal fabric.",
      "Every approximately 10 years, a new generational standard (1G → 2G → 3G → 4G → 5G) has emerged, driven by exponential demands for capacity, lower latency, and multimedia.",
      "The underlying physics remains governed by Maxwell's equations and Claude Shannon's Information Theory: Channel Capacity C = B * log₂(1 + SNR).",
      "Modern wireless now transcends human communication, acting as the nervous system for robotics, autonomous vehicles, and the industrial IoT."
    ]
  },
  {
    slideNumber: 3,
    title: "Evolution of Mobile Communication: 1G to 5G",
    subtitle: "Four Decades of Rapid Innovation",
    type: "timeline",
    bullets: [
      "1980s — 1G: Analog Voice. Cellular concept, FDMA, localized mobility, AMPS/TACS.",
      "1990s — 2G: Digital Voice & SMS. GSM/CDMA, SIM cards, encryption, early GPRS data.",
      "2000s — 3G: Mobile Broadband. WCDMA/HSPA, packet data, smartphone revolution, mobile web.",
      "2010s — 4G: All-IP High-Speed. LTE/LTE-A, OFDMA, VoLTE, HD streaming, sub-50ms latency.",
      "2020s+ — 5G: Intelligent Ecosystem. 5G NR, eMBB, URLLC (<1ms), mMTC (1M devices/km²), Network Slicing."
    ]
  },
  {
    slideNumber: 4,
    title: "1G — First Generation: Voice & Analog Cellular",
    subtitle: "The Foundation of Frequency Reuse",
    type: "content",
    bullets: [
      "Pioneered the cellular concept: Dividing geographical areas into hexagonal cells with frequency reuse clusters to maximize capacity.",
      "Analog Transmission: Voice transmitted via analog Frequency Modulation (FM); FSK supervisory signaling.",
      "Major Standards: AMPS (Advanced Mobile Phone System) in North America, NMT in Scandinavia, TACS in Europe.",
      "Key Limitations: Zero encryption (vulnerable to eavesdropping & ESN cloning), high susceptibility to noise, no digital data, bulky handsets with low battery life."
    ]
  },
  {
    slideNumber: 5,
    title: "2G — Second Generation: Digital Voice, SMS & GSM",
    subtitle: "The Digital Revolution and Messaging Era",
    type: "content",
    bullets: [
      "Shift to Digital: Speech digitized via codecs, greatly improving voice clarity and spectral efficiency.",
      "Multiple Access: TDMA (Time Division Multiple Access) in GSM; CDMA (IS-95 cdmaOne).",
      "SMS Phenomenon: Introduction of 160-character Short Message Service, revolutionizing mobile culture.",
      "Security Introduced: SIM cards for subscriber identity, A5/1 radio-link encryption.",
      "2.5G & 2.75G Transitions: GPRS (up to 64 kbps) and EDGE (up to 384 kbps) introduced packet switching for early mobile internet (WAP)."
    ]
  },
  {
    slideNumber: 6,
    title: "3G — Third Generation: Mobile Broadband & Multimedia",
    subtitle: "The Dawn of the Smartphone Era",
    type: "content",
    bullets: [
      "High-Speed Packet Data: Transition to Wideband CDMA (WCDMA) with 5 MHz bandwidth and 3.84 Mcps chip rate.",
      "Standards: UMTS (Universal Mobile Telecommunications System), CDMA2000 EV-DO, HSDPA/HSUPA (HSPA+ up to 42 Mbps).",
      "Services: Real mobile web browsing, app store ecosystems (iOS/Android), mobile video calling, and digital music streaming.",
      "Security Enhancements: USIM card, mutual authentication (network and device authenticate each other), 128-bit KASUMI cipher."
    ]
  },
  {
    slideNumber: 7,
    title: "4G — Fourth Generation: All-IP LTE & High Speed Broadband",
    subtitle: "Eliminating Circuit Switching for Pure Packet Speed",
    type: "content",
    bullets: [
      "All-IP Architecture: Evolved Packet Core (EPC) completely eliminated circuit-switched infrastructure; voice handled via VoLTE (Voice over LTE).",
      "Advanced Physical Layer: OFDMA on downlink (eliminates inter-symbol interference) and SC-FDMA on uplink (low PAPR for battery saving).",
      "Speed & Latency: 100 Mbps to 1 Gbps (LTE-Advanced Cat 16) with sub-50 ms latency.",
      "Key Technologies: Multiple-Input Multiple-Output (MIMO 4x4 / 8x8), Carrier Aggregation (bonding non-contiguous spectrum bands up to 100 MHz)."
    ]
  },
  {
    slideNumber: 8,
    title: "5G — Fifth Generation: eMBB, URLLC & mMTC",
    subtitle: "An Intelligent Multi-Service Societal Nervous System",
    type: "content",
    bullets: [
      "eMBB (Enhanced Mobile Broadband): Peak rates up to 10-20 Gbps using Sub-6 GHz and mmWave frequencies (24 - 40 GHz).",
      "URLLC (Ultra-Reliable Low-Latency Communication): Air-interface latency <1 ms with 99.9999% reliability for telesurgery & autonomous vehicles.",
      "mMTC (Massive Machine-Type Communication): Connects 1,000,000 low-power IoT devices per km².",
      "Key Architectural Innovations: 3D Beamforming, Massive MIMO (64T64R), Network Slicing, Service-Based Core (SBA), and Multi-Access Edge Computing (MEC)."
    ]
  },
  {
    slideNumber: 9,
    title: "Complete Generation Comparison Matrix",
    subtitle: "Side-by-Side Architectural Summary",
    type: "table",
    headers: ["Parameter", "1G", "2G", "3G", "4G", "5G"],
    rows: [
      ["Era", "1980s", "1990s", "2000s", "2010s", "2020s+"],
      ["Primary Mode", "Analog Voice", "Digital Voice/SMS", "Mobile Broadband", "All-IP High-Speed", "Intelligent Slices"],
      ["Typical Rate", "2.4 kbps", "14.4 - 64 kbps", "2 - 7 Mbps", "25 - 50 Mbps", "150 - 1000+ Mbps"],
      ["Peak Rate", "2.4 kbps", "384 kbps", "42 Mbps", "1 Gbps", "10 - 20 Gbps"],
      ["Latency", "~500 ms", "~350 ms", "~120 ms", "~35 ms", "<1 - 5 ms"],
      ["Multiplexing", "FDMA", "TDMA / CDMA", "WCDMA", "OFDMA / SC-FDMA", "Scalable OFDMA"]
    ]
  },
  {
    slideNumber: 10,
    title: "Wireless Communication Fundamentals & Signal Flow",
    subtitle: "From Information Source to Receiver Output",
    type: "content",
    bullets: [
      "Transmitter Chain: Information Source → Source Encoding (compression) → Channel Encoding (error correction) → Digital Modulation (QPSK/QAM) → RF Upconversion & PA → Antenna.",
      "Wireless Channel: The physical medium introducing path loss, atmospheric attenuation, multipath reflection, diffraction, Doppler spread, and AWGN noise.",
      "Receiver Chain: Antenna → Low Noise Amplifier (LNA) → RF Downconversion → Demodulation → Channel Decoding (Turbo/LDPC/Polar codes) → Source Decoding → Information Sink."
    ]
  },
  {
    slideNumber: 11,
    title: "Propagation Mechanics, Fading & Noise",
    subtitle: "Physical Impairments of the Wireless Channel",
    type: "content",
    bullets: [
      "Four Primary Propagation Modes: Direct Line-of-Sight (Friis free space loss), Reflection (from large surfaces), Diffraction (knife-edge bending), and Scattering (from rough objects).",
      "Free-Space Path Loss: Follows inverse-square law: FSPL(dB) = 20 log₁₀(d) + 20 log₁₀(f) + 20 log₁₀(4π/c).",
      "Multipath Fading: Rayleigh fading (non-line-of-sight multipath envelope) vs Rician fading (presence of dominant direct path).",
      "Noise & Interference: Thermal AWGN (N = kTB) sets the fundamental sensitivity floor, while Co-Channel Interference limits spectral reuse."
    ]
  },
  {
    slideNumber: 12,
    title: "Real-World Applications & Vertical Industries",
    subtitle: "Transforming Global Socio-Economic Sectors",
    type: "content",
    bullets: [
      "Autonomous Transportation: 5G C-V2X enables vehicles to coordinate braking in milliseconds, avoiding accidents beyond human reaction capability.",
      "Digital Healthcare: Remote robotic surgery, connected ambulances streaming patient ultrasound in 4K, wearable biometric telemetry.",
      "Industry 4.0: Wireless automated guided vehicles (AGVs), real-time digital twins of factory floors, microsecond machine synchronization.",
      "Smart Cities & Utilities: Environmental sensing, smart metering, intelligent traffic routing, and dynamic electrical grid balancing."
    ]
  },
  {
    slideNumber: 13,
    title: "Artificial Intelligence in Modern Wireless Systems",
    subtitle: "From Heuristic Engineering to AI-Native Networks",
    type: "content",
    bullets: [
      "Cognitive Radio & Dynamic Spectrum Access: AI models sense unoccupied spectrum in real-time, allocating secondary users without disrupting primary licensees.",
      "Deep Learning Channel State Information (CSI): Compressing massive MIMO channel feedback using autoencoders to drastically save uplink overhead.",
      "Intelligent Radio Resource Management (RRM): Deep Reinforcement Learning agents dynamically assign subcarriers and schedule users far faster than classical algorithms.",
      "Energy Efficiency: AI predicts traffic lull periods to put base station power amplifiers into ultra-low-power sleep mode, slashing telecom carbon footprints."
    ]
  },
  {
    slideNumber: 14,
    title: "Wireless Advantages & Technical Challenges",
    subtitle: "Balancing Mobility with Physical Constraints",
    type: "content",
    bullets: [
      "Core Advantages: Absolute mobility, scalable untethered deployment, rapid infrastructure rollout, pervasive IoT connectivity, and economic productivity.",
      "Critical Physical Challenges: Strict Shannon capacity limits, severe propagation loss at higher mmWave frequencies, multipath deep fades, and RF hardware energy consumption.",
      "Security Concerns: Open broadcast medium requires robust Zero Trust architecture, cryptographic authentication, and quantum-resistant ciphers.",
      "Spectrum Scarcity: Radio spectrum is an exhaustible natural resource requiring intelligent sharing and dynamic coexistence."
    ]
  },
  {
    slideNumber: 15,
    title: "Conclusion & Academic Acknowledgment",
    subtitle: "Summary of Project Findings",
    type: "conclusion",
    bullets: [
      "Mobile networks have evolved from 1G's 2.4 kbps analog voice to 5G's 20 Gbps multi-service intelligent nervous system.",
      "Understanding the mathematical and physical foundations (FSPL, wavelength, multiplexing, and SNR) is vital for wireless and AI engineers.",
      "Presented by Group TE-AIML-D-01 (T.E. AIML – Division D, Sandip University, Academic Year 2026–27).",
      "Team: ALUR PRANIL REDDY, KOMMANABOINA RAMA SWAMY, S V P K H RAMA CHANDRA VARMA, CHUNDRU HEMANTH."
    ]
  }
];
