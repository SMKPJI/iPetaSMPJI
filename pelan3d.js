import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

/* ============================================================================
 * 1. KONFIGURASI & DATA SEKOLAH (DIKEMAS KINI IKUT PELAN LAKARAN BARU)
 * ----------------------------------------------------------------------------
 * - Semua ukuran kedudukan (x, y) menggunakan unit piksel pelan lakaran.
 * - Satu nilai SKALA menukar piksel tersebut kepada unit 3D.
 * - 9 Blok Utama: Mawar, Kenanga, Melor, Tanjung, Anggerik, Bakawali,
 *                 Kesidang, Cempaka, Melati.
 * - Kantin & Koperasi ialah blok biasa 1 tingkat (tidak bertingkat).
 * - Untuk menukar nama bilik, sunting teks di dalam tanda petik '...' pada BLOK
 *   atau gunakan butang Tukar Nama pada antaramuka.
 * ========================================================================== */

const KONFIG = {
  namaSekolah: 'SMK (P) Jalan Ipoh',
  skala: 0.076,              // 100 piksel pelan = 7.6 unit 3D
  pusatX: 505,               // Titik tengah pelan (X)
  pusatY: 475,               // Titik tengah pelan (Y)
  tinggiAras: 3.3,           // Ketinggian setiap tingkat (unit 3D)
  tebalLantai: 0.28,         // Tebal papak lantai
  lebarBilik: 5.2,           // Kedalaman bilik blok biasa (unit 3D)
  lebarKoridor: 1.9,         // Lebar koridor luar (unit 3D)
  tinggiTembokKoridor: 1.0,  // Tinggi tembok koridor
  tinggiBumbung: 2.3,        // Tinggi bumbung pelana
  // Warna bangunan (kemas & realistik gaya sekolah Malaysia)
  warnaDinding: '#f3eee2',   // Krim cerah
  warnaLantai: '#d9d3c7',
  warnaTiang: '#dfd9cc',
  warnaTembokKoridor: '#e8e0cf',
  warnaBumbung: '#3e5c78',   // Biru kelabu
  warnaPagar: '#2d5a46',
  warnaRumput: '#78ad58',
  warnaTapak: '#dce1e5',
  warnaLangit: '#cfe6f7',
  // Lokasi bulatan Tempat Berkumpul (Padang Sekolah) dalam piksel pelan
  berkumpul: { x: 725, y: 790, jejari: 48 }
};

/* ============================================================================
 * WARNA KATEGORI BILIK
 * ========================================================================== */
const WARNA_KATEGORI = {
  'Peralihan':    { warna: '#43a047', label: 'PA / Peralihan' },
  'Tingkatan 1':  { warna: '#26a69a', label: 'Kelas Tingkatan 1' },
  'Tingkatan 2':  { warna: '#ba68c8', label: 'Kelas Tingkatan 2' },
  'Tingkatan 3':  { warna: '#42a5f5', label: 'Kelas Tingkatan 3' },
  'Tingkatan 4':  { warna: '#fbc02d', label: 'Kelas Tingkatan 4' },
  'Tingkatan 5':  { warna: '#ef5350', label: 'Kelas Tingkatan 5' },
  'PPKI':         { warna: '#ec407a', label: 'PPKI' },
  'Makmal / STEM':{ warna: '#5c6bc0', label: 'Makmal / STEM / Komputer' },
  'Bengkel':      { warna: '#f57c00', label: 'Bengkel / Studio / MPV' },
  'Pentadbiran':  { warna: '#8d6e63', label: 'Pentadbiran / Bilik Guru' },
  'Surau':        { warna: '#2e7d32', label: 'Surau / Bilik Solat' },
  'Kantin':       { warna: '#d97706', label: 'Kantin / Koperasi' },
  'Tandas':       { warna: '#64748b', label: 'Tandas' },
  'Stor':         { warna: '#78716c', label: 'Stor / Utiliti' },
  'Tangga':       { warna: '#0284c7', label: 'Tangga' },
  'Dewan':        { warna: '#0f766e', label: 'Dewan / Pentas / Gym' },
  'Bilik Khas':   { warna: '#7e57c2', label: 'Bilik Khas / Sumber' }
};

/* ============================================================================
 * DATA BLOK BERTINGKAT (9 BLOK IKUT PELAN LAKARAN BARU)
 * ========================================================================== */
const BLOK = [
  {
    nama: 'Blok Mawar',
    y: 160,
    koridor: 1,
    tanda: '#c2185b',
    aras: [
      [
        ['Tangga', 240, 270],
        ['Bilik Disiplin', 270, 326],
        ['Makmal sains 2', 326, 424],
        ['Makmal sains 1', 424, 522],
        ['Bilik Elektrik', 522, 574],
        ['Galeri seni mawar', 574, 690],
        ['Tangga', 690, 720]
      ],
      [
        ['Tangga', 240, 270],
        ['Bilik PBS', 270, 322],
        ['Kelas transit', 322, 412],
        ['Dewan mawar', 412, 608],
        ['Bilik cetak', 608, 690],
        ['Tangga', 690, 720]
      ],
      [
        ['Tangga', 240, 270],
        ['Bilik Media', 270, 416],
        ['Bilik Komputer', 416, 548],
        ['Perpustakaan', 548, 690],
        ['Tangga', 690, 720]
      ]
    ]
  },

  {
    nama: 'Blok Kenanga',
    y: 295,
    koridor: 1,
    tanda: '#0f766e',
    aras: [
      [
        ['Tangga', 240, 268],
        ['Tandas', 268, 308],
        ['Bilik Anjung/Bilik Rehat Guru', 308, 466],
        ['Makmal sains 3', 466, 588],
        ['Bengkel Elektrik/Bilik Hibrid', 588, 692],
        ['Tangga', 692, 720]
      ],
      [
        ['Tangga', 240, 268],
        ['Tandas', 268, 308],
        ['Bilik solat/Bilik sakit', 308, 378],
        ['Bilik Guru', 378, 536],
        ['Pejabat', 536, 692],
        ['Tangga', 692, 720]
      ],
      [
        ['Tangga', 240, 268],
        ['Bilik Peperiksaan', 268, 366],
        ['Bilik SAL', 366, 422],
        ['Bilik Bestari', 422, 488],
        ['Bilik siti khadijah', 488, 548],
        ['Galeri Data', 548, 616],
        ['Bilik GKMP', 616, 692],
        ['Tangga', 692, 720]
      ]
    ]
  },

  {
    nama: 'Blok Melor',
    y: 435,
    koridor: 1,
    tanda: '#0284c7',
    aras: [
      [
        ['Bilik Perniagaan', 65, 136],
        ['Stor matematik', 136, 200],
        ['Tandas', 200, 240],
        ['Tandas', 240, 280]
      ],
      [
        ['3E', 65, 136],
        ['3D', 136, 206],
        ['Bilik sidang rideksi', 206, 280]
      ]
    ]
  },

  {
    nama: 'Blok Tanjung',
    y: 435,
    koridor: 1,
    tanda: '#b91c1c',
    aras: [
      [
        ['Gymnasium/Bilik Kokurikulum', 345, 444],
        ['Tangga', 444, 476],
        ['Tandas', 476, 514],
        ['Studio Reka Bentuk', 514, 608],
        ['Bengkel Pembuatan', 608, 712],
        ['Tangga', 712, 745]
      ],
      [
        ['5H', 345, 444],
        ['Tangga', 444, 476],
        ['Tandas', 476, 514],
        ['5A', 514, 580],
        ['5B', 580, 646],
        ['5C', 646, 712],
        ['Tangga', 712, 745]
      ],
      [
        ['5G', 345, 444],
        ['Tangga', 444, 476],
        ['Tandas', 476, 514],
        ['5F', 514, 580],
        ['5E', 580, 646],
        ['5D', 646, 712],
        ['Tangga', 712, 745]
      ]
    ]
  },

  {
    nama: 'Blok Anggerik',
    y: 585,
    koridor: 1,
    tanda: '#ca8a04',
    aras: [
      [
        ['Tandas', 420, 456],
        ['Bilik Wuduk', 456, 514],
        ['Surau Rabiatul Adawiyah', 514, 594],
        ['Kedai Buku', 594, 654]
      ],
      [
        ['Tandas', 420, 456],
        ['2F', 456, 520],
        ['4G', 520, 588],
        ['4F', 588, 654]
      ],
      [
        ['Tandas', 420, 456],
        ['Bilik Pengawas', 456, 522],
        ['Bilik UBK', 522, 588],
        ['Bilik Siti Aisyah', 588, 654]
      ],
      [
        ['Tandas', 420, 456],
        ['4A', 456, 520],
        ['4B', 520, 588],
        ['4C', 588, 654]
      ]
    ]
  },

  {
    nama: 'Blok Bakawali',
    y: 585,
    koridor: 1,
    tanda: '#4338ca',
    aras: [
      [
        ['Bengkel Elektrik 2', 698, 760],
        ['Bengkel Pertanian', 760, 824],
        ['Bilik Perniagaan', 824, 888],
        ['Stor', 888, 926],
        ['Bilik Kesihatan', 926, 998]
      ],
      [
        ['Makmal Sains 4', 698, 756],
        ['Bilik Persediaan', 756, 814],
        ['Makmal sains 5', 814, 872],
        ['Bilik Persediaan', 872, 930],
        ['Makmal sains 6', 930, 998]
      ],
      [
        ['Bilik Jahitan SnRT', 698, 774],
        ['Bilik Pengurusan Diri', 774, 856],
        ['Bilik Masakan', 856, 928],
        ['Bilik Pendidikan seni', 928, 998]
      ],
      [
        ['4D', 698, 752],
        ['4E', 752, 806],
        ['Bilik Mahsuri', 806, 868],
        ['Stor', 868, 906],
        ['Bilik Tun Kudu', 906, 952],
        ['Bilik Tun Fatimah', 952, 998]
      ]
    ]
  },

  {
    nama: 'Blok Kesidang',
    y: 65,
    koridor: 1,
    tanda: '#ea580c',
    paksi: 'y',
    aras: [
      [
        ['Tangga', 555, 586],
        ['Makmal Kimia 1', 586, 686],
        ['Makmal Kimia 2', 686, 738],
        ['Bilik SPBT', 738, 788],
        ['Bilik persediaan', 788, 845]
      ],
      [
        ['Tangga', 555, 586],
        ['Makmal Biologi 1', 586, 686],
        ['Makmal Biologi 2', 686, 738],
        ['Bilik Lukisan', 738, 845]
      ],
      [
        ['Tangga', 555, 586],
        ['Makmal Fizik 1', 586, 646],
        ['Tandas', 646, 686],
        ['Makmal Fizik 2', 686, 738],
        ['Dewan Tun Teja', 738, 845]
      ],
      [
        ['Tangga', 555, 586],
        ['Bilik AKT Murid', 586, 638],
        ['Bilik AKT Murid', 638, 690],
        ['Bilik AKT Murid', 690, 742],
        ['Bilik AKT Murid', 742, 794],
        ['Bilik AKT Murid', 794, 845]
      ]
    ]
  },

  {
    nama: 'Blok Cempaka',
    y: 196,
    koridor: 1,
    tanda: '#9333ea',
    paksi: 'y',
    aras: [
      [
        ['Tangga', 555, 586],
        ['Bilik Sukan', 586, 626],
        ['Bilik MPV', 626, 696],
        ['PPKI', 696, 770],
        ['PPKI', 770, 845]
      ],
      [
        ['Tangga', 555, 586],
        ['Tandas', 586, 626],
        ['3A', 626, 694],
        ['3B', 694, 738],
        ['3C', 738, 782],
        ['PPKI', 782, 845]
      ]
    ]
  },

  {
    nama: 'Blok Melati',
    y: 326,
    koridor: 1,
    tanda: '#15803d',
    paksi: 'y',
    aras: [
      [
        ['Tangga', 555, 584],
        ['Pentas', 584, 652],
        ['Dewan Melati', 652, 772],
        ['Tangga', 772, 800],
        ['Stor Sukan', 800, 845]
      ],
      [
        ['Tangga', 555, 584],
        ['PA', 584, 646],
        ['1F', 646, 688],
        ['1E', 688, 730],
        ['1D', 730, 772],
        ['Tangga', 772, 800],
        ['Tandas', 800, 845]
      ],
      [
        ['Tangga', 555, 584],
        ['2D', 584, 646],
        ['1A', 646, 688],
        ['1B', 688, 730],
        ['1C', 730, 772],
        ['Tangga', 772, 800],
        ['Stor Bahasa Cina', 800, 845]
      ],
      [
        ['Tangga', 555, 584],
        ['2A', 584, 646],
        ['2B', 646, 688],
        ['2C', 688, 730],
        ['2E', 730, 772],
        ['Tangga', 772, 800],
        ['Tandas', 800, 845]
      ]
    ]
  }
];

/* ============================================================================
 * BANGUNAN LAIN & KAWASAN SEKOLAH (TIDAK BERTINGKAT)
 * ========================================================================== */
const LAIN = [
  ['Koperasi', 775, 126, 835, 198, 3.1, '#f5efe2', '#b45309', 'Kantin'],
  ['Kantin', 835, 126, 998, 198, 3.6, '#f7efe0', '#c2410c', 'Kantin'],
  ['Bilik solat', 835, 198, 916, 232, 2.9, '#f3eee2', '#15803d', 'Surau'],
  ['Bilik Makan Guru', 916, 198, 998, 232, 2.9, '#f3eee2', '#9a3412', 'Kantin'],
  ['Pondok Jaga', 948, 348, 1002, 398, 2.8, '#f3eee2', '#0f5438', 'Pentadbiran'],
  ['Gelanggang Bola Keranjang', 65, 124, 185, 368, 0.16, '#849fb0', '#5d7a8c', 'Gelanggang'],
  ['Tapak Perhimpunan & Tempat Letak Kereta', 775, 266, 932, 486, 0.14, '#cfd6dc', '#cfd6dc', 'Tapak'],
  ['Padang Sekolah (Tempat Berkumpul)', 468, 708, 992, 868, 0.1, '#58a449', '#58a449', 'Padang'],
  ['Laluan Berbumbung', 288, 200, 322, 265, 2.8, '#d9d4c7', '#2f6a52', 'Laluan'],
  ['Laluan Berbumbung', 642, 200, 676, 265, 2.8, '#d9d4c7', '#2f6a52', 'Laluan'],
  ['Laluan Berbumbung', 725, 265, 775, 290, 2.6, '#d9d4c7', '#2f6a52', 'Laluan'],
  ['Laluan Berbumbung', 280, 422, 345, 448, 2.6, '#d9d4c7', '#2f6a52', 'Laluan']
];

/* ============================================================================
 * LALUAN KECEMASAN (MENGIKUT ANAK PANAH MERAH PADA PELAN LAKARAN BARU)
 * ========================================================================== */
