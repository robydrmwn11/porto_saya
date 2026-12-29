export interface Project {
  slug: string;
  code: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  highlights: string[];
  stack: string[];
  image?: string;
}

export const PROJECTS: Project[] = [
  {
    slug: "filling-sorting-packaging-line",
    code: "01",
    title: "Automated Filling-Sorting-Packaging Line",
    category: "PLC & Industrial Automation",
    year: "2026",
    summary:
      "Simulasi lini produksi industri siklus penuh mencakup pengisian, penyortiran, dan pengemasan dengan integrasi PLC, HMI, dan Factory I/O.",
    highlights: [
      "Sekuens kontrol otomatis berbasis TIA Portal & S7-1200",
      "Monitoring & alarm real-time melalui WinCC HMI",
    ],
    stack: ["TIA Portal", "S7-1200", "WinCC HMI", "Factory I/O"],
  },
  {
    slug: "sepic-converter-anfis",
    code: "02",
    title: "Non-Ideal SEPIC DC-DC Converter Control",
    category: "Power Electronics & Control",
    year: "2026",
    summary:
      "Pemodelan state-space dan perancangan kendali konverter SEPIC non-ideal menggunakan pendekatan Fuzzy Logic dan ANFIS.",
    highlights: [
      "Analisis dinamika rugi komponen non-ideal",
      "Validasi respons transien di MATLAB/Simulink & PSIM",
    ],
    stack: ["MATLAB/Simulink", "ANFIS", "Fuzzy Logic", "PSIM"],
  },
  {
    slug: "piesol-ev-charging-station",
    code: "03",
    title: "PIESOL-EV Dual Energy Harvesting Station",
    category: "Energy Systems & Research",
    year: "2026",
    summary:
      "Konsep stasiun pengisian kendaraan listrik berbasis pemanen energi surya dan piezoelektrik lengkap dengan pemantauan BMS.",
    highlights: [
      "Arsitektur hibrida PV + piezoelektrik untuk area transit",
      "Fokus keselamatan baterai & visualisasi data sistem",
    ],
    stack: ["Solar PV", "Piezoelectric", "BMS", "Research"],
  },
  {
    slug: "smart-agri-health",
    code: "04",
    title: "Smart-Agri Health Monitoring System",
    category: "Embedded & IoT",
    year: "2026",
    summary:
      "Perangkat pemantauan kesehatan tanaman multi-komoditas portabel dengan inferensi Fuzzy Logic dan dasbor web.",
    highlights: [
      "Akuisisi sensor lingkungan multi-titik",
      "Rekomendasi tindakan agronomis berbasis aturan",
    ],
    stack: ["Embedded", "Fuzzy Logic", "Sensors", "Web UI"],
  },
  {
    slug: "natan-lora-security",
    code: "05",
    title: "NATAN IoT & LoRa Residential Security",
    category: "IoT & Telemetry",
    year: "2026",
    summary:
      "Sistem keamanan perumahan jarak jauh berbasis komunikasi LoRa untuk deteksi dini dan notifikasi cepat.",
    highlights: [
      "Jangkauan komunikasi stabil untuk area residensial",
      "Firmware hemat daya berorientasi keandalan",
    ],
    stack: ["IoT", "LoRa", "Embedded C"],
  },
  {
    slug: "eduvision-attendance",
    code: "06",
    title: "EduVision Automated Attendance System",
    category: "Computer Vision & Systems",
    year: "2026",
    summary:
      "Sistem presensi berbasis kamera IP/CCTV dan deteksi objek YOLO yang terhubung ke basis data MySQL.",
    highlights: [
      "Pipeline inferensi terhubung ke stream kamera",
      "Pencatatan riwayat terstruktur untuk rekap cepat",
    ],
    stack: ["YOLO", "IP Camera", "MySQL", "Web"],
  },
];