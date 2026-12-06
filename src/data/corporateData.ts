export type DivisionId = 'construction' | 'realestate' | 'autoblue';

export interface ServiceOffering {
  id: string;
  code: string;
  title: string;
  summary: string;
  deliverables: string[];
  timelineMetric: string;
}

export interface ServiceDivision {
  id: DivisionId;
  name: string;
  shortLabel: string;
  websiteUrl: string;
  websiteLabel: string;
  tagline: string;
  description: string;
  leadMetricValue: string;
  leadMetricLabel: string;
  secondaryMetricValue: string;
  secondaryMetricLabel: string;
  ctaLabel: string;
  offerings: ServiceOffering[];
}

export interface PortfolioProject {
  id: string;
  divisionId: DivisionId;
  divisionName: string;
  title: string;
  client: string;
  location: string;
  year: string;
  impactMetric: string;
  summary: string;
  scope: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  organization: string;
  relatedProject: string;
}

export const CORPORATE_KPIS = [
  {
    value: '28+ Tahun',
    label: 'Pengalaman Operasional Lintas Sektor',
  },
  {
    value: '142 Proyek',
    label: 'Konstruksi & Kawasan Diserahterimakan',
  },
  {
    value: '3.250 Unit',
    label: 'Armada Aktif & Kendaraan Operasional',
  },
  {
    value: 'ISO 9001 & 45001',
    label: 'Sertifikasi Mutu & Keselamatan Kerja',
  },
] as const;