const BK = KONFIG.berkumpul;
const LALUAN = [
  {
    blok: 'Blok Mawar',
    aras: [1, 2, 3],
    pts: [[480, 210, 3], [705, 210, 3], [705, 210, 2], [705, 210, 1], [762, 240, 0], [762, 505, 0], [676, 650, 0], [BK.x, BK.y, 0]]
  },
  {
    blok: 'Blok Mawar',
    aras: [1, 2],
    pts: [[480, 210, 2], [705, 210, 2], [705, 210, 1], [762, 240, 0], [762, 505, 0], [676, 650, 0], [BK.x, BK.y, 0]]
  },
  {
    blok: 'Blok Mawar',
    aras: [1],
    pts: [[480, 210, 1], [705, 210, 1], [762, 240, 0], [762, 505, 0], [676, 650, 0], [BK.x, BK.y, 0]]
  },
  {
    blok: 'Blok Kenanga',
    aras: [1, 2, 3],
    pts: [[390, 345, 3], [706, 345, 3], [706, 345, 2], [706, 345, 1], [762, 345, 0], [762, 515, 0], [676, 650, 0], [BK.x, BK.y, 0]]
  },
  {
    blok: 'Blok Kenanga',
    aras: [1, 2],
    pts: [[460, 345, 2], [706, 345, 2], [706, 345, 1], [762, 345, 0], [762, 515, 0], [676, 650, 0], [BK.x, BK.y, 0]]
  },
  {
    blok: 'Blok Kenanga',
    aras: [1],
    pts: [[460, 345, 1], [460, 485, 0], [676, 515, 0], [676, 690, 0], [BK.x, BK.y, 0]]
  },
  {
    blok: 'Blok Melor',
    aras: [1, 2],
    pts: [[100, 485, 2], [136, 485, 2], [136, 485, 1], [136, 518, 0], [676, 518, 0], [676, 690, 0], [BK.x, BK.y, 0]]
  },
  {
    blok: 'Blok Melor',
    aras: [1],
    pts: [[136, 485, 1], [136, 518, 0], [676, 518, 0], [676, 690, 0], [BK.x, BK.y, 0]]
  },
  {
    blok: 'Blok Tanjung',
    aras: [1, 2, 3],
    pts: [[580, 485, 3], [728, 485, 3], [728, 485, 2], [728, 485, 1], [728, 520, 0], [676, 520, 0], [676, 690, 0], [BK.x, BK.y, 0]]
  },
  {
    blok: 'Blok Tanjung',
    aras: [1, 2],
    pts: [[410, 485, 2], [460, 485, 2], [460, 485, 1], [460, 520, 0], [676, 520, 0], [676, 690, 0], [BK.x, BK.y, 0]]
  },
  {
    blok: 'Blok Tanjung',
    aras: [1],
    pts: [[460, 485, 1], [460, 520, 0], [676, 520, 0], [676, 690, 0], [BK.x, BK.y, 0]]
  },
  {
    blok: 'Blok Anggerik',
    aras: [1, 2, 3, 4],
    pts: [[520, 635, 4], [676, 635, 4], [676, 635, 3], [676, 635, 2], [676, 635, 1], [676, 700, 0], [BK.x, BK.y, 0]]
  },
  {
    blok: 'Blok Anggerik',
    aras: [1, 2, 3],
    pts: [[520, 635, 3], [676, 635, 3], [676, 635, 2], [676, 635, 1], [676, 700, 0], [BK.x, BK.y, 0]]
  },
  {
    blok: 'Blok Anggerik',
    aras: [1, 2],
    pts: [[520, 635, 2], [676, 635, 2], [676, 635, 1], [676, 700, 0], [BK.x, BK.y, 0]]
  },
  {
    blok: 'Blok Anggerik',
    aras: [1],
    pts: [[520, 635, 1], [676, 635, 1], [676, 700, 0], [BK.x, BK.y, 0]]
  },
  {
    blok: 'Blok Bakawali',
    aras: [1, 2, 3, 4],
    pts: [[840, 635, 4], [1018, 635, 4], [1018, 635, 3], [1018, 635, 2], [1018, 635, 1], [1018, 790, 0], [BK.x, BK.y, 0]]
  },
  {
    blok: 'Blok Bakawali',
    aras: [1, 2, 3],
    pts: [[840, 635, 3], [1018, 635, 3], [1018, 635, 2], [1018, 635, 1], [1018, 790, 0], [BK.x, BK.y, 0]]
  },
  {
    blok: 'Blok Bakawali',
    aras: [1, 2],
    pts: [[840, 635, 2], [676, 635, 2], [676, 635, 1], [676, 700, 0], [BK.x, BK.y, 0]]
  },
  {
    blok: 'Blok Bakawali',
    aras: [1],
    pts: [[840, 635, 1], [676, 635, 1], [676, 700, 0], [BK.x, BK.y, 0]]
  },
  {
    blok: 'Blok Melati',
    aras: [1, 2, 3, 4],
    pts: [[378, 668, 4], [378, 788, 4], [378, 788, 3], [378, 788, 2], [378, 788, 1], [405, 790, 0], [BK.x, BK.y, 0]]
  },
  {
    blok: 'Blok Melati',
    aras: [1, 2, 3],
    pts: [[378, 668, 3], [378, 788, 3], [378, 788, 2], [378, 788, 1], [405, 790, 0], [BK.x, BK.y, 0]]
  },
  {
    blok: 'Blok Melati',
    aras: [1, 2],
    pts: [[378, 668, 2], [378, 788, 2], [378, 788, 1], [405, 790, 0], [BK.x, BK.y, 0]]
  },
  {
    blok: 'Blok Melati',
    aras: [1],
    pts: [[378, 668, 1], [378, 788, 1], [405, 790, 0], [BK.x, BK.y, 0]]
  },
  {
    blok: 'Blok Cempaka',
    aras: [1, 2],
    pts: [[248, 680, 2], [248, 570, 2], [248, 570, 1], [262, 570, 0], [262, 875, 0], [495, 835, 0], [BK.x, BK.y, 0]]
  },
  {
    blok: 'Blok Cempaka',
    aras: [1],
    pts: [[248, 680, 1], [248, 570, 1], [262, 570, 0], [262, 875, 0], [495, 835, 0], [BK.x, BK.y, 0]]
  },
  {
    blok: 'Blok Kesidang',
    aras: [1, 2, 3, 4],
    pts: [[118, 680, 4], [118, 570, 4], [118, 570, 3], [118, 570, 2], [118, 570, 1], [134, 570, 0], [134, 882, 0], [495, 845, 0], [BK.x, BK.y, 0]]
  },
  {
    blok: 'Blok Kesidang',
    aras: [1, 2, 3],
    pts: [[118, 680, 3], [118, 570, 3], [118, 570, 2], [118, 570, 1], [134, 570, 0], [134, 882, 0], [495, 845, 0], [BK.x, BK.y, 0]]
  },
  {
    blok: 'Blok Kesidang',
    aras: [1, 2],
    pts: [[118, 680, 2], [118, 570, 2], [118, 570, 1], [134, 570, 0], [134, 882, 0], [495, 845, 0], [BK.x, BK.y, 0]]
  },
  {
    blok: 'Blok Kesidang',
    aras: [1],
    pts: [[118, 680, 1], [118, 570, 1], [134, 570, 0], [134, 882, 0], [495, 845, 0], [BK.x, BK.y, 0]]
  },
  {
    blok: 'Kantin',
    aras: [1],
    pts: [[915, 210, 1], [940, 255, 0], [940, 505, 0], [1018, 505, 0], [1018, 790, 0], [BK.x, BK.y, 0]]
  }
];

/* ============================================================================
 * SENARAI GURU KELAS / PENYELARAS BILIK (PILIHAN)
 * ========================================================================== */
const GURU = {
  // Isikan senarai guru kelas atau penyelaras bilik di sini apabila tersedia.
};

/* ============================================================================
 * 2. FUNGSI PEMBANTU (KATEGORI, KOORDINAT, TEKSTUR, ESCAPE HTML)
 * ========================================================================== */

function elakHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function pxKeDunia(px, py) {
  return {
    x: (px - KONFIG.pusatX) * KONFIG.skala,
    z: (py - KONFIG.pusatY) * KONFIG.skala
  };
}

function kenalKategori(nama, jenisPaksa = '') {
  if (jenisPaksa && WARNA_KATEGORI[jenisPaksa]) return jenisPaksa;
  const n = nama.toLowerCase().trim();

  if (n.includes('tangga')) return 'Tangga';
  if (n.includes('tandas')) return 'Tandas';
  if (n.includes('stor') || n.includes('elektrik')) return 'Stor';
  if (n.includes('surau') || n.includes('solat') || n.includes('wuduk')) return 'Surau';
  if (n.includes('kantin') || n.includes('koperasi') || n.includes('makan guru')) return 'Kantin';
  if (n.includes('ppki')) return 'PPKI';
  if (n.includes('dewan') || n.includes('pentas') || n.includes('gymnasium') || n.includes('kokurikulum')) return 'Dewan';
  if (
    n.includes('pejabat') || n.includes('bilik guru') || n.includes('disiplin') ||
    n.includes('gkmp') || n.includes('pengawas') || n.includes('peperiksaan') ||
    n.includes('rehat guru') || n.includes('ubk') || n.includes('pbs') ||
    n.includes('pondok jaga') || n.includes('spbt')
  ) return 'Pentadbiran';
  if (
    n.includes('makmal') || n.includes('komputer') || n.includes('sains') ||
    n.includes('sal') || n.includes('persediaan') || n.includes('hibrid') ||
    n.includes('stem') || n.includes('kimia') || n.includes('biologi') ||
    n.includes('fizik') || n.includes('bestari')
  ) return 'Makmal / STEM';
  if (
    n.includes('bengkel') || n.includes('studio') || n.includes('jahitan') ||
    n.includes('masakan') || n.includes('mpv') || n.includes('lukisan')
  ) return 'Bengkel';

  if (/^pa\b|peralihan/.test(n)) return 'Peralihan';
  if (/^1[a-z]\b/.test(n)) return 'Tingkatan 1';
  if (/^2[a-z]\b/.test(n)) return 'Tingkatan 2';
  if (/^3[a-z]\b/.test(n)) return 'Tingkatan 3';
  if (/^4[a-z]\b/.test(n)) return 'Tingkatan 4';
  if (/^5[a-z]\b/.test(n)) return 'Tingkatan 5';

  return 'Bilik Khas';
}

function ialahKelas(nama, kategori) {
  return (
    kategori === 'Peralihan' ||
    kategori.startsWith('Tingkatan ') ||
    kategori === 'PPKI' ||
    /transit/.test(nama.toLowerCase())
  );
}

function balutTeks(ctx, teks, maksLebar) {
  const perkataan = teks.split(/\s+/);
  const baris = [];
  let semasa = '';
  for (const p of perkataan) {
    const cuba = semasa ? `${semasa} ${p}` : p;
    if (ctx.measureText(cuba).width > maksLebar && semasa) {
      baris.push(semasa);
      semasa = p;
    } else {
      semasa = cuba;
    }
  }
  if (semasa) baris.push(semasa);
  return baris.slice(0, 3);
}

function buatTeksturDinding(nama, warnaKategori, lebarPx = 512, tinggiPx = 220) {
  const c = document.createElement('canvas');
  c.width = lebarPx;
  c.height = tinggiPx;
  const ctx = c.getContext('2d');

  ctx.fillStyle = KONFIG.warnaDinding;
  ctx.fillRect(0, 0, lebarPx, tinggiPx);

  ctx.fillStyle = '#c8c0b1';
  ctx.fillRect(0, tinggiPx - 24, lebarPx, 24);

  ctx.fillStyle = warnaKategori;
  ctx.fillRect(0, 0, lebarPx, 36);

  ctx.fillStyle = '#6f8ea6';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4;
  if (lebarPx >= 320) {
    ctx.fillRect(22, 62, 52, 72);
    ctx.strokeRect(22, 62, 52, 72);
    ctx.fillRect(lebarPx - 74, 62, 52, 72);
    ctx.strokeRect(lebarPx - 74, 62, 52, 72);
  }

  ctx.fillStyle = '#1b2420';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  let saizFon = nama.length > 16 ? 34 : nama.length > 8 ? 44 : 58;
  ctx.font = `800 ${saizFon}px system-ui, -apple-system, Arial, sans-serif`;
  const maksW = lebarPx >= 320 ? lebarPx - 176 : lebarPx - 32;
  const baris = balutTeks(ctx, nama, maksW);
  if (baris.length > 1) {
    saizFon = Math.max(24, saizFon - 8);
    ctx.font = `800 ${saizFon}px system-ui, -apple-system, Arial, sans-serif`;
  }
  const tinggiBaris = saizFon * 1.15;
  const mulaY = 122 - ((baris.length - 1) * tinggiBaris) / 2;
  baris.forEach((b, i) => ctx.fillText(b, lebarPx / 2, mulaY + i * tinggiBaris));

  ctx.strokeStyle = 'rgba(0,0,0,0.12)';
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, lebarPx - 6, tinggiPx - 6);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function buatTeksturAtas(nama, warnaKategori, lebar = 512, tinggi = 256) {
  const c = document.createElement('canvas');
  c.width = lebar;
  c.height = tinggi;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#f8f7f3';
  ctx.fillRect(0, 0, lebar, tinggi);
  ctx.fillStyle = warnaKategori;
  ctx.globalAlpha = 0.28;
  ctx.fillRect(0, 0, lebar, tinggi);
  ctx.globalAlpha = 1;

  ctx.fillStyle = warnaKategori;
  ctx.fillRect(0, 0, lebar, 34);

  ctx.strokeStyle = 'rgba(24, 34, 29, 0.35)';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, lebar - 8, tinggi - 8);

  ctx.fillStyle = '#111815';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  let saizFon = nama.length > 18 ? 38 : nama.length > 10 ? 50 : 68;
  ctx.font = `800 ${saizFon}px system-ui, -apple-system, Arial, sans-serif`;
  const baris = balutTeks(ctx, nama, lebar - 48);
  const tinggiBaris = saizFon * 1.12;
  const mulaY = 142 - ((baris.length - 1) * tinggiBaris) / 2;
  baris.forEach((b, i) => ctx.fillText(b, lebar / 2, mulaY + i * tinggiBaris));

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function buatTeksturPapan(teks, warnaLatar = '#0f5438', warnaTeks = '#ffffff') {
  const c = document.createElement('canvas');
  const ctx = c.getContext('2d');
  ctx.font = '800 42px system-ui, -apple-system, Arial, sans-serif';
  const lebarTeks = ctx.measureText(teks).width;
  c.width = Math.max(220, Math.ceil(lebarTeks + 58));
  c.height = 88;

  const r = 18;
  ctx.fillStyle = warnaLatar;
  ctx.beginPath();
  ctx.moveTo(r, 4);
  ctx.lineTo(c.width - r, 4);
  ctx.quadraticCurveTo(c.width - 4, 4, c.width - 4, r);
  ctx.lineTo(c.width - 4, c.height - r);
  ctx.quadraticCurveTo(c.width - 4, c.height - 4, c.width - r, c.height - 4);
  ctx.lineTo(r, c.height - 4);
  ctx.quadraticCurveTo(4, c.height - 4, 4, c.height - r);
  ctx.lineTo(4, r);
  ctx.quadraticCurveTo(4, 4, r, 4);
  ctx.closePath();
  ctx.fill();

  ctx.lineWidth = 5;
  ctx.strokeStyle = 'rgba(255,255,255,0.92)';
  ctx.stroke();

  ctx.font = '800 42px system-ui, -apple-system, Arial, sans-serif';
  ctx.fillStyle = warnaTeks;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(teks, c.width / 2, c.height / 2 + 1);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return { tex, nisbah: c.width / c.height };
}

