export interface IdentitasInput {
  kurikulum: string;
  mataPelajaran: string;
  jenjang: string;
  fase: string;
  kelas: string;
  semester: string;
  tahunPelajaran: string;
}

export interface IdentitasSekolahInput {
  namaSekolah: string;
  guru: string;
  kepalaSekolah: string;
}

export interface IdentitasModulInput {
  penyusun: string;
  instansi: string;
  alokasiWaktu: string;
  jumlahPertemuan: string;
  materi: string;
}

export interface KomponenInput {
  model: string;
  pendekatan: string;
  strategi: string;
  metode: string;
  teknik: string;
  media: string;
  sumberBelajar: string;
}

export interface GeneratedOutput {
  cp: string;
  tp: string;
  atp: string;
  prota: string;
  promes: string;
  modul_ajar: string;
  lkpd: string;
  asesmen: string;
  rubrik: string;
  soal: string;
  media: string;
}

export const PROFIL_OPTIONS = [
  "Keimanan dan Ketakwaan",
  "Kewargaan",
  "Penalaran Kritis",
  "Kreativitas",
  "Kolaborasi",
  "Kemandirian",
  "Komunikasi",
  "Kesehatan"
];

export const ASESMEN_OPTIONS = [
  "Diagnostik",
  "Formatif",
  "Sumatif",
  "Observasi",
  "Unjuk Kerja",
  "Portofolio",
  "Proyek",
  "Tes Tertulis"
];

export const MATA_PELAJARAN_OPTIONS = [
  "Pendidikan Pancasila",
  "Bahasa Indonesia",
  "Matematika",
  "Ilmu Pengetahuan Alam dan Sosial (IPAS)",
  "Pendidikan Jasmani Olahraga dan Kesehatan (PJOK)",
  "Seni Budaya & Prakarya",
  "Bahasa Inggris",
  "Pendidikan Agama dan Budi Pekerti"
];

export const MODEL_PEMBELAJARAN_OPTIONS = [
  "Problem Based Learning (PBL)",
  "Project Based Learning (PjBL)",
  "Discovery Learning",
  "Inquiry Learning",
  "Cooperative Learning",
  "Direct Instruction",
  "Contextual Teaching and Learning (CTL)"
];

export const PENDEKATAN_OPTIONS = [
  "Scientific Approach (Saintifik)",
  "TPACK (Technological Pedagogical Content Knowledge)",
  "Student-Centered Approach",
  "Contextual Teaching and Learning (CTL)",
  "Constructivism (Konstruktivisme)",
  "STEAM (Science, Technology, Engineering, Art, Mathematics)",
  "Differentiated Learning (Pembelajaran Berdiferensiasi)"
];

export const STRATEGI_OPTIONS = [
  "Cooperative Learning (Kerja Kelompok)",
  "Collaborative Learning (Kerja Sama)",
  "Problem-Solving",
  "Differentiated Content (Diferensiasi Konten)",
  "Differentiated Process (Diferensiasi Proses)",
  "Differentiated Product (Diferensiasi Produk)",
  "Project-Based Strategy",
  "Direct Instruction (Instruksi Langsung)",
  "Active Learning (Belajar Aktif)"
];

export const METODE_OPTIONS = [
  "Diskusi, Tanya Jawab, Penugasan",
  "Ceramah Interaktif, Simulasi, Demonstrasi",
  "Eksperimen, Observasi, Diskusi Kelompok",
  "Role Playing (Bermain Peran), Sosiodrama",
  "Mind Mapping, Penugasan Mandiri",
  "Games (Permainan Edukatif), Kompetisi Sehat",
  "Flipped Classroom, Diskusi Kelas"
];

export const MATERI_MAP_OPTIONS: Record<string, string[]> = {
  "Pendidikan Pancasila": [
    "Aku Cinta Pancasila (Simbol dan Nilai Pancasila)",
    "Aku Anak yang Patuh Aturan (Aturan di Rumah dan Sekolah)",
    "Kita Berbeda tetapi Sama (Keragaman Karakteristik Individu)",
    "Aku Cinta Lingkungan Rumah dan Sekolah",
    "Negara Kesatuan Republik Indonesia (NKRI)"
  ],
  "Bahasa Indonesia": [
    "Bunyi Apa? (Membaca Suku Kata, Abjad)",
    "Ayo Bermain! (Kosakata Olahraga, Tempat Bermain Aman)",
    "Awas Kuman! (Kebersihan Diri, Mencuci Tangan)",
    "Aku Bisa! (Menari, Mengikuti Petunjuk, Mandiri)",
    "Teman Baru (Perkenalan, Kalimat Sederhana)"
  ],
  "Matematika": [
    "Bilangan Cacah sampai dengan 20 (Menghitung, Membandingkan)",
    "Penjumlahan dan Pengurangan (Konsep Gabung dan Ambil Sisa)",
    "Bentuk-Bentuk Bangun (Segitiga, Segiempat, Lingkaran, Bangun Ruang)",
    "Pengukuran Panjang, Berat, dan Waktu",
    "Pola Gambar dan Pola Bilangan"
  ],
  "Ilmu Pengetahuan Alam dan Sosial (IPAS)": [
    "Mengenal Diri Sendiri (Anggota Tubuh dan Panca Indra)",
    "Keluargaku dan Rumahku (Peran Keluarga, Bagian Rumah)",
    "Lingkungan Sekitarku (Makhluk Hidup dan Benda Mati)",
    "Cuaca dan Musim di Indonesia",
    "Kebutuhan Hidup Sehari-hari dan Sumber Daya"
  ],
  "Pendidikan Jasmani Olahraga dan Kesehatan (PJOK)": [
    "Keterampilan Gerak Dasar Lokomotor (Berjalan, Berlari, Melompat)",
    "Keterampilan Gerak Non-Lokomotor (Menekuk, Memutar, Meregang)",
    "Gerak Dasar Manipulatif (Melempar, Menangkap, Menendang Bola)",
    "Aktivitas Senam Lantai dan Keseimbangan Tubuh",
    "Pola Hidup Sehat (Makanan Bergizi, Kebersihan Tubuh, Istirahat)"
  ],
  "Seni Budaya & Prakarya": [
    "Seni Rupa: Menggambar, Mewarnai, dan Elemen Garis & Warna",
    "Seni Musik: Bernyanyi Lagu Anak, Mengenal Irama dan Birama",
    "Seni Tari: Gerak Anggota Tubuh, Meniru Gerakan Alam",
    "Seni Teater: Bermain Peran dan Ekspresi Wajah",
    "Prakarya: Membuat Kerajinan Tangan dari Bahan Alam"
  ],
  "Bahasa Inggris": [
    "How Are You? (Greetings & Introduction)",
    "My Family (Family Members Vocabulary)",
    "Numbers and Colors (Counting 1-10, Primary Colors)",
    "My Classroom (Objects in the Classroom)",
    "Animals Around Us (Common Animals and Sounds)"
  ],
  "Pendidikan Agama dan Budi Pekerti": [
    "Aku Cinta Kitab Suci dan Mengenal Pencipta",
    "Kisah Keteladanan Tokoh dan Utusan Tuhan",
    "Perilaku Terpuji (Sopan Santun, Berterima Kasih, Membantu)",
    "Tata Cara Berdoa dan Beribadah Sesuai Agama",
    "Kasih Sayang terhadap Sesama Manusia dan Makhluk Hidup"
  ]
};