export const GOVERNANCE_PILLARS = [
  {
    number: '01',
    title: 'Rekayasa Sipil Terukur',
    description:
      'Setiap proyek konstruksi dikelola dengan pemodelan BIM, audit struktur independen, dan jadwal serah terima berbasis tonggak waktu.',
  },
  {
    number: '02',
    title: 'Pengembangan Aset Bernilai Panjang',
    description:
      'Portofolio properti kami dirancang dengan efisiensi energi bangunan hijau serta tata kelola kawasan yang menjaga nilai sewa dan okupansi.',
  },
  {
    number: '03',
    title: 'Ekosistem Mobilitas Korporat',
    description:
      'Pengadaan, pembiayaan sewa, hingga perawatan armada niaga dan kendaraan listrik berada dalam satu jaringan bengkel tersertifikasi.',
  },
] as const;

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    id: 'construction',
    name: 'Blue Construction',
    shortLabel: 'Blue Construction',
    websiteUrl: 'https://blue-construc.vercel.app/',
    websiteLabel: 'blue-construc.vercel.app',
    tagline: 'Rekayasa sipil, gedung bertingkat, dan infrastruktur strategis nasional.',
    description:
      'Divisi konstruksi terpadu yang menangani studi kelayakan teknis, desain-bangun (design & build), konstruksi gedung komersial, serta infrastruktur transportasi dengan standar K3 tanpa kompromi.',
    leadMetricValue: '98,4%',
    leadMetricLabel: 'Ketepatan jadwal serah terima 5 tahun terakhir',
    secondaryMetricValue: '1,8 Juta m²',
    secondaryMetricLabel: 'Total luas konstruksi komersial & industri terbangun',
    ctaLabel: 'Kunjungi Website Blue Construction',
    offerings: [
      {
        id: 'const-highrise',
        code: '01',
        title: 'Konstruksi Gedung Bertingkat & Perkantoran',
        summary:
          'Pembangunan menara perkantoran Grade-A, hotel bisnis, fasilitas kesehatan, dan pusat perbelanjaan dengan sistem struktur tahan gempa.',
        deliverables: [
          'Manajemen struktur beton prategang & baja komposit',
          'Integrasi sistem MEP (Mekanikal, Elektrikal, Plambing) efisiensi tinggi',
          'Pengujian mutu material laboratorium tersertifikasi SNI & ASTM',
        ],
        timelineMetric: 'Rata-rata 18–26 bulan per menara komersial',
      },
      {
        id: 'const-infra',
        code: '02',
        title: 'Infrastruktur Sipil, Jalan & Jembatan',
        summary:
          'Pengerjaan jembatan bentang panjang, jalan akses kawasan industri, sistem drainase terpadu, dan infrastruktur pelabuhan darat.',
        deliverables: [
          'Rekayasa geoteknik dan pondasi tiang pancang dalam',
          'Konstruksi jembatan kabel & beton pracetak bentang panjang',
          'Pengawasan mutu proyek infrastruktur 24 jam berbasis BIM',
        ],
        timelineMetric: 'Kapasitas beban hingga standar jalan tol golongan V',
      },
      {
        id: 'const-epc',
        code: '03',
        title: 'Layanan EPC & Desain-Bangun Terpadu',
        summary:
          'Satu kontrak tunggal yang menggabungkan perencanaan arsitektur, rekayasa teknik, pengadaan material, hingga komisioning akhir.',
        deliverables: [
          'Kepastian anggaran kontrak lumsum tanpa eskalasi tersembunyi',
          'Koordinasi perizinan PBG, AMDAL, dan Sertifikat Laik Fungsi',
          'Serah terima kunci penuh siap operasional (turnkey handover)',
        ],
        timelineMetric: 'Efisiensi waktu eksekusi hingga 22% dibanding tender terpisah',
      },
      {
        id: 'const-industrial',
        code: '04',
        title: 'Fasilitas Manufaktur & Pusat Logistik',
        summary:
          'Pembangunan pabrik bersih, gudang berpendingin, dan pusat distribusi berkapasitas tinggi dengan lantai beton super-rata.',
        deliverables: [
          'Lantai industri laser-screed beban berat hingga 6 ton/m²',
          'Sistem proteksi kebakaran otomatis standar NFPA',
          'Kesiapan instalasi panel surya atap untuk efisiensi daya pabrik',
        ],
        timelineMetric: 'Penyelesaian hangar logistik mulai dari 9 bulan',
      },
    ],
  },
  {
    id: 'realestate',
    name: 'Blue Real Estate',
    shortLabel: 'Blue Real Estate',
    websiteUrl: 'https://blue-real-estate.vercel.app/',
    websiteLabel: 'blue-real-estate.vercel.app',
    tagline: 'Pengembangan kawasan komersial, residensial premium, dan manajemen aset.',
    description:
      'Divisi pengembangan dan pengelolaan properti yang menghadirkan ruang kerja modern, hunian terpadu ramah pejalan kaki, serta layanan manajemen aset bagi investor institusional dan korporasi.',
    leadMetricValue: '94,2%',
    leadMetricLabel: 'Tingkat okupansi rata-rata portofolio gedung komersial',
    secondaryMetricValue: '420.000 m²',
    secondaryMetricLabel: 'Luas lantai sewa & hunian aktif di bawah pengelolaan',
    ctaLabel: 'Kunjungi Website Blue Real Estate',
    offerings: [
      {
        id: 're-office',
        code: '01',
        title: 'Pengembangan Perkantoran & Ruang Komersial',
        summary:
          'Menghadirkan gedung perkantoran berstandar internasional di koridor bisnis utama dengan sertifikasi bangunan hijau dan akses transportasi publik.',
        deliverables: [
          'Denah lantai fleksibel bebas kolom untuk kebutuhan kantor korporat',
          'Sertifikasi efisiensi energi & kualitas udara dalam ruangan',
          'Fasilitas ruang konferensi eksekutif dan ritel penunjang',
        ],
        timelineMetric: 'Sewa unit fleksibel mulai 250 m² hingga satu lantai penuh',
      },
      {
        id: 're-residential',
        code: '02',
        title: 'Kawasan Hunian Terpadu & Residensial',
        summary:
          'Perencanaan dan pengembangan apartemen urban serta klaster hunian modern yang mengutamakan ruang terbuka hijau dan keamanan 24 jam.',
        deliverables: [
          'Desain arsitektur tropis kontemporer dengan pencahayaan alami optimal',
          'Integrasi area komersial harian, jalur lari, dan fasilitas keluarga',
          'Skema kepemilikan transparan dengan legalitas SHM/HGB induk bersih',
        ],
        timelineMetric: '6 kawasan residensial aktif di Jabodetabek & Surabaya',
      },
      {
        id: 're-asset',
        code: '03',
        title: 'Manajemen Aset & Pengelolaan Gedung',
        summary:
          'Pengelolaan operasional harian gedung perkantoran dan apartemen mencakup pemeliharaan teknis, keamanan, dan optimalisasi imbal hasil sewa.',
        deliverables: [
          'Audit biaya operasional gedung dan laporan keuangan bulanan transparan',
          'Pemeliharaan preventif sistem lift, tata udara, dan kelistrikan',
          'Layanan hubungan penyewa (tenant relations) berstandar perhotelan',
        ],
        timelineMetric: 'Penurunan biaya utilitas rata-rata 14% per tahun',
      },
      {
        id: 're-masterplan',
        code: '04',
        title: 'Konsultasi Masterplan & Akuisisi Lahan',
        summary:
          'Kajian potensi pengembangan lahan (highest and best use), studi pasar properti, dan kemitraan kerja sama operasi (KSO) lahan strategis.',
        deliverables: [
          'Analisis kelayakan finansial (IRR, NPV, dan proyeksi arus kas 10 tahun)',
          'Penyusunan rencana induk kawasan campuran (mixed-use masterplan)',
          'Pendampingan tata ruang dan uji tuntas legalitas pertanahan',
        ],
        timelineMetric: 'Laporan studi kelayakan komprehensif dalam 4–6 minggu',
      },
    ],
  },
  {
    id: 'autoblue',
    name: 'Auto Blue',
    shortLabel: 'Auto Blue',
    websiteUrl: 'https://autoblue.co.id',
    websiteLabel: 'autoblue.co.id',
    tagline: 'Pengadaan kendaraan korporat, sewa armada, dan transisi kendaraan listrik.',
    description:
      'Divisi otomotif dan mobilitas bisnis yang melayani penjualan kendaraan eksekutif, penyewaan armada operasional jangka panjang, elektrifikasi armada perusahaan, serta jaringan purna jual tersertifikasi.',
    leadMetricValue: '99,1%',
    leadMetricLabel: 'Ketersediaan armada aktif (fleet uptime) kontrak korporat',
    secondaryMetricValue: '18 Kota',
    secondaryMetricLabel: 'Jaringan bengkel resmi dan layanan darurat 24 jam',
    ctaLabel: 'Kunjungi Website Auto Blue',
    offerings: [
      {
        id: 'auto-procurement',
        code: '01',
        title: 'Penjualan & Pengadaan Armada Korporat',
        summary:
          'Solusi pengadaan kendaraan operasional, SUV lapangan, hingga sedan direksi dengan skema harga korporat dan dukungan pembiayaan terstruktur.',
        deliverables: [
          'Alokasi unit prioritas langsung dari jaringan prinsipal otomotif',
          'Kustomisasi spesifikasi keselamatan tambang, logistik, dan eksekutif',
          'Pengurusan surat kendaraan dan asuransi komprehensif terpusat',
        ],
        timelineMetric: 'Pengiriman unit siap pakai dalam 14 hari kerja untuk stok reguler',
      },
      {
        id: 'auto-leasing',
        code: '02',
        title: 'Sewa Jangka Panjang & Manajemen Armada',
        summary:
          'Program sewa operasional (operating lease) 24 hingga 60 bulan dengan seluruh biaya perawatan, pajak tahunan, dan unit pengganti ditangani penuh.',
        deliverables: [
          'Tagihan bulanan tetap untuk memudahkan perencanaan arus kas perusahaan',
          'Jaminan mobil pengganti kelas setara dalam waktu maksimal 4 jam',
          'Dasbor pemantauan jadwal servis, konsumsi bahan bakar, dan rute armada',
        ],
        timelineMetric: 'Kontrak fleksibel mulai dari 5 hingga 500+ unit per klien',
      },
      {
        id: 'auto-ev',
        code: '03',
        title: 'Elektrifikasi Armada & Stasiun Pengisian EV',
        summary:
          'Pendampingan transisi armada perusahaan menuju kendaraan listrik (EV) lengkap dengan instalasi perangkat pengisian daya di kantor dan gudang.',
        deliverables: [
          'Audit efisiensi biaya energi dan pengurangan emisi karbon armada',
          'Pengadaan unit sedan, MPV, dan kendaraan niaga ringan bertenaga listrik',
          'Instalasi serta pemeliharaan wallbox & fast charger di area parkir klien',
        ],
        timelineMetric: 'Penghematan biaya energi operasional hingga 55% per km',
      },
      {
        id: 'auto-service',
        code: '04',
        title: 'Pusat Servis Tersertifikasi & Suku Cadang',
        summary:
          'Layanan pemeliharaan berkala, perbaikan bodi & cat, serta unit bengkel bergerak (mobile service) langsung ke lokasi pool kendaraan perusahaan.',
        deliverables: [
          'Teknisi bersertifikasi untuk kendaraan konvensional, hybrid, dan EV',
          'Jaminan ketersediaan suku cadang asli (OEM) dan rekam jejak servis digital',
          'Layanan derek dan bantuan darurat jalan raya 24/7 di 18 kota besar',
        ],
        timelineMetric: 'Servis berkala kilat selesai dalam 90 menit dengan reservasi',
      },
    ],
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'proj-jembatan-nusantara',
    divisionId: 'construction',
    divisionName: 'Blue Construction',
    title: 'Jembatan Kabel Utama & Koridor Tepi Sungai Sudirman Baru',
    client: 'Konsorsium Infrastruktur Metropolitan',
    location: 'Jakarta & Tangerang',
    year: '2025',
    impactMetric: '420 Meter Bentang Utama · Selesai 6 Minggu Lebih Cepat',
    summary:
      'Pembangunan jembatan cable-stayed enam lajur lengkap dengan akses jalan layang penghubung kawasan bisnis dan jalur pedestrian tepi sungai.',
    scope: 'Rekayasa Struktur, Pondasi Tiang Bor Dalam, & Jalan Penghubung',
  },
  {
    id: 'proj-menara-sentral',
    divisionId: 'realestate',
    divisionName: 'Blue Real Estate',
    title: 'Kawasan Terpadu Menara Biru SCBD & Residensial Harmoni',
    client: 'Pengembangan Internal & Mitra Institusional',
    location: 'Jakarta Selatan',
    year: '2025',
    impactMetric: '96% Okupansi Kantor · 68.000 m² Luas Sewa Aktif',
    summary:
      'Pengembangan dua menara perkantoran Grade-A dan satu blok hunian eksekutif yang terhubung langsung dengan taman publik dan akses transit.',
    scope: 'Pengembangan Properti, Sertifikasi Bangunan Hijau, & Manajemen Aset',
  },
  {
    id: 'proj-armada-ev',
    divisionId: 'autoblue',
    divisionName: 'Auto Blue',
    title: 'Program Elektrifikasi 450 Unit Armada Eksekutif & Niaga',
    client: 'Grup Perbankan & Logistik Nasional',
    location: 'Jabodetabek, Bandung, Surabaya',
    year: '2026',
    impactMetric: '450 Unit EV Aktif · 52% Penurunan Biaya Energi Tahunan',
    summary:
      'Pengadaan sewa jangka panjang 450 unit kendaraan listrik beserta pembangunan 36 titik pengisian cepat di tujuh gedung operasional klien.',
    scope: 'Operating Lease 48 Bulan, Infrastruktur Charging, & Pemeliharaan Penuh',
  },
  {
    id: 'proj-pusat-logistik',
    divisionId: 'construction',
    divisionName: 'Blue Construction',
    title: 'Pusat Distribusi Otomatis & Gudang Berpendingin Cikarang',
    client: 'PT Distribusi Pangan Nusantara',
    location: 'Bekasi, Jawa Barat',
    year: '2024',
    impactMetric: '54.000 m² Gudang · 0 Hari Kecelakaan Kerja (Zero LTI)',
    summary:
      'Konstruksi fasilitas logistik berkapasitas tinggi dengan lantai super-rata untuk rak otomatis dan integrasi sistem panel surya atap 2,4 MWp.',
    scope: 'EPC Desain-Bangun, Struktur Baja Bentang Lebar, & Sistem Pendingin',
  },
];

export const CLIENT_TESTIMONIALS: Testimonial[] = [
  {
    id: 'testi-1',
    quote:
      'Sebelum bekerja sama dengan Blue Construction, jadwal ekspansi pusat distribusi kami kerap tertunda akibat pemisahan kontraktor sipil dan MEP. Melalui skema desain-bangun terpadu mereka, fasilitas 54.000 m² kami resmi beroperasi empat minggu lebih awal sesuai pagu anggaran.',
    name: 'Hendra Wijaya',
    role: 'Direktur Operasional & Rantai Pasok',
    organization: 'PT Distribusi Pangan Nusantara',
    relatedProject: 'Pusat Distribusi Cikarang',
  },
  {
    id: 'testi-2',
    quote:
      'Transisi 450 unit kendaraan operasional kami ke armada listrik awalnya terasa kompleks karena kebutuhan pengisian daya di beberapa kota. Auto Blue menangani pengadaan unit, instalasi charger kantor, hingga servis berkala sehingga ketersediaan armada kami tetap di atas 99%.',
    name: 'Ratna Kusumawardhani',
    role: 'VP Corporate Services & Procurement',
    organization: 'Bank Sentra Niaga Indonesia',
    relatedProject: 'Program Elektrifikasi Armada',
  },
];