function buatSpritePapan(teks, warnaLatar = '#0f5438', warnaTeks = '#ffffff', skalaTinggi = 1.65) {
  const { tex, nisbah } = buatTeksturPapan(teks, warnaLatar, warnaTeks);
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: true });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(skalaTinggi * nisbah, skalaTinggi, 1);
  return sprite;
}

function kemaskiniSpritePapan(sprite, teks, warnaLatar, warnaTeks, skalaTinggi) {
  if (!sprite) return;
  const { tex, nisbah } = buatTeksturPapan(teks, warnaLatar, warnaTeks);
  sprite.material.map?.dispose();
  sprite.material.map = tex;
  sprite.material.needsUpdate = true;
  sprite.scale.set(skalaTinggi * nisbah, skalaTinggi, 1);
}

function buatBumbungPelana(panjang, lebar, tinggi, warna) {
  const bentuk = new THREE.Shape();
  const setengahL = lebar / 2 + 0.5;
  bentuk.moveTo(-setengahL, 0);
  bentuk.lineTo(0, tinggi);
  bentuk.lineTo(setengahL, 0);
  bentuk.closePath();

  const geo = new THREE.ExtrudeGeometry(bentuk, {
    depth: panjang + 0.75,
    bevelEnabled: false
  });
  geo.translate(0, 0, -(panjang + 0.75) / 2);
  geo.rotateY(Math.PI / 2);

  return new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: warna }));
}

function buatTeksturGelanggang() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#7391a6';
  ctx.fillRect(0, 0, 256, 512);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 5;
  ctx.strokeRect(18, 18, 220, 476);
  ctx.beginPath();
  ctx.moveTo(18, 256);
  ctx.lineTo(238, 256);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(128, 256, 38, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeRect(86, 18, 84, 86);
  ctx.strokeRect(86, 408, 84, 86);
  ctx.beginPath();
  ctx.arc(128, 104, 72, 0, Math.PI);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(128, 408, 72, Math.PI, 0);
  ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buatTeksturTapak() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 384;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#cfd6dc';
  ctx.fillRect(0, 0, 256, 384);
  ctx.strokeStyle = '#b4bdc5';
  ctx.lineWidth = 3;
  ctx.strokeRect(8, 8, 240, 368);
  ctx.strokeStyle = '#f8fafc';
  ctx.lineWidth = 4;
  for (let i = 0; i < 4; i++) {
    ctx.strokeRect(36 + i * 48, 225, 42, 74);
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 3;
  for (let r = 0; r < 5; r++) {
    const y = 60 + r * 26;
    ctx.beginPath();
    ctx.moveTo(32, y);
    ctx.lineTo(224, y);
    ctx.stroke();
  }
  ctx.fillStyle = '#27343f';
  ctx.font = '800 18px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('TAPAK PERHIMPUNAN', 128, 36);
  ctx.fillText('TEMPAT LETAK KERETA', 128, 342);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ============================================================================
 * 3. INISIALISASI SCENE, KAMERA, RENDERER & KAWALAN
 * ========================================================================== */

const kanvas = document.getElementById('kanvas3d');
const pembungkus = kanvas.parentElement;

const scene = new THREE.Scene();
scene.background = new THREE.Color(KONFIG.warnaLangit);
scene.fog = new THREE.Fog(KONFIG.warnaLangit, 145, 290);

const camera = new THREE.PerspectiveCamera(42, pembungkus.clientWidth / pembungkus.clientHeight, 0.5, 480);
camera.position.set(52, 68, 72);

const renderer = new THREE.WebGLRenderer({
  canvas: kanvas,
  antialias: true,
  powerPreference: 'high-performance'
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(pembungkus.clientWidth, pembungkus.clientHeight, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.enablePan = true;
controls.screenSpacePanning = false;
controls.maxPolarAngle = Math.PI / 2 - 0.07;
controls.minDistance = 14;
controls.maxDistance = 180;
controls.touches = {
  ONE: THREE.TOUCH.ROTATE,
  TWO: THREE.TOUCH.DOLLY_PAN
};

const ambient = new THREE.HemisphereLight('#f6fbff', '#5f7d4c', 1.15);
scene.add(ambient);

const matahari = new THREE.DirectionalLight('#fff8eb', 0.95);
matahari.position.set(55, 92, 48);
scene.add(matahari);

const isian = new THREE.DirectionalLight('#d8ecff', 0.35);
isian.position.set(-45, 35, -35);
scene.add(isian);

/* ============================================================================
 * 4. PEMBINAAN KAWASAN & MODEL 3D SEKOLAH
 * ========================================================================== */

const semuaBilik = [];
const semuaMeshesRaycast = [];
const kumpulanBumbung = [];
const kumpulanAras = new Map();
const kumpulanPapanBlok = [];
const kumpulanSorot = new THREE.Group();
scene.add(kumpulanSorot);

function daftarAras(aras, obj) {
  if (!kumpulanAras.has(aras)) kumpulanAras.set(aras, []);
  kumpulanAras.get(aras).push(obj);
}

const rumput = new THREE.Mesh(
  new THREE.PlaneGeometry(360, 360),
  new THREE.MeshLambertMaterial({ color: KONFIG.warnaRumput })
);
rumput.rotation.x = -Math.PI / 2;
rumput.position.y = -0.15;
scene.add(rumput);

const tapakKiriAtas = pxKeDunia(-12, 92);
const tapakKananBawah = pxKeDunia(1038, 902);
const tapakW = tapakKananBawah.x - tapakKiriAtas.x;
const tapakD = tapakKananBawah.z - tapakKiriAtas.z;
const tapakSekolah = new THREE.Mesh(
  new THREE.BoxGeometry(tapakW, 0.16, tapakD),
  new THREE.MeshLambertMaterial({ color: KONFIG.warnaTapak })
);
tapakSekolah.position.set(
  (tapakKiriAtas.x + tapakKananBawah.x) / 2,
  -0.08,
  (tapakKiriAtas.z + tapakKananBawah.z) / 2
);
scene.add(tapakSekolah);

function binaPagar() {
  const matPagar = new THREE.MeshLambertMaterial({ color: KONFIG.warnaPagar });
  const matTiang = new THREE.MeshLambertMaterial({ color: '#e8e2d5' });
  const h = 1.5;
  const x0 = tapakKiriAtas.x;
  const x1 = tapakKananBawah.x;
  const z0 = tapakKiriAtas.z;
  const z1 = tapakKananBawah.z;

  const binaSegmen = (ax, az, bx, bz) => {
    const dx = bx - ax;
    const dz = bz - az;
    const pjg = Math.hypot(dx, dz);
    const seg = new THREE.Mesh(new THREE.BoxGeometry(pjg, h, 0.25), matPagar);
    seg.position.set((ax + bx) / 2, h / 2, (az + bz) / 2);
    seg.rotation.y = -Math.atan2(dz, dx);
    scene.add(seg);
  };

  binaSegmen(x0, z0, x1, z0);
  binaSegmen(x0, z0, x0, z1);
  binaSegmen(x0, z1, x1, z1);

  const pintuAtas = pxKeDunia(1038, 325).z;
  const pintuBawah = pxKeDunia(1038, 425).z;
  binaSegmen(x1, z0, x1, pintuAtas);
  binaSegmen(x1, pintuBawah, x1, z1);

  [pintuAtas, pintuBawah].forEach((z) => {
    const tiang = new THREE.Mesh(new THREE.BoxGeometry(0.85, 2.9, 0.85), matTiang);
    tiang.position.set(x1, 1.45, z);
    scene.add(tiang);
  });

  const papanSekolah = buatSpritePapan('SMK (P) JALAN IPOH', '#0f5438', '#fef08a', 1.75);
  papanSekolah.position.set(x1 - 6.8, 5.2, (pintuAtas + pintuBawah) / 2);
  scene.add(papanSekolah);
}
binaPagar();

function binaPokok(px, py, saiz = 1) {
  const pos = pxKeDunia(px, py);
  const g = new THREE.Group();
  const batang = new THREE.Mesh(
    new THREE.CylinderGeometry(0.26 * saiz, 0.34 * saiz, 2.1 * saiz, 7),
    new THREE.MeshLambertMaterial({ color: '#6b4f35' })
  );
  batang.position.y = 1.05 * saiz;
  g.add(batang);

  const daun = new THREE.Mesh(
    new THREE.DodecahedronGeometry(1.65 * saiz, 0),
    new THREE.MeshLambertMaterial({ color: '#428740' })
  );
  daun.position.y = 2.95 * saiz;
  daun.scale.y = 0.85;
  g.add(daun);

  g.position.set(pos.x, 0, pos.z);
  scene.add(g);
}

[
  [-36, 150, 1.0], [-36, 330, 1.1], [-36, 540, 1.0], [-36, 760, 1.1],
  [180, 62, 1.1], [430, 62, 1.0], [670, 62, 1.1], [910, 62, 1.05],
  [1066, 180, 1.0], [1066, 540, 1.1], [1066, 760, 1.15],
  [180, 932, 1.0], [420, 932, 1.05], [680, 932, 1.1], [930, 932, 1.15],
  [215, 165, 0.72], [750, 130, 0.7], [405, 680, 0.65]
].forEach(([x, y, s]) => binaPokok(x, y, s));

function tambahTangga3D(induk, panjang, lebar, tinggi, x, y, z) {
  const matAnak = new THREE.MeshLambertMaterial({ color: '#94a3b8' });
  const bilAnak = 6;
  const g = new THREE.Group();
  for (let i = 0; i < bilAnak; i++) {
    const f = i / bilAnak;
    const anak = new THREE.Mesh(
      new THREE.BoxGeometry(panjang * 0.72, tinggi / bilAnak, (lebar * 0.7) / bilAnak + 0.12),
      matAnak
    );
    anak.position.set(0, f * tinggi + tinggi / (bilAnak * 2), -lebar * 0.32 + f * lebar * 0.64);
    g.add(anak);
  }
  g.position.set(x, y, z);
  induk.add(g);
}

function binaBlok() {
  const matLantai = new THREE.MeshLambertMaterial({ color: KONFIG.warnaLantai });
  const matTiang = new THREE.MeshLambertMaterial({ color: KONFIG.warnaTiang });
  const matTembok = new THREE.MeshLambertMaterial({ color: KONFIG.warnaTembokKoridor });
  const matDindingSisi = new THREE.MeshLambertMaterial({ color: KONFIG.warnaDinding });

  for (let idxBlok = 0; idxBlok < BLOK.length; idxBlok++) {
    const blok = BLOK[idxBlok];
    blok.namaAsal = blok.nama;
    blok.kunci = String(idxBlok);

    const menegak = blok.paksi === 'y';
    const jumAras = blok.aras.length;

    let minP = Infinity;
    let maxP = -Infinity;
    for (const senaraiBilik of blok.aras) {
      for (const [, a, b] of senaraiBilik) {
        if (a < minP) minP = a;
        if (b > maxP) maxP = b;
      }
    }

    const titikTengahP = (minP + maxP) / 2;
    const panjangBlok = (maxP - minP) * KONFIG.skala;
    const kedalamanPenuh = KONFIG.lebarBilik + KONFIG.lebarKoridor;
    const korBase = blok.koridor >= 0 ? 1 : -1;
    const kor = menegak ? -korBase : korBase;

    const pusatDunia = menegak
      ? pxKeDunia(blok.y, titikTengahP)
      : pxKeDunia(titikTengahP, blok.y);

    const grpBlok = new THREE.Group();
    grpBlok.position.set(pusatDunia.x, 0, pusatDunia.z);
    if (menegak) {
      grpBlok.rotation.y = -Math.PI / 2;
    }
    scene.add(grpBlok);

    for (let iAras = 0; iAras < jumAras; iAras++) {
      const noAras = iAras + 1;
      const yBawah = iAras * KONFIG.tinggiAras;
      const tinggiBilik = KONFIG.tinggiAras - KONFIG.tebalLantai;

      const grpAras = new THREE.Group();
      grpBlok.add(grpAras);
      daftarAras(noAras, grpAras);

      const papak = new THREE.Mesh(
        new THREE.BoxGeometry(panjangBlok + 0.3, KONFIG.tebalLantai, kedalamanPenuh + 0.25),
        matLantai
      );
      papak.position.set(0, yBawah + KONFIG.tebalLantai / 2, kor * (KONFIG.lebarKoridor / 2));
      grpAras.add(papak);

      const zKoridor = kor * (KONFIG.lebarBilik / 2 + KONFIG.lebarKoridor - 0.14);
      const tembok = new THREE.Mesh(
        new THREE.BoxGeometry(panjangBlok + 0.2, KONFIG.tinggiTembokKoridor, 0.24),
        matTembok
      );
      tembok.position.set(0, yBawah + KONFIG.tebalLantai + KONFIG.tinggiTembokKoridor / 2, zKoridor);
      grpAras.add(tembok);

      const bilTiang = Math.max(3, Math.round(panjangBlok / 5.0));
      for (let t = 0; t <= bilTiang; t++) {
        const tx = -panjangBlok / 2 + (t / bilTiang) * panjangBlok;
        const tiang = new THREE.Mesh(
          new THREE.BoxGeometry(0.3, tinggiBilik, 0.3),
          matTiang
        );
        tiang.position.set(tx, yBawah + KONFIG.tebalLantai + tinggiBilik / 2, zKoridor);
        grpAras.add(tiang);
      }

      for (let iBilik = 0; iBilik < blok.aras[iAras].length; iBilik++) {
        const [namaBilik, p0, p1] = blok.aras[iAras][iBilik];
        const lebarB = (p1 - p0) * KONFIG.skala;
        const tengahLokalX = ((p0 + p1) / 2 - titikTengahP) * KONFIG.skala;
        const kategori = kenalKategori(namaBilik);
        const warnaKat = WARNA_KATEGORI[kategori].warna;

        const wTexDepan = Math.max(200, Math.min(512, Math.round(lebarB * 74)));
        const wTexAtas = Math.max(240, Math.min(512, Math.round(lebarB * 82)));
        const texDepan = buatTeksturDinding(namaBilik, warnaKat, wTexDepan, 200);
        const texAtas = buatTeksturAtas(namaBilik, warnaKat, wTexAtas, 260);

        const matDepan = new THREE.MeshLambertMaterial({ map: texDepan });
        const matAtas = new THREE.MeshLambertMaterial({ map: texAtas });
        const kotak = new THREE.Mesh(
          new THREE.BoxGeometry(Math.max(0.4, lebarB - 0.08), tinggiBilik, KONFIG.lebarBilik),
          [matDindingSisi, matDindingSisi, matAtas, matLantai, matDepan, matDepan]
        );
        kotak.position.set(tengahLokalX, yBawah + KONFIG.tebalLantai + tinggiBilik / 2, 0);
        grpAras.add(kotak);

        if (kategori === 'Tangga') {
          tambahTangga3D(
            grpAras,
            lebarB * 0.8,
            KONFIG.lebarBilik * 0.72,
            tinggiBilik * 0.92,
            tengahLokalX,
            yBawah + KONFIG.tebalLantai + 0.04,
            kor * 0.15
          );
        }

        const pusatGlobal = new THREE.Vector3();
        kotak.updateWorldMatrix(true, false);
        kotak.getWorldPosition(pusatGlobal);

        const rekod = {
          jenisSunting: 'bilik',
          kunci: `${idxBlok}|${iAras}|${iBilik}`,
          idxBlok,
          iAras,
          iBilik,
          nama: namaBilik,
          namaAsal: namaBilik,
          blok: blok.nama,
          blokAsal: blok.namaAsal,
          aras: noAras,
          kategori,
          warna: warnaKat,
          ialahKelas: ialahKelas(namaBilik, kategori),
          mesh: kotak,
          matDepan,
          matAtas,
          wTexDepan,
          hTexDepan: 200,
          wTexAtas,
          hTexAtas: 260,
          pxPusat: menegak ? { x: blok.y, y: (p0 + p1) / 2 } : { x: (p0 + p1) / 2, y: blok.y },
          pusat: pusatGlobal,
          saiz: menegak
            ? { x: KONFIG.lebarBilik, y: tinggiBilik, z: lebarB }
            : { x: lebarB, y: tinggiBilik, z: KONFIG.lebarBilik }
        };
        kotak.userData.rekod = rekod;
        semuaBilik.push(rekod);
        semuaMeshesRaycast.push(kotak);
      }
    }

    const bumbung = buatBumbungPelana(panjangBlok, kedalamanPenuh, KONFIG.tinggiBumbung, KONFIG.warnaBumbung);
    bumbung.position.set(0, jumAras * KONFIG.tinggiAras, kor * (KONFIG.lebarKoridor / 2));
    grpBlok.add(bumbung);
    kumpulanBumbung.push(bumbung);

    const papan = buatSpritePapan(blok.nama, blok.tanda || '#0f5438', '#ffffff', 1.5);
    papan.position.set(0, jumAras * KONFIG.tinggiAras + KONFIG.tinggiBumbung + 1.8, kor * (KONFIG.lebarKoridor / 2));
    grpBlok.add(papan);
    kumpulanPapanBlok.push({
      idxBlok,
      sprite: papan,
      jumAras,
      tinggiBumbung: KONFIG.tinggiBumbung,
      warnaLatar: blok.tanda || '#0f5438',
      skalaTinggi: 1.5
    });
  }
}

function binaKawasanLain() {
  for (let idxLain = 0; idxLain < LAIN.length; idxLain++) {
    const itemLain = LAIN[idxLain];
    const [nama, x0, y0, x1, y1, tinggi, warnaD, warnaB, jenis] = itemLain;
    const p0 = pxKeDunia(x0, y0);
    const p1 = pxKeDunia(x1, y1);
    const w = Math.abs(p1.x - p0.x);
    const d = Math.abs(p1.z - p0.z);
    const cx = (p0.x + p1.x) / 2;
    const cz = (p0.z + p1.z) / 2;

    if (jenis === 'Gelanggang') {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(w, tinggi, d),
        new THREE.MeshLambertMaterial({ map: buatTeksturGelanggang() })
      );
      m.position.set(cx, tinggi / 2, cz);
      scene.add(m);
      const lbl = buatSpritePapan('Gelanggang', '#334155', '#ffffff', 1.35);
      lbl.position.set(cx, 2.5, cz);
      scene.add(lbl);
      continue;
    }

    if (jenis === 'Tapak') {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(w, tinggi, d),
        new THREE.MeshLambertMaterial({ map: buatTeksturTapak() })
      );
      m.position.set(cx, tinggi / 2, cz);
      scene.add(m);
      continue;
    }

    if (jenis === 'Padang') {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(w, tinggi, d),
        new THREE.MeshLambertMaterial({ color: warnaD })
      );
      m.position.set(cx, tinggi / 2, cz);
      scene.add(m);
      const sempadan = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(w * 0.92, 0.04, d * 0.86)),
        new THREE.LineBasicMaterial({ color: '#e2f5de' })
      );
      sempadan.position.set(cx, tinggi + 0.05, cz);
      scene.add(sempadan);
      continue;
    }

    if (jenis === 'Laluan') {
      const bumbungLaluan = new THREE.Mesh(
        new THREE.BoxGeometry(w, 0.24, d),
        new THREE.MeshLambertMaterial({ color: warnaB })
      );
      bumbungLaluan.position.set(cx, tinggi, cz);
      scene.add(bumbungLaluan);
      const tiangMat = new THREE.MeshLambertMaterial({ color: '#9aa5a0' });
      [
        [cx - w / 2 + 0.2, cz - d / 2 + 0.2],
        [cx + w / 2 - 0.2, cz - d / 2 + 0.2],
        [cx - w / 2 + 0.2, cz + d / 2 - 0.2],
        [cx + w / 2 - 0.2, cz + d / 2 - 0.2]
      ].forEach(([tx, tz]) => {
        const t = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, tinggi, 6), tiangMat);
        t.position.set(tx, tinggi / 2, tz);
        scene.add(t);
      });
      continue;
    }

    const kategori = kenalKategori(nama, jenis);
    const warnaKat = WARNA_KATEGORI[kategori].warna;
    const texDinding = buatTeksturDinding(nama, warnaKat, 384, 180);
    const texAtas = buatTeksturAtas(nama, warnaKat, 384, 200);
    const matDinding = new THREE.MeshLambertMaterial({ map: texDinding });
    const matAtas = new THREE.MeshLambertMaterial({ map: texAtas });
    const matSisi = new THREE.MeshLambertMaterial({ color: warnaD });

    const badan = new THREE.Mesh(
      new THREE.BoxGeometry(w, tinggi, d),
      [matSisi, matSisi, matAtas, matSisi, matDinding, matDinding]
    );
    badan.position.set(cx, tinggi / 2, cz);
    scene.add(badan);

    if (nama === 'Kantin' || nama === 'Koperasi' || nama === 'Pondok Jaga') {
      const bumbung = buatBumbungPelana(w, d, nama === 'Pondok Jaga' ? 1.1 : 1.65, warnaB);
      bumbung.position.set(cx, tinggi, cz);
      scene.add(bumbung);
      kumpulanBumbung.push(bumbung);
    }

    let labelSprite = null;
    let labelWarna = '#0f5438';
    let labelSkala = 1.2;
    if (nama === 'Kantin' || nama === 'Pondok Jaga') {
      labelWarna = nama === 'Kantin' ? '#c2410c' : '#0f5438';
      labelSkala = nama === 'Kantin' ? 1.5 : 1.2;
      labelSprite = buatSpritePapan(nama, labelWarna, '#ffffff', labelSkala);
      labelSprite.position.set(cx, tinggi + 2.6, cz);
      scene.add(labelSprite);
    }

    const blokLabel = nama === 'Pondok Jaga' ? 'Kawasan Utama' : 'Kantin (1 Tingkat)';
    const rekod = {
      jenisSunting: 'lain',
      kunci: String(idxLain),
      idxLain,
      jenisPaksa: jenis,
      nama,
      namaAsal: nama,
      blok: blokLabel,
      blokAsal: nama === 'Pondok Jaga' ? 'Kawasan Utama' : 'Kantin',
      aras: 1,
      kategori,
      warna: warnaKat,
      ialahKelas: false,
      mesh: badan,
      matDepan: matDinding,
      matAtas,
      wTexDepan: 384,
      hTexDepan: 180,
      wTexAtas: 384,
      hTexAtas: 200,
      labelSprite,
      labelWarna,
      labelSkala,
      pxPusat: { x: (x0 + x1) / 2, y: (y0 + y1) / 2 },
      pusat: new THREE.Vector3(cx, tinggi / 2, cz),
      saiz: { x: w, y: tinggi, z: d }
    };
    badan.userData.rekod = rekod;
    semuaBilik.push(rekod);
    semuaMeshesRaycast.push(badan);
  }
}

function binaTempatBerkumpul() {
  const pos = pxKeDunia(KONFIG.berkumpul.x, KONFIG.berkumpul.y);
  const jejari = KONFIG.berkumpul.jejari * KONFIG.skala;

  const bulatan = new THREE.Mesh(
    new THREE.RingGeometry(jejari * 0.72, jejari, 40),
    new THREE.MeshBasicMaterial({ color: '#16a34a', side: THREE.DoubleSide })
  );
  bulatan.rotation.x = -Math.PI / 2;
  bulatan.position.set(pos.x, 0.2, pos.z);
  scene.add(bulatan);

  const isi = new THREE.Mesh(
    new THREE.CircleGeometry(jejari * 0.72, 40),
    new THREE.MeshBasicMaterial({ color: '#86efac', transparent: true, opacity: 0.45, side: THREE.DoubleSide })
  );
  isi.rotation.x = -Math.PI / 2;
  isi.position.set(pos.x, 0.18, pos.z);
  scene.add(isi);

  const papan = buatSpritePapan('TEMPAT BERKUMPUL', '#15803d', '#ffffff', 1.8);
  papan.position.set(pos.x, 4.9, pos.z);
  scene.add(papan);
}

binaBlok();
binaKawasanLain();
binaTempatBerkumpul();

/* ============================================================================
 * 5. LALUAN KECEMASAN (ANAK PANAH MERAH BERGERAK TEMBUS BANGUNAN)
 * ========================================================================== */

const kumpulanLaluan = new THREE.Group();
kumpulanLaluan.visible = false;
scene.add(kumpulanLaluan);

const senaraiLaluanObj = [];

function tinggiUntukAras(aras) {
  if (!aras || aras <= 0) return 0.9;
  return (aras - 1) * KONFIG.tinggiAras + 1.5;
}

function binaSemuaLaluan() {
  const geoKon = new THREE.ConeGeometry(0.65, 1.7, 8);
  geoKon.rotateX(Math.PI / 2);

  const matKon = new THREE.MeshBasicMaterial({
    color: '#ff1f1f',
    depthTest: false,
    transparent: true,
    opacity: 0.96
  });

  for (const l of LALUAN) {
    const titik3D = l.pts.map(([x, y, a]) => {
      const p = pxKeDunia(x, y);
      return new THREE.Vector3(p.x, tinggiUntukAras(a), p.z);
    });

    const grp = new THREE.Group();
    grp.renderOrder = 25;

    const geoGaris = new THREE.BufferGeometry().setFromPoints(titik3D);
    const matGaris = new THREE.LineBasicMaterial({
      color: '#dc2626',
      depthTest: false,
      transparent: true,
      opacity: 0.92
    });
    const garis = new THREE.Line(geoGaris, matGaris);
    garis.renderOrder = 24;
    grp.add(garis);

    const segmen = [];
    let jumPanjang = 0;
    for (let i = 0; i < titik3D.length - 1; i++) {
      const p0 = titik3D[i];
      const p1 = titik3D[i + 1];
      const d = p0.distanceTo(p1);
      if (d > 0.01) {
        segmen.push({ p0, p1, mula: jumPanjang, pjg: d });
        jumPanjang += d;
      }
    }

    const bilKon = Math.max(2, Math.floor(jumPanjang / 9.5));
    const kons = [];
    for (let k = 0; k < bilKon; k++) {
      const kon = new THREE.Mesh(geoKon, matKon);
      kon.renderOrder = 26;
      grp.add(kon);
      kons.push({ mesh: kon, offset: k / bilKon });
    }

    kumpulanLaluan.add(grp);
    senaraiLaluanObj.push({
      blok: l.blok,
      blokAsal: l.blok,
      aras: l.aras,
      group: grp,
      segmen,
      jumPanjang,
      kons
    });
  }
}
binaSemuaLaluan();

function kedudukanDiLaluan(item, t) {
  const jarak = ((t % 1) + 1) % 1 * item.jumPanjang;
  for (const s of item.segmen) {
    if (jarak <= s.mula + s.pjg) {
      const f = (jarak - s.mula) / s.pjg;
      return {
        pos: new THREE.Vector3().lerpVectors(s.p0, s.p1, f),
        arah: s.p1
      };
    }
  }
  const akhir = item.segmen[item.segmen.length - 1];
  return { pos: akhir.p1.clone(), arah: akhir.p1 };
}

/* ============================================================================
 * 6. STATUS ANTARAMUKA, SOROTAN CAHAYA, CARIAN & PANEL INFO
 * ========================================================================== */

let arasSemasa = 0;
let modKecemasan = false;
let bilikTerpilih = null;
let hasilCarian = [];
let animasiKamera = null;
const matCahayaPutih = [];

// Status mod sunting nama (disambung ke server.py / localStorage)
let kodSuntingAktif = null;
let modServerAda = false;
let dataOverrides = { blok: {}, bilik: {}, lain: {}, dikemaskini: null };
const KUNCI_STORAGE_LOKAL = 'pelan3d_overrides_v1';

function kemaskiniSorotan() {
  while (kumpulanSorot.children.length > 0) {
    const ch = kumpulanSorot.children.pop();
    ch.geometry?.dispose();
    if (Array.isArray(ch.material)) ch.material.forEach((m) => m.dispose());
    else ch.material?.dispose();
  }
  matCahayaPutih.length = 0;

  const senarai = [];
  if (bilikTerpilih) senarai.push({ rekod: bilikTerpilih, jenis: 'pilih' });
  for (const r of hasilCarian) {
    if (bilikTerpilih && r === bilikTerpilih) continue;
    senarai.push({ rekod: r, jenis: 'cari' });
  }

  for (const { rekod, jenis } of senarai) {
    const w = rekod.saiz.x + 0.35;
    const h = rekod.saiz.y + 0.35;
    const d = rekod.saiz.z + 0.35;

    const matIsi = new THREE.MeshBasicMaterial({
      color: jenis === 'pilih' ? '#fef08a' : '#ffffff',
      transparent: true,
      opacity: jenis === 'pilih' ? 0.36 : 0.42,
      depthTest: false
    });
    const isi = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), matIsi);
    isi.position.copy(rekod.pusat);
    isi.renderOrder = 20;
    kumpulanSorot.add(isi);
    matCahayaPutih.push({ mat: matIsi, asas: jenis === 'pilih' ? 0.36 : 0.42, jenis });

    const matGaris = new THREE.LineBasicMaterial({
      color: jenis === 'pilih' ? '#facc15' : '#ffffff',
      transparent: true,
      opacity: 0.98,
      depthTest: false
    });
    const garis = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, d)),
      matGaris
    );
    garis.position.copy(rekod.pusat);
    garis.renderOrder = 21;
    kumpulanSorot.add(garis);
    matCahayaPutih.push({ mat: matGaris, asas: 0.95, jenis });
  }
}

function kiraPandanganPenuh() {
  const b = new THREE.Box3();
  b.expandByPoint(new THREE.Vector3(tapakKiriAtas.x, 0, tapakKiriAtas.z));
  b.expandByPoint(new THREE.Vector3(tapakKananBawah.x, 15, tapakKananBawah.z));

  const pusat = b.getCenter(new THREE.Vector3());
  const saiz = b.getSize(new THREE.Vector3());

  const fovRad = THREE.MathUtils.degToRad(camera.fov);
  const aspek = camera.aspect || 0.55;
  const arah = new THREE.Vector3(0.28, 0.82, 0.86).normalize();

  const sudutHoriz = 2 * Math.atan(Math.tan(fovRad / 2) * aspek);
  const jarakV = (saiz.z * 0.68 + saiz.y * 0.72) / Math.tan(fovRad / 2);
  const jarakH = (saiz.x * 0.70) / Math.tan(sudutHoriz / 2);
  const jarak = Math.max(jarakV, jarakH) * 1.24;

  return {
    target: pusat.clone().add(new THREE.Vector3(0, 1.0, 2.0)),
    pos: pusat.clone().addScaledVector(arah, jarak)
  };
}

function gerakKameraKe(posBaru, targetBaru, serta = false) {
  if (serta) {
    camera.position.copy(posBaru);
    controls.target.copy(targetBaru);
    controls.update();
    animasiKamera = null;
    return;
  }
  animasiKamera = {
    mulaPos: camera.position.clone(),
    mulaTgt: controls.target.clone(),
    akhirPos: posBaru.clone(),
    akhirTgt: targetBaru.clone(),
    mula: performance.now(),
    tempoh: 620
  };
}

function fokusBilik(rekod) {
  const arah = new THREE.Vector3(0.28, 0.82, 0.90).normalize();
  const jarak = Math.max(30, Math.max(rekod.saiz.x, rekod.saiz.z) * 4.2);
  gerakKameraKe(
    rekod.pusat.clone().addScaledVector(arah, jarak),
    rekod.pusat.clone()
  );
}

function fokusLaluanBilik(rekod) {
  const bkDunia = pxKeDunia(KONFIG.berkumpul.x, KONFIG.berkumpul.y);
  const titikBK = new THREE.Vector3(bkDunia.x, 1.0, bkDunia.z);
  const tengah = new THREE.Vector3().addVectors(rekod.pusat, titikBK).multiplyScalar(0.5);
  tengah.x += 2.0;
  tengah.z += 3.5;
  const jarakDua = rekod.pusat.distanceTo(titikBK);
  const arah = new THREE.Vector3(0.20, 0.88, 0.78).normalize();
  const aspek = camera.aspect || 0.55;
  const jarak = Math.max(52, jarakDua * (aspek < 0.7 ? 2.45 : 1.7));
  gerakKameraKe(tengah.clone().addScaledVector(arah, jarak), tengah);
}

function pilihAras(aras) {
  arasSemasa = aras;
  document.querySelectorAll('#barisAras [data-aras]').forEach((btn) => {
    btn.classList.toggle('aktif', Number(btn.dataset.aras) === aras);
  });

  for (const [no, senarai] of kumpulanAras.entries()) {
    const kelihatan = aras === 0 || no <= aras;
    senarai.forEach((obj) => { obj.visible = kelihatan; });
  }

  kumpulanBumbung.forEach((b) => { b.visible = aras === 0; });

  kumpulanPapanBlok.forEach((item) => {
    item.sprite.visible = aras === 0;
    const arasPapar = aras === 0 ? item.jumAras : Math.min(aras, item.jumAras);
    const tambahan = aras === 0 ? item.tinggiBumbung + 1.8 : 1.7;
    item.sprite.position.y = arasPapar * KONFIG.tinggiAras + tambahan;
  });

  document.getElementById('labelAras').textContent = aras === 0 ? 'Semua Aras' : `Aras 1 – ${aras}`;
}

function kemaskiniVisibilitiLaluan() {
  kumpulanLaluan.visible = modKecemasan;
  if (!modKecemasan) return;

  if (bilikTerpilih) {
    let jumpa = false;
    for (const item of senaraiLaluanObj) {
      const sepadan = item.blokAsal === bilikTerpilih.blokAsal &&
        item.aras[item.aras.length - 1] === bilikTerpilih.aras;
      item.group.visible = sepadan;
      if (sepadan) jumpa = true;
    }
    if (!jumpa) {
      for (const item of senaraiLaluanObj) {
        item.group.visible = item.blokAsal === bilikTerpilih.blokAsal;
      }
    }
  } else {
    const maksimum = new Map();
    for (const item of senaraiLaluanObj) {
      const top = Math.max(...item.aras);
      const lama = maksimum.get(item.blokAsal) || 0;
      if (top > lama) maksimum.set(item.blokAsal, top);
    }
    for (const item of senaraiLaluanObj) {
      const top = Math.max(...item.aras);
      item.group.visible = top === maksimum.get(item.blokAsal);
    }
  }
}

const panelInfo = document.getElementById('panelInfo');

function tutupPanelInfo(padamPilihan = true) {
  panelInfo.classList.remove('buka');
  if (padamPilihan) {
    bilikTerpilih = null;
    kemaskiniSorotan();
    kemaskiniVisibilitiLaluan();
  }
}

function paparInfoBilik(rekod) {
  const guru = GURU[rekod.nama] || GURU[rekod.namaAsal] || GURU[`${rekod.blok}|${rekod.nama}`] || GURU[`${rekod.blokAsal}|${rekod.namaAsal}`] || '';
  const blokGuru = guru
    ? `<div class="panel-guru">Guru / Penyelaras: ${elakHtml(guru)}</div>`
    : '';
  const blokKecemasan = modKecemasan
    ? `<div class="panel-kecemasan">Dari <strong>${elakHtml(rekod.nama)}</strong> (${elakHtml(rekod.blok)}, Aras ${rekod.aras}): ikut anak panah merah turun tangga menuju ke <strong>Tempat Berkumpul (Padang Sekolah)</strong>.</div>`
    : '';
  const blokSunting = kodSuntingAktif
    ? `<div class="panel-sunting-ringkas" id="borangSuntingRingkas">
         <input id="inputNamaBilikRingkas" type="text" maxlength="80" value="${elakHtml(rekod.nama)}" aria-label="Tukar nama bilik">
         <button type="button" class="btn-aksi utama" id="btnSimpanBilikRingkas">Simpan Nama</button>
       </div>`
    : '';

  panelInfo.innerHTML = `
    <div class="panel-kepala">
      <div>
        <h2 class="panel-tajuk">
          <span class="penanda-warna" style="background:${rekod.warna}"></span>${elakHtml(rekod.nama)}
        </h2>
        <p class="panel-sub">${elakHtml(rekod.blok)} &bull; Aras ${rekod.aras} &bull; ${elakHtml(rekod.kategori)}</p>
      </div>
      <button type="button" class="btn-tutup" id="btnTutupPanel" aria-label="Tutup">&times;</button>
    </div>
    ${blokGuru}
    ${blokKecemasan}
    ${blokSunting}
  `;
  panelInfo.classList.add('buka');
  document.getElementById('btnTutupPanel').addEventListener('click', () => tutupPanelInfo(true));

  if (kodSuntingAktif) {
    const inp = document.getElementById('inputNamaBilikRingkas');
    const btn = document.getElementById('btnSimpanBilikRingkas');
    const laksanaSimpan = async () => {
      const namaBaru = inp.value.trim();
      if (!namaBaru) return;
      btn.disabled = true;
      btn.textContent = 'Menyimpan...';
      const berjaya = await simpanPerubahanNama(rekod.jenisSunting, rekod.kunci, namaBaru);
      if (berjaya) {
        paparInfoBilik(rekod);
      } else {
        btn.disabled = false;
        btn.textContent = 'Simpan Nama';
      }
    };
    btn.addEventListener('click', laksanaSimpan);
    inp.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter') laksanaSimpan();
    });
  }
}

function paparInfoCarian(senarai, kata) {
  if (senarai.length === 0) {
    panelInfo.innerHTML = `
      <div class="panel-kepala">
        <div>
          <h2 class="panel-tajuk">Tiada padanan ditemui</h2>
          <p class="panel-sub">Tiada bilik atau kategori sepadan dengan "${elakHtml(kata)}".</p>
        </div>
        <button type="button" class="btn-tutup" id="btnTutupPanel" aria-label="Tutup">&times;</button>
      </div>
    `;
    panelInfo.classList.add('buka');
    document.getElementById('btnTutupPanel').addEventListener('click', () => padamCarian());
    return;
  }

  const cipHtml = senarai.slice(0, 48).map((r, idx) =>
    `<button type="button" class="cip-hasil" data-idx="${idx}">${elakHtml(r.nama)}</button>`
  ).join('');
  const lebihan = senarai.length > 48 ? `<span class="panel-sub"> +${senarai.length - 48} lagi</span>` : '';

  panelInfo.innerHTML = `
    <div class="panel-kepala">
      <div>
        <h2 class="panel-tajuk">${senarai.length} tempat ditemui</h2>
        <p class="panel-sub">Tekan nama bilik di bawah untuk fokus kamera.</p>
      </div>
      <button type="button" class="btn-tutup" id="btnTutupPanel" aria-label="Tutup">&times;</button>
    </div>
    <div class="senarai-carian">${cipHtml}${lebihan}</div>
  `;
  panelInfo.classList.add('buka');
  document.getElementById('btnTutupPanel').addEventListener('click', () => padamCarian());
  panelInfo.querySelectorAll('.cip-hasil').forEach((btn) => {
    btn.addEventListener('click', () => {
      const r = senarai[Number(btn.dataset.idx)];
      if (r) pilihBilik(r, true);
    });
  });
}

function paparInfoKecemasanUmum() {
  panelInfo.innerHTML = `
    <div class="panel-kepala">
      <div>
        <h2 class="panel-tajuk" style="color:#b91c1c;">Laluan Kecemasan Aktif</h2>
        <p class="panel-sub">Anak panah merah mengikut pelan lakaran menuju ke <strong>Tempat Berkumpul (Padang Sekolah)</strong>. Tekan mana-mana bilik untuk lihat laluan dari bilik itu sahaja.</p>
      </div>
      <button type="button" class="btn-tutup" id="btnTutupPanel" aria-label="Tutup">&times;</button>
    </div>
  `;
  panelInfo.classList.add('buka');
  document.getElementById('btnTutupPanel').addEventListener('click', () => {
    panelInfo.classList.remove('buka');
  });
}

function pilihBilik(rekod, bukaAras = true) {
  bilikTerpilih = rekod;
  if (bukaAras && rekod.aras > 0 && rekod.jenisSunting === 'bilik') {
    pilihAras(rekod.aras);
  }
  kemaskiniSorotan();
  kemaskiniVisibilitiLaluan();
  paparInfoBilik(rekod);
  if (modKecemasan) fokusLaluanBilik(rekod);
  else fokusBilik(rekod);
}

/* ============================================================================
 * 7. CARIAN PINTAR (NAMA ATAU JENIS)
 * ========================================================================== */

const kotakCarian = document.getElementById('kotakCarian');
const btnPadamCarian = document.getElementById('btnPadamCarian');

function jalankanCarian(teksMentah) {
  const q = teksMentah.trim().toLowerCase();
  btnPadamCarian.classList.toggle('kelihatan', q.length > 0);

  if (!q) {
    hasilCarian = [];
    kemaskiniSorotan();
    if (bilikTerpilih) paparInfoBilik(bilikTerpilih);
    else if (modKecemasan) paparInfoKecemasanUmum();
    else panelInfo.classList.remove('buka');
    return;
  }

  hasilCarian = semuaBilik.filter((r) => {
    const nama = r.nama.toLowerCase();
    const kat = r.kategori.toLowerCase();
    const blok = r.blok.toLowerCase();
    if (q === 'kelas' || q === 'bilik darjah') return r.ialahKelas;
    if (q === 'tingkatan') return r.kategori.startsWith('Tingkatan');
    return nama.includes(q) || kat.includes(q) || blok.includes(q);
  });

  if (hasilCarian.length === 1) {
    pilihBilik(hasilCarian[0], true);
  } else {
    bilikTerpilih = null;
    pilihAras(0);
    kemaskiniSorotan();
    kemaskiniVisibilitiLaluan();
    const p = kiraPandanganPenuh();
    gerakKameraKe(p.pos, p.target);
    paparInfoCarian(hasilCarian, teksMentah.trim());
  }
}

function padamCarian() {
  kotakCarian.value = '';
  jalankanCarian('');
}

let masaCarian = null;
kotakCarian.addEventListener('input', () => {
  clearTimeout(masaCarian);
  masaCarian = setTimeout(() => jalankanCarian(kotakCarian.value), 120);
});
kotakCarian.addEventListener('search', () => jalankanCarian(kotakCarian.value));
btnPadamCarian.addEventListener('click', padamCarian);

/* ============================================================================
 * 8. INTERAKSI SENTUH / KLIK (< 6 PIKSEL GERAKAN)
 * ========================================================================== */

const raycaster = new THREE.Raycaster();
const tetikus = new THREE.Vector2();
let mulaTekan = null;

renderer.domElement.addEventListener('pointerdown', (e) => {
  mulaTekan = { x: e.clientX, y: e.clientY };
});

renderer.domElement.addEventListener('pointerup', (e) => {
  if (!mulaTekan) return;
  const jarak = Math.hypot(e.clientX - mulaTekan.x, e.clientY - mulaTekan.y);
  mulaTekan = null;
  if (jarak >= 6) return;

  const rect = renderer.domElement.getBoundingClientRect();
  tetikus.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  tetikus.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

  raycaster.setFromCamera(tetikus, camera);
  const langgar = raycaster.intersectObjects(semuaMeshesRaycast, false);
  const kena = langgar.find((h) => {
    let o = h.object;
    while (o) {
      if (!o.visible) return false;
      o = o.parent;
    }
    return true;
  });

  if (kena && kena.object.userData.rekod) {
    pilihBilik(kena.object.userData.rekod, false);
  }
});

document.querySelectorAll('#barisAras [data-aras]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const a = Number(btn.dataset.aras);
    pilihAras(a);
    if (bilikTerpilih && arasSemasa > 0 && bilikTerpilih.aras > arasSemasa) {
      tutupPanelInfo(true);
    }
    if (a === 0 && !bilikTerpilih) {
      const p = kiraPandanganPenuh();
      gerakKameraKe(p.pos, p.target);
    }
  });
});

const btnKecemasan = document.getElementById('btnKecemasan');
btnKecemasan.addEventListener('click', () => {
  modKecemasan = !modKecemasan;
  btnKecemasan.classList.toggle('aktif', modKecemasan);
  btnKecemasan.setAttribute('aria-pressed', String(modKecemasan));
  kemaskiniVisibilitiLaluan();

  if (modKecemasan) {
    if (bilikTerpilih) {
      paparInfoBilik(bilikTerpilih);
      fokusLaluanBilik(bilikTerpilih);
    } else {
      pilihAras(0);
      const p = kiraPandanganPenuh();
      gerakKameraKe(p.pos, p.target);
      paparInfoKecemasanUmum();
    }
  } else {
    if (bilikTerpilih) paparInfoBilik(bilikTerpilih);
    else panelInfo.classList.remove('buka');
  }
});

document.getElementById('btnResetKamera').addEventListener('click', () => {
  const p = kiraPandanganPenuh();
  gerakKameraKe(p.pos, p.target);
});

const btnLegenda = document.getElementById('btnLegenda');
const panelLegenda = document.getElementById('panelLegenda');
panelLegenda.innerHTML =
  '<div class="legenda-tajuk">Petunjuk Warna Kategori</div>' +
  Object.values(WARNA_KATEGORI).map(
    (k) => `<div class="legenda-item"><span class="legenda-warna" style="background:${k.warna}"></span><span>${k.label}</span></div>`
  ).join('');

btnLegenda.addEventListener('click', () => {
  const buka = panelLegenda.classList.toggle('buka');
  btnLegenda.setAttribute('aria-expanded', String(buka));
});

/* ============================================================================
 * 9. FUNGSI TUKAR NAMA (RENAME) BLOK & KELAS/RUANG (SYNC SERVER.PY + LOKAL)
 * ========================================================================== */

function kemaskiniNamaBlok3D(idxBlok, namaBaru) {
  const blok = BLOK[idxBlok];
  if (!blok || blok.nama === namaBaru) return;
  blok.nama = namaBaru;

  for (const r of semuaBilik) {
    if (r.idxBlok === idxBlok) {
      r.blok = namaBaru;
    }
  }

  const papan = kumpulanPapanBlok.find((p) => p.idxBlok === idxBlok);
  if (papan) {
    kemaskiniSpritePapan(papan.sprite, namaBaru, papan.warnaLatar, '#ffffff', papan.skalaTinggi);
  }
}

function kemaskiniNamaBilik3D(rekod, namaBaru) {
  if (!rekod || rekod.nama === namaBaru) return;
  rekod.nama = namaBaru;

  if (rekod.jenisSunting === 'bilik') {
    BLOK[rekod.idxBlok].aras[rekod.iAras][rekod.iBilik][0] = namaBaru;
  } else if (rekod.jenisSunting === 'lain') {
    LAIN[rekod.idxLain][0] = namaBaru;
  }

  const kategori = kenalKategori(namaBaru, rekod.jenisPaksa || '');
  const warnaKat = WARNA_KATEGORI[kategori].warna;
  rekod.kategori = kategori;
  rekod.warna = warnaKat;
  rekod.ialahKelas = rekod.jenisSunting === 'bilik' ? ialahKelas(namaBaru, kategori) : false;

  const texDepan = buatTeksturDinding(namaBaru, warnaKat, rekod.wTexDepan, rekod.hTexDepan);
  rekod.matDepan.map?.dispose();
  rekod.matDepan.map = texDepan;
  rekod.matDepan.needsUpdate = true;

  const texAtas = buatTeksturAtas(namaBaru, warnaKat, rekod.wTexAtas, rekod.hTexAtas);
  rekod.matAtas.map?.dispose();
  rekod.matAtas.map = texAtas;
  rekod.matAtas.needsUpdate = true;

  if (rekod.labelSprite) {
    kemaskiniSpritePapan(rekod.labelSprite, namaBaru, rekod.labelWarna, '#ffffff', rekod.labelSkala);
  }
}

function terapkanOverrides(data) {
  const blokMap = (data && typeof data.blok === 'object' && data.blok) || {};
  const bilikMap = (data && typeof data.bilik === 'object' && data.bilik) || {};
  const lainMap = (data && typeof data.lain === 'object' && data.lain) || {};

  for (let i = 0; i < BLOK.length; i++) {
    const namaSasaran = blokMap[String(i)] || BLOK[i].namaAsal;
    kemaskiniNamaBlok3D(i, namaSasaran);
  }

  for (const r of semuaBilik) {
    const peta = r.jenisSunting === 'bilik' ? bilikMap : lainMap;
    const namaSasaran = peta[r.kunci] || r.namaAsal;
    kemaskiniNamaBilik3D(r, namaSasaran);
  }

  if (bilikTerpilih && panelInfo.classList.contains('buka')) {
    paparInfoBilik(bilikTerpilih);
  }
}

async function muatOverrides(senyap = false) {
  try {
    const res = await fetch('/api/nama', { cache: 'no-store' });
    if (!res.ok) throw new Error('Tiada pelayan API');
    const json = await res.json();
    if (json && json.ok && json.data) {
      modServerAda = true;
      const berubah = !dataOverrides.dikemaskini || json.data.dikemaskini !== dataOverrides.dikemaskini;
      dataOverrides = json.data;
      if (berubah || !senyap) {
        terapkanOverrides(dataOverrides);
      }
      kemaskiniLabelServerSunting();
      return;
    }
  } catch {
    modServerAda = false;
  }

  if (!senyap) {
    try {
      const mentah = localStorage.getItem(KUNCI_STORAGE_LOKAL);
      if (mentah) {
        dataOverrides = JSON.parse(mentah);
        terapkanOverrides(dataOverrides);
      }
    } catch {
      // Abaikan jika storan pelayar disekat
    }
    kemaskiniLabelServerSunting();
  }
}

async function simpanPerubahanNama(jenis, kunci, namaBaru) {
  const bersih = namaBaru.trim().slice(0, 80);
  if (!bersih) return false;

  if (modServerAda) {
    try {
      const res = await fetch('/api/nama', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kod: kodSuntingAktif, jenis, kunci, nama: bersih })
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setMesejSunting(json.ralat || 'Gagal menyimpan perubahan.', true);
        return false;
      }
      dataOverrides = json.data;
      terapkanOverrides(dataOverrides);
      setMesejSunting(`Berjaya disimpan: "${bersih}"`, false);
      return true;
    } catch {
      setMesejSunting('Sambungan pelayan terputus.', true);
      return false;
    }
  } else {
    if (!dataOverrides[jenis]) dataOverrides[jenis] = {};
    dataOverrides[jenis][kunci] = bersih;
    dataOverrides.dikemaskini = new Date().toISOString();
    try {
      localStorage.setItem(KUNCI_STORAGE_LOKAL, JSON.stringify(dataOverrides));
    } catch {
      // Abaikan
    }
    terapkanOverrides(dataOverrides);
    setMesejSunting(`Disimpan pada pelayar ini: "${bersih}"`, false);
    return true;
  }
}

async function pulihSemuaNamaAsal() {
  if (modServerAda) {
    try {
      const res = await fetch('/api/reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kod: kodSuntingAktif })
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setMesejSunting(json.ralat || 'Gagal memulihkan nama asal.', true);
        return false;
      }
      dataOverrides = json.data;
      terapkanOverrides(dataOverrides);
      setMesejSunting('Semua nama blok dan bilik telah dipulihkan kepada asal.', false);
      return true;
    } catch {
      setMesejSunting('Sambungan pelayan terputus.', true);
      return false;
    }
  } else {
    dataOverrides = { blok: {}, bilik: {}, lain: {}, dikemaskini: null };
    try {
      localStorage.removeItem(KUNCI_STORAGE_LOKAL);
    } catch {
      // Abaikan
    }
    terapkanOverrides(dataOverrides);
    setMesejSunting('Semua nama blok dan bilik telah dipulihkan kepada asal.', false);
    return true;
  }
}

// Antaramuka Modal Sunting
const btnModSunting = document.getElementById('btnModSunting');
const modalSunting = document.getElementById('modalSunting');
const btnTutupSunting = document.getElementById('btnTutupSunting');
const statusServerSunting = document.getElementById('statusServerSunting');
const bahagianKunciSunting = document.getElementById('bahagianKunciSunting');
const inputKodSunting = document.getElementById('inputKodSunting');
const btnBukaKunciSunting = document.getElementById('btnBukaKunciSunting');
const mesejKodSunting = document.getElementById('mesejKodSunting');
const bahagianAlatSunting = document.getElementById('bahagianAlatSunting');
const kakiModalSunting = document.getElementById('kakiModalSunting');
const tabSuntingBlok = document.getElementById('tabSuntingBlok');
const tabSuntingBilik = document.getElementById('tabSuntingBilik');
const kandunganTabBlok = document.getElementById('kandunganTabBlok');
const kandunganTabBilik = document.getElementById('kandunganTabBilik');
const senaraiSuntingBlok = document.getElementById('senaraiSuntingBlok');
const pilihBlokSunting = document.getElementById('pilihBlokSunting');
const pilihArasSunting = document.getElementById('pilihArasSunting');
const cariBilikSunting = document.getElementById('cariBilikSunting');
const senaraiSuntingBilik = document.getElementById('senaraiSuntingBilik');
const mesejSimpanSunting = document.getElementById('mesejSimpanSunting');
const btnResetSemuaNama = document.getElementById('btnResetSemuaNama');
const btnKunciSunting = document.getElementById('btnKunciSunting');

function kemaskiniLabelServerSunting() {
  if (!statusServerSunting) return;
  statusServerSunting.innerHTML = modServerAda
    ? 'Mod simpanan: <strong style="color:#15803d;">Pelayan Tempatan (data_overrides.json)</strong> — perubahan disegerak ke semua peranti.'
    : 'Mod simpanan: <strong style="color:#b45309;">Storan Pelayar (Luar Talian)</strong> — jalankan <code>python server.py</code> untuk simpan terus ke fail.';
}

function setMesejSunting(teks, ialahRalat = false) {
  mesejSimpanSunting.textContent = teks;
  mesejSimpanSunting.className = `mesej-status ${ialahRalat ? 'ralat' : 'ok'}`;
}

function isiSenaraiBlokSunting() {
  senaraiSuntingBlok.innerHTML = BLOK.map((b, i) => `
    <div class="item-sunting">
      <div class="item-sunting-label">
        <strong>Blok ${i + 1}</strong><br>
        Asal: ${elakHtml(b.namaAsal)}
      </div>
      <input type="text" maxlength="80" value="${elakHtml(b.nama)}" data-blok-idx="${i}">
      <button type="button" class="btn-aksi utama" data-simpan-blok="${i}">Simpan</button>
    </div>
  `).join('');

  senaraiSuntingBlok.querySelectorAll('[data-simpan-blok]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const idx = btn.dataset.simpanBlok;
      const inp = senaraiSuntingBlok.querySelector(`input[data-blok-idx="${idx}"]`);
      if (!inp) return;
      const berjaya = await simpanPerubahanNama('blok', String(idx), inp.value);
      if (berjaya) {
        isiDropdownBlokSunting();
        isiSenaraiBilikSunting();
      }
    });
  });
}

function isiDropdownBlokSunting() {
  const nilaiLama = pilihBlokSunting.value;
  const pilihan = [
    '<option value="semua">Semua Blok &amp; Kawasan</option>',
    ...BLOK.map((b, i) => `<option value="blok:${i}">${elakHtml(b.nama)}</option>`),
    '<option value="lain">Kantin, Koperasi &amp; Pondok Jaga</option>'
  ];
  pilihBlokSunting.innerHTML = pilihan.join('');
  if (nilaiLama) pilihBlokSunting.value = nilaiLama;
  isiDropdownArasSunting();
}

function isiDropdownArasSunting() {
  const pil = pilihBlokSunting.value;
  let maksAras = 4;
  if (pil.startsWith('blok:')) {
    const b = BLOK[Number(pil.split(':')[1])];
    maksAras = b ? b.aras.length : 1;
  } else if (pil === 'lain') {
    maksAras = 1;
  }
  const nilaiLama = pilihArasSunting.value;
  let html = '<option value="0">Semua Aras</option>';
  for (let a = 1; a <= maksAras; a++) {
    html += `<option value="${a}">Aras ${a}</option>`;
  }
  pilihArasSunting.innerHTML = html;
  if (nilaiLama && Number(nilaiLama) <= maksAras) pilihArasSunting.value = nilaiLama;
}

function isiSenaraiBilikSunting() {
  const pilBlok = pilihBlokSunting.value;
  const pilAras = Number(pilihArasSunting.value || 0);
  const q = (cariBilikSunting.value || '').trim().toLowerCase();

  const ditapis = semuaBilik.filter((r) => {
    if (pilBlok === 'lain' && r.jenisSunting !== 'lain') return false;
    if (pilBlok.startsWith('blok:')) {
      if (r.jenisSunting !== 'bilik' || r.idxBlok !== Number(pilBlok.split(':')[1])) return false;
    }
    if (pilAras > 0 && r.aras !== pilAras) return false;
    if (q && !r.nama.toLowerCase().includes(q) && !r.namaAsal.toLowerCase().includes(q) && !r.blok.toLowerCase().includes(q)) {
      return false;
    }
    return true;
  });

  if (ditapis.length === 0) {
    senaraiSuntingBilik.innerHTML = '<div style="padding:12px;text-align:center;color:#526159;">Tiada bilik atau ruang sepadan.</div>';
    return;
  }

  senaraiSuntingBilik.innerHTML = ditapis.map((r, idx) => `
    <div class="item-sunting">
      <div class="item-sunting-label">
        <strong>${elakHtml(r.blok)}</strong><br>
        Aras ${r.aras} (${elakHtml(r.namaAsal)})
      </div>
      <input type="text" maxlength="80" value="${elakHtml(r.nama)}" data-bilik-i="${idx}">
      <button type="button" class="btn-aksi utama" data-simpan-bilik="${idx}">Simpan</button>
    </div>
  `).join('');

  senaraiSuntingBilik.querySelectorAll('[data-simpan-bilik]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const idx = Number(btn.dataset.simpanBilik);
      const r = ditapis[idx];
      const inp = senaraiSuntingBilik.querySelector(`input[data-bilik-i="${idx}"]`);
      if (!r || !inp) return;
      await simpanPerubahanNama(r.jenisSunting, r.kunci, inp.value);
    });
  });
}

function kemaskiniPaparanModalSunting() {
  const aktif = Boolean(kodSuntingAktif);
  btnModSunting.classList.toggle('sunting-aktif', aktif);
  bahagianKunciSunting.style.display = aktif ? 'none' : 'block';
  bahagianAlatSunting.style.display = aktif ? 'block' : 'none';
  kakiModalSunting.style.display = aktif ? 'flex' : 'none';
  if (aktif) {
    isiSenaraiBlokSunting();
    isiDropdownBlokSunting();
    isiSenaraiBilikSunting();
  }
}

async function semakKodDanBuka() {
  const kod = inputKodSunting.value.trim();
  if (!kod) {
    mesejKodSunting.textContent = 'Sila masukkan kod sunting.';
    mesejKodSunting.className = 'mesej-status ralat';
    return;
  }

  if (modServerAda) {
    try {
      const res = await fetch('/api/semak-kod', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kod })
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        mesejKodSunting.textContent = json.ralat || 'Kod sunting tidak sah.';
        mesejKodSunting.className = 'mesej-status ralat';
        return;
      }
    } catch {
      mesejKodSunting.textContent = 'Gagal menghubungi pelayan.';
      mesejKodSunting.className = 'mesej-status ralat';
      return;
    }
  } else if (kod !== 'web0228') {
    mesejKodSunting.textContent = 'Kod sunting tidak sah (lalai: web0228).';
    mesejKodSunting.className = 'mesej-status ralat';
    return;
  }

  kodSuntingAktif = kod;
  mesejKodSunting.textContent = '';
  inputKodSunting.value = '';
  setMesejSunting('Mod sunting aktif. Anda juga boleh tekan mana-mana bilik pada pelan 3D untuk tukar nama terus.', false);
  kemaskiniPaparanModalSunting();
  if (bilikTerpilih && panelInfo.classList.contains('buka')) {
    paparInfoBilik(bilikTerpilih);
  }
}

btnModSunting.addEventListener('click', () => {
  kemaskiniLabelServerSunting();
  kemaskiniPaparanModalSunting();
  modalSunting.classList.add('buka');
  if (!kodSuntingAktif) {
    setTimeout(() => inputKodSunting.focus(), 80);
  }
});

btnTutupSunting.addEventListener('click', () => modalSunting.classList.remove('buka'));
modalSunting.addEventListener('click', (e) => {
  if (e.target === modalSunting) modalSunting.classList.remove('buka');
});

btnBukaKunciSunting.addEventListener('click', semakKodDanBuka);
inputKodSunting.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') semakKodDanBuka();
});

tabSuntingBlok.addEventListener('click', () => {
  tabSuntingBlok.classList.add('aktif');
  tabSuntingBilik.classList.remove('aktif');
  kandunganTabBlok.style.display = 'block';
  kandunganTabBilik.style.display = 'none';
  isiSenaraiBlokSunting();
});

tabSuntingBilik.addEventListener('click', () => {
  tabSuntingBilik.classList.add('aktif');
  tabSuntingBlok.classList.remove('aktif');
  kandunganTabBilik.style.display = 'block';
  kandunganTabBlok.style.display = 'none';
  isiSenaraiBilikSunting();
});

pilihBlokSunting.addEventListener('change', () => {
  isiDropdownArasSunting();
  isiSenaraiBilikSunting();
});
pilihArasSunting.addEventListener('change', isiSenaraiBilikSunting);
cariBilikSunting.addEventListener('input', isiSenaraiBilikSunting);

btnResetSemuaNama.addEventListener('click', async () => {
  if (!confirm('Pulihkan SEMUA nama blok dan bilik kepada nama asal?')) return;
  const ok = await pulihSemuaNamaAsal();
  if (ok) {
    isiSenaraiBlokSunting();
    isiDropdownBlokSunting();
    isiSenaraiBilikSunting();
  }
});

btnKunciSunting.addEventListener('click', () => {
  kodSuntingAktif = null;
  kemaskiniPaparanModalSunting();
  modalSunting.classList.remove('buka');
  if (bilikTerpilih && panelInfo.classList.contains('buka')) {
    paparInfoBilik(bilikTerpilih);
  }
});

/* ============================================================================
 * 10. FUNGSI CETAK PELAN LALUAN KECEMASAN KESELURUHAN (POSTER UNTUK MURID)
 * ========================================================================== */

const btnCetakPelan = document.getElementById('btnCetakPelan');
const modalCetak = document.getElementById('modalCetak');
const btnTutupCetak = document.getElementById('btnTutupCetak');
const pilihModCetak = document.getElementById('pilihModCetak');
const pilihLokasiAnda = document.getElementById('pilihLokasiAnda');
const inputNotaCetak = document.getElementById('inputNotaCetak');
const pratontonCetak = document.getElementById('pratontonCetak');
const btnLaksanaCetak = document.getElementById('btnLaksanaCetak');
const kawasanCetak = document.getElementById('kawasanCetak');

function isiPilihanLokasiAnda() {
  const lama = pilihLokasiAnda.value;
  const opt = ['<option value="">Tiada (Pelan Keseluruhan Umum)</option>'];
  opt.push('<optgroup label="Mengikut Blok">');
  BLOK.forEach((b, i) => {
    opt.push(`<option value="blok:${i}">${elakHtml(b.nama)}</option>`);
  });
  opt.push('</optgroup><optgroup label="Mengikut Kelas / Bilik">');
  semuaBilik.forEach((r, idx) => {
    opt.push(`<option value="bilik:${idx}">${elakHtml(r.nama)} — ${elakHtml(r.blok)} (Aras ${r.aras})</option>`);
  });
  opt.push('</optgroup>');
  pilihLokasiAnda.innerHTML = opt.join('');
  if (lama) pilihLokasiAnda.value = lama;
}

function ringkasanKelasBlok(blok) {
  const kelas = [];
  for (const senarai of blok.aras) {
    for (const [nama] of senarai) {
      const kat = kenalKategori(nama);
      if (ialahKelas(nama, kat) && !kelas.includes(nama)) {
        kelas.push(nama);
      }
    }
  }
  if (kelas.length > 0) {
    return kelas.length > 7
      ? `Kelas: ${kelas.slice(0, 6).join(', ')} +${kelas.length - 6}`
      : `Kelas: ${kelas.join(', ')}`;
  }
  const khas = [];
  for (const senarai of blok.aras) {
    for (const [nama] of senarai) {
      const kat = kenalKategori(nama);
      if (kat !== 'Tangga' && kat !== 'Tandas' && kat !== 'Stor' && !khas.includes(nama)) {
        khas.push(nama);
      }
    }
  }
  return khas.slice(0, 3).join(' • ');
}

function binaLaluanSvg(blokFokusAsal) {
  const wakilMengikutBlok = new Map();
  for (const l of LALUAN) {
    const top = Math.max(...l.aras);
    const sediaAda = wakilMengikutBlok.get(l.blok);
    if (!sediaAda || top > sediaAda.top) {
      wakilMengikutBlok.set(l.blok, { top, pts: l.pts, blok: l.blok });
    }
  }

  let svg = '';
  for (const { blok, pts } of wakilMengikutBlok.values()) {
    // Buang titik bertindih berturutan (tangga menegak yang sama koordinat X, Y)
    const titik2D = [];
    for (const [x, y] of pts) {
      const akhir = titik2D[titik2D.length - 1];
      if (!akhir || Math.hypot(x - akhir[0], y - akhir[1]) > 2) {
        titik2D.push([x, y]);
      }
    }
    if (titik2D.length < 2) continue;

    const d = titik2D.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x} ${y}`).join(' ');
    const fokus = blokFokusAsal && blokFokusAsal === blok;
    const lebarGaris = fokus ? 6.2 : 4.2;
    const opacity = blokFokusAsal && !fokus ? 0.52 : 0.96;

    svg += `<path d="${d}" fill="none" stroke="#ffffff" stroke-width="${lebarGaris + 3.6}" stroke-linecap="round" stroke-linejoin="round" opacity="${opacity}"/>`;
    svg += `<path d="${d}" fill="none" stroke="#dc2626" stroke-width="${lebarGaris}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${fokus ? 'none' : '11 5'}" opacity="${opacity}" marker-end="url(#panahMerah)"/>`;

    // Anak panah arah di pertengahan segmen panjang supaya sangat jelas dibaca murid
    for (let i = 0; i < titik2D.length - 1; i++) {
      const [x1, y1] = titik2D[i];
      const [x2, y2] = titik2D[i + 1];
      const pjg = Math.hypot(x2 - x1, y2 - y1);
      if (pjg >= 75) {
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        const sudut = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
        svg += `<polygon points="-7,-5 8,0 -7,5" fill="#dc2626" stroke="#ffffff" stroke-width="1.2" opacity="${opacity}" transform="translate(${mx.toFixed(1)},${my.toFixed(1)}) rotate(${sudut.toFixed(1)})"/>`;
      }
    }
  }
  return svg;
}

function binaSvgPelanKecemasan(lokasiPilihan) {
  let blokFokusAsal = null;
  let penandaAnda = null;

  if (lokasiPilihan && lokasiPilihan.startsWith('blok:')) {
    const b = BLOK[Number(lokasiPilihan.split(':')[1])];
    if (b) {
      blokFokusAsal = b.namaAsal;
      let minP = Infinity;
      let maxP = -Infinity;
      for (const s of b.aras) for (const [, a, c] of s) { if (a < minP) minP = a; if (c > maxP) maxP = c; }
      const mid = (minP + maxP) / 2;
      penandaAnda = {
        x: b.paksi === 'y' ? b.y : mid,
        y: b.paksi === 'y' ? mid : b.y,
        label: b.nama
      };
    }
  } else if (lokasiPilihan && lokasiPilihan.startsWith('bilik:')) {
    const r = semuaBilik[Number(lokasiPilihan.split(':')[1])];
    if (r) {
      blokFokusAsal = r.blokAsal;
      penandaAnda = {
        x: r.pxPusat.x,
        y: r.pxPusat.y,
        label: `${r.nama} (Aras ${r.aras})`
      };
    }
  }

  let svg = `<svg viewBox="-20 82 1085 836" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pelan Laluan Kecemasan Keseluruhan SMK (P) Jalan Ipoh">`;
  svg += `
    <defs>
      <marker id="panahMerah" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="6.5" markerHeight="6.5" orient="auto">
        <path d="M 1 1 L 11 6 L 1 11 z" fill="#dc2626"/>
      </marker>
    </defs>
  `;

  // Latar tapak sekolah & pagar sempadan
  svg += `<rect x="-12" y="92" width="1050" height="810" rx="10" fill="#eef2ef" stroke="#2d5a46" stroke-width="5"/>`;

  // Bukaan Pintu Pagar Utama (kanan)
  svg += `<rect x="1032" y="325" width="12" height="100" fill="#eef2ef"/>`;
  svg += `<rect x="1028" y="320" width="14" height="10" fill="#0f5438"/><rect x="1028" y="420" width="14" height="10" fill="#0f5438"/>`;
  svg += `<text x="1025" y="375" text-anchor="end" font-size="13" font-weight="800" fill="#0f5438" transform="rotate(-90 1025 375)">PINTU PAGAR UTAMA</text>`;

  // Kompas Utara
  svg += `
    <g transform="translate(26, 126)">
      <circle cx="0" cy="0" r="18" fill="#ffffff" stroke="#0f5438" stroke-width="2"/>
      <polygon points="0,-13 5,2 0,-1 -5,2" fill="#b91c1c"/>
      <text x="0" y="13" text-anchor="middle" font-size="11" font-weight="900" fill="#0f5438">U</text>
    </g>
  `;

  // Kawasan & Bangunan Lain (Gelanggang, Tapak, Padang, Laluan, Kantin, Koperasi, Pondok Jaga)
  for (const [nama, x0, y0, x1, y1, , warnaD, warnaB, jenis] of LAIN) {
    const w = x1 - x0;
    const h = y1 - y0;
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2;

    if (jenis === 'Gelanggang') {
      svg += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="4" fill="#cbdbe6" stroke="#5d7a8c" stroke-width="2"/>`;
      svg += `<line x1="${x0 + 10}" y1="${cy}" x2="${x1 - 10}" y2="${cy}" stroke="#ffffff" stroke-width="2"/>`;
      svg += `<circle cx="${cx}" cy="${cy}" r="18" fill="none" stroke="#ffffff" stroke-width="2"/>`;
      svg += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a4c">GELANGGANG</text>`;
      svg += `<text x="${cx}" y="${cy + 12}" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a4c">BOLA KERANJANG</text>`;
      continue;
    }

    if (jenis === 'Tapak') {
      svg += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="4" fill="#dfe5ea" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>`;
      svg += `<text x="${cx}" y="${cy - 8}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#334155">TAPAK PERHIMPUNAN</text>`;
      svg += `<text x="${cx}" y="${cy + 10}" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">&amp; TEMPAT LETAK KERETA</text>`;
      continue;
    }

    if (jenis === 'Padang') {
      svg += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="8" fill="#bfe8b4" stroke="#15803d" stroke-width="2.5"/>`;
      svg += `<rect x="${x0 + 14}" y="${y0 + 12}" width="${w - 28}" height="${h - 24}" rx="4" fill="none" stroke="#ffffff" stroke-width="2" stroke-dasharray="8 5"/>`;
      svg += `<text x="${x0 + 24}" y="${y0 + 32}" font-size="13" font-weight="800" fill="#14532d">PADANG SEKOLAH</text>`;
      continue;
    }

    if (jenis === 'Laluan') {
      svg += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#d8e3dd" stroke="#2f6a52" stroke-width="1.5" stroke-dasharray="4 3"/>`;
      continue;
    }

    // Bangunan 1 tingkat (Koperasi, Kantin, Bilik solat, Bilik Makan Guru, Pondok Jaga)
    svg += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="4" fill="${warnaD}" stroke="${warnaB}" stroke-width="2.5"/>`;
    svg += `<rect x="${x0}" y="${y0}" width="${w}" height="8" fill="${warnaB}"/>`;
    const saizTeks = w < 65 ? 9.5 : 11.5;
    svg += `<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="${saizTeks}" font-weight="800" fill="#18221d">${elakHtml(nama)}</text>`;
  }

  // 9 Blok Utama
  for (const blok of BLOK) {
    const menegak = blok.paksi === 'y';
    let minP = Infinity;
    let maxP = -Infinity;
    for (const s of blok.aras) {
      for (const [, a, b] of s) {
        if (a < minP) minP = a;
        if (b > maxP) maxP = b;
      }
    }

    const warnaTanda = blok.tanda || '#0f5438';
    const ringkasan = ringkasanKelasBlok(blok);
    const jumAras = blok.aras.length;

    if (!menegak) {
      const x = minP;
      const y = blok.y - 34;
      const w = maxP - minP;
      const h = 68;
      // Koridor bawah
      svg += `<rect x="${x}" y="${y + h}" width="${w}" height="10" fill="#e2e8e4" stroke="#94a3b8" stroke-width="1"/>`;
      // Badan blok
      svg += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#fffdf8" stroke="${warnaTanda}" stroke-width="3"/>`;
      svg += `<rect x="${x}" y="${y}" width="${w}" height="24" rx="3" fill="${warnaTanda}"/>`;
      svg += `<text x="${x + 10}" y="${y + 16}" font-size="13.5" font-weight="900" fill="#ffffff">${elakHtml(blok.nama)}</text>`;
      svg += `<text x="${x + w - 10}" y="${y + 16}" text-anchor="end" font-size="11.5" font-weight="700" fill="#fef08a">${jumAras} Aras</text>`;
      svg += `<text x="${x + w / 2}" y="${y + 49}" text-anchor="middle" font-size="${w < 240 ? 10 : 11.5}" font-weight="700" fill="#1f2937">${elakHtml(ringkasan)}</text>`;
    } else {
      const x = blok.y - 34;
      const y = minP;
      const w = 68;
      const h = maxP - minP;
      // Koridor timur
      svg += `<rect x="${x + w}" y="${y}" width="10" height="${h}" fill="#e2e8e4" stroke="#94a3b8" stroke-width="1"/>`;
      // Badan blok
      svg += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#fffdf8" stroke="${warnaTanda}" stroke-width="3"/>`;
      svg += `<rect x="${x}" y="${y}" width="24" height="${h}" rx="3" fill="${warnaTanda}"/>`;
      const cy = y + h / 2;
      svg += `<text x="${x + 16}" y="${cy}" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff" transform="rotate(-90 ${x + 16} ${cy})">${elakHtml(blok.nama)} (${jumAras} Aras)</text>`;
      svg += `<text x="${x + 48}" y="${cy}" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1f2937" transform="rotate(-90 ${x + 48} ${cy})">${elakHtml(ringkasan)}</text>`;
    }
  }

  // Bulatan Tempat Berkumpul
  svg += `<circle cx="${BK.x}" cy="${BK.y}" r="${BK.jejari + 5}" fill="#dcfce7" stroke="#15803d" stroke-width="4"/>`;
  svg += `<circle cx="${BK.x}" cy="${BK.y}" r="${BK.jejari - 10}" fill="#15803d"/>`;
  svg += `<text x="${BK.x}" y="${BK.y - 4}" text-anchor="middle" font-size="12.5" font-weight="900" fill="#ffffff">TEMPAT</text>`;
  svg += `<text x="${BK.x}" y="${BK.y + 12}" text-anchor="middle" font-size="12.5" font-weight="900" fill="#fef08a">BERKUMPUL</text>`;

  // Laluan Kecemasan (Anak Panah Merah)
  svg += binaLaluanSvg(blokFokusAsal);

  // Penanda ANDA DI SINI jika dipilih
  if (penandaAnda) {
    svg += `
      <g transform="translate(${penandaAnda.x}, ${penandaAnda.y})">
        <circle cx="0" cy="0" r="14" fill="#2563eb" stroke="#ffffff" stroke-width="3.5"/>
        <text x="0" y="5" text-anchor="middle" font-size="15" font-weight="900" fill="#fef08a">★</text>
        <rect x="-66" y="-42" width="132" height="22" rx="11" fill="#1d4ed8" stroke="#ffffff" stroke-width="2"/>
        <text x="0" y="-27" text-anchor="middle" font-size="11.5" font-weight="900" fill="#ffffff">★ ANDA DI SINI</text>
      </g>
    `;
  }

  svg += '</svg>';
  return svg;
}

function binaDirektoriHalaman2() {
  let kadHtml = '';
  for (const blok of BLOK) {
    const barisAras = blok.aras.map((senarai, idx) => {
      const bilikHtml = senarai.map(([nama]) => {
        const kat = kenalKategori(nama);
        const w = WARNA_KATEGORI[kat].warna;
        return `<span class="bilik-tag" style="border-left:3.5px solid ${w};">${elakHtml(nama)}</span>`;
      }).join('');
      return `<div class="direktori-aras"><span class="direktori-aras-label">Aras ${idx + 1}:</span>${bilikHtml}</div>`;
    }).join('');

    kadHtml += `
      <div class="direktori-blok">
        <div class="direktori-blok-tajuk" style="background:${blok.tanda || '#0f5438'};">
          <span>${elakHtml(blok.nama)}</span>
          <span>${blok.aras.length} Aras</span>
        </div>
        ${barisAras}
      </div>
    `;
  }

  // Tambah kad Kantin & Kawasan 1 Tingkat
  const itemSatuTingkat = semuaBilik.filter((r) => r.jenisSunting === 'lain');
  if (itemSatuTingkat.length > 0) {
    const tags = itemSatuTingkat.map((r) =>
      `<span class="bilik-tag" style="border-left:3.5px solid ${r.warna};">${elakHtml(r.nama)}</span>`
    ).join('');
    kadHtml += `
      <div class="direktori-blok">
        <div class="direktori-blok-tajuk" style="background:#c2410c;">
          <span>Kantin &amp; Kawasan 1 Tingkat</span>
          <span>Aras 1</span>
        </div>
        <div class="direktori-aras"><span class="direktori-aras-label">Ruang:</span>${tags}</div>
      </div>
    `;
  }

  return kadHtml;
}

function janaHtmlCetakan() {
  const mod = pilihModCetak.value || 'lengkap';
  const lokasi = pilihLokasiAnda.value || '';
  const nota = inputNotaCetak.value.trim();
  const tarikh = new Date().toLocaleDateString('ms-MY', { day: '2-digit', month: 'long', year: 'numeric' });
  const svgPeta = binaSvgPelanKecemasan(lokasi);

  let labelLokasi = 'Pelan Keseluruhan Kawasan Sekolah';
  if (lokasi.startsWith('blok:')) {
    const b = BLOK[Number(lokasi.split(':')[1])];
    if (b) labelLokasi = `Lokasi Semasa: ${b.nama}`;
  } else if (lokasi.startsWith('bilik:')) {
    const r = semuaBilik[Number(lokasi.split(':')[1])];
    if (r) labelLokasi = `Lokasi Semasa: ${r.nama} (${r.blok}, Aras ${r.aras})`;
  }

  const halaman1 = `
    <section class="halaman-cetak">
      <div class="cetak-kepala">
        <div class="cetak-identiti">
          <div class="cetak-lencana"><img src="https://i.imgur.com/buo7DzG.png" alt="Logo SMK (P) Jalan Ipoh" referrerpolicy="no-referrer"></div>
          <div>
            <h1 class="cetak-tajuk">PELAN LALUAN KECEMASAN KESELURUHAN</h1>
            <p class="cetak-sub">${elakHtml(KONFIG.namaSekolah)} &bull; ${elakHtml(labelLokasi)}</p>
          </div>
        </div>
        <div class="cetak-meta">
          <strong>UNIT KESELAMATAN SEKOLAH</strong><br>
          Tarikh Cetakan: ${elakHtml(tarikh)}
        </div>
      </div>

      <div class="cetak-grid-utama">
        <div class="cetak-peta-kotak">
          ${svgPeta}
        </div>
        <aside class="cetak-sisi">
          <div class="cetak-kad amaran">
            <h3>Arahan Keselamatan Murid</h3>
            <ol class="cetak-arahan">
              <li><strong>Bertenang &amp; jangan panik</strong> apabila loceng kecemasan dibunyikan.</li>
              <li><strong>Tinggalkan beg</strong> dan bergerak segera mengikut arahan guru.</li>
              <li><strong>Ikut anak panah merah</strong> melalui koridor dan tangga terdekat (jangan berlari atau bertolak).</li>
              <li>Terus menuju ke <strong>Tempat Berkumpul (Padang Sekolah)</strong>.</li>
              <li>Beratur mengikut <strong>kelas masing-masing</strong> bagi semakan kehadiran.</li>
            </ol>
          </div>

          <div class="cetak-kad">
            <h3>Petunjuk Pelan</h3>
            <div class="cetak-petunjuk-list">
              <div class="cetak-petunjuk-item">
                <svg width="28" height="12"><line x1="2" y1="6" x2="22" y2="6" stroke="#dc2626" stroke-width="3.5" stroke-dasharray="6 3"/><polygon points="20,2 27,6 20,10" fill="#dc2626"/></svg>
                <span><strong>Laluan Kecemasan</strong> ke Padang</span>
              </div>
              <div class="cetak-petunjuk-item">
                <span style="display:inline-block;width:16px;height:16px;border-radius:50%;background:#15803d;border:2px solid #86efac;flex-shrink:0;"></span>
                <span><strong>Tempat Berkumpul</strong> (Padang Sekolah)</span>
              </div>
              <div class="cetak-petunjuk-item">
                <span style="display:inline-block;width:16px;height:12px;border-radius:2px;background:#fffdf8;border:2px solid #0f5438;flex-shrink:0;"></span>
                <span>Blok Bangunan &amp; Koridor</span>
              </div>
              ${lokasi ? `<div class="cetak-petunjuk-item">
                <span style="display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;border-radius:50%;background:#2563eb;color:#fef08a;font-size:10px;font-weight:900;flex-shrink:0;">★</span>
                <span><strong>Anda Di Sini</strong></span>
              </div>` : ''}
            </div>
          </div>

          <div class="cetak-kad">
            <h3>Talian Kecemasan</h3>
            <div style="font-size:10.5px;line-height:1.45;color:#1f2937;">
              <div><strong>999</strong> — Bomba / Polis / Ambulans</div>
              <div><strong>Pejabat Sekolah</strong> — Blok Kenanga (Aras 2)</div>
              <div><strong>Bilik Kesihatan</strong> — Blok Bakawali (Aras 1)</div>
            </div>
          </div>
        </aside>
      </div>

      <div class="cetak-kaki">
        <span>${nota ? `<strong>Lokasi Paparan:</strong> ${elakHtml(nota)}` : 'Untuk paparan rasmi murid &amp; warga sekolah SMK (P) Jalan Ipoh.'}</span>
        <span>${mod === 'lengkap' ? 'Halaman 1 / 2 — Peta Keseluruhan' : 'Poster Rasmi Pelan Kecemasan'}</span>
      </div>
    </section>
  `;

  if (mod !== 'lengkap') {
    return halaman1;
  }

  const halaman2 = `
    <section class="halaman-cetak">
      <div class="cetak-kepala">
        <div class="cetak-identiti">
          <div class="cetak-lencana">SMKP<br>JI</div>
          <div>
            <h1 class="cetak-tajuk" style="color:#0f5438;">DIREKTORI LENGKAP BLOK, ARAS &amp; BILIK</h1>
            <p class="cetak-sub">${elakHtml(KONFIG.namaSekolah)} &bull; Rujukan Pengosongan Mengikut Blok &amp; Tingkat</p>
          </div>
        </div>
        <div class="cetak-meta">
          <strong>JUMLAH BLOK UTAMA: ${BLOK.length}</strong><br>
          Tarikh Cetakan: ${elakHtml(tarikh)}
        </div>
      </div>

      <div class="direktori-grid">
        ${binaDirektoriHalaman2()}
      </div>

      <div class="cetak-kaki">
        <span>Pastikan semua murid dari setiap aras turun melalui tangga terdekat dan berkumpul di <strong>Padang Sekolah</strong>.</span>
        <span>Halaman 2 / 2 — Direktori Bilik &amp; Kelas</span>
      </div>
    </section>
  `;

  return halaman1 + halaman2;
}

function kemaskiniPratontonCetak() {
  pratontonCetak.innerHTML = janaHtmlCetakan();
}

btnCetakPelan.addEventListener('click', () => {
  isiPilihanLokasiAnda();
  kemaskiniPratontonCetak();
  modalCetak.classList.add('buka');
});

btnTutupCetak.addEventListener('click', () => modalCetak.classList.remove('buka'));
modalCetak.addEventListener('click', (e) => {
  if (e.target === modalCetak) modalCetak.classList.remove('buka');
});

pilihModCetak.addEventListener('change', kemaskiniPratontonCetak);
pilihLokasiAnda.addEventListener('change', kemaskiniPratontonCetak);
inputNotaCetak.addEventListener('input', kemaskiniPratontonCetak);

btnLaksanaCetak.addEventListener('click', () => {
  kawasanCetak.innerHTML = janaHtmlCetakan();
  window.print();
});

/* ============================================================================
 * 11. SAIZ SEMULA, HENTI RENDER BILA TERSOROK, SYNC & GELUNG ANIMASI
 * ========================================================================== */

function ubahSaiz() {
  const w = pembungkus.clientWidth;
  const h = pembungkus.clientHeight;
  if (w === 0 || h === 0) return;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h, false);
}
window.addEventListener('resize', ubahSaiz);

const pandanganAwal = kiraPandanganPenuh();
gerakKameraKe(pandanganAwal.pos, pandanganAwal.target, true);

// Muatkan nama yang telah disunting daripada server.py / localStorage
muatOverrides(false);

// Segerak automatik setiap 15 saat apabila menggunakan server.py
setInterval(() => {
  if (!document.hidden && modServerAda) {
    muatOverrides(true);
  }
}, 15000);

const statusMuat = document.getElementById('statusMuat');
statusMuat.classList.add('sorok');
setTimeout(() => statusMuat.remove(), 350);

let idRaf = null;
const masaMula = performance.now();

function render(kini) {
  idRaf = requestAnimationFrame(render);
  const saat = (kini - masaMula) * 0.001;

  if (animasiKamera) {
    const f = Math.min(1, (kini - animasiKamera.mula) / animasiKamera.tempoh);
    const e = 1 - Math.pow(1 - f, 3);
    camera.position.lerpVectors(animasiKamera.mulaPos, animasiKamera.akhirPos, e);
    controls.target.lerpVectors(animasiKamera.mulaTgt, animasiKamera.akhirTgt, e);
    if (f >= 1) animasiKamera = null;
  }

  if (matCahayaPutih.length > 0) {
    const denyut = 0.65 + 0.35 * Math.sin(saat * 5.2);
    for (const item of matCahayaPutih) {
      item.mat.opacity = item.asas * (item.jenis === 'pilih' ? 0.8 + 0.25 * denyut : denyut);
    }
  }

  if (modKecemasan) {
    const laju = 0.14;
    for (const item of senaraiLaluanObj) {
      if (!item.group.visible) continue;
      for (const k of item.kons) {
        const t = (k.offset + saat * laju) % 1;
        const { pos, arah } = kedudukanDiLaluan(item, t);
        k.mesh.position.copy(pos);
        k.mesh.lookAt(arah);
      }
    }
  }

  controls.update();
  renderer.render(scene, camera);
}

function mulaGelung() {
  if (idRaf === null) idRaf = requestAnimationFrame(render);
}
function hentiGelung() {
  if (idRaf !== null) {
    cancelAnimationFrame(idRaf);
    idRaf = null;
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) hentiGelung();
  else mulaGelung();
});

mulaGelung();
