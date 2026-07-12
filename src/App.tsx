import React, { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  Sparkles,
  RefreshCw,
  Trash2,
  FileText,
  Check,
  AlertCircle,
  Printer,
  Download,
  BookOpen,
  Layers,
  Settings,
  FileSpreadsheet,
  Palette,
  Loader2,
  ChevronRight,
  Info,
  Sliders,
  Building,
  Bookmark,
  CheckSquare
} from "lucide-react";
import {
  IdentitasInput,
  IdentitasSekolahInput,
  IdentitasModulInput,
  KomponenInput,
  GeneratedOutput,
  PROFIL_OPTIONS,
  ASESMEN_OPTIONS,
  MATA_PELAJARAN_OPTIONS,
  MODEL_PEMBELAJARAN_OPTIONS,
  PENDEKATAN_OPTIONS,
  STRATEGI_OPTIONS,
  METODE_OPTIONS,
  MATERI_MAP_OPTIONS
} from "./types";

// High-fidelity pre-loaded sample data so the app starts with gorgeous interactive content
const SAMPLE_OUTPUT: GeneratedOutput = {
  cp: `# CAPAIAN PEMBELAJARAN (CP)
## Kurikulum Merdeka - Bahasa Indonesia - Kelas 1

| Kode CP | Elemen | Deskripsi Elemen | Kompetensi Utama | Lingkup Materi |
| :--- | :--- | :--- | :--- | :--- |
| **CP-BIN.01** | Menyimak | Peserta didik mampu bersikap menjadi penyimak yang baik, memahami instruksi lisan sederhana, dan menyebutkan karakter tokoh pada cerita bergambar. | Memahami, Mengidentifikasi, Menyebutkan | Instruksi lisan, cerita gambar, tokoh & alur sederhana |
| **CP-BIN.02** | Membaca & Memirsa | Peserta didik mampu merangkai suku kata (kombinasi vokal-konsonan) menjadi kata dengan bantuan gambar pengenal visual. | Membaca, Mengenali, Merangkai | Huruf abjad, suku kata ba-bi-bu-be-bo, kata benda konkrit |
| **CP-BIN.03** | Berbicara & Presentasi | Peserta didik mampu melafalkan kalimat pendek dengan intonasi tepat dan memperkenalkan diri secara lisan dan sopan. | Melafalkan, Berbicara, Menyampaikan | Sapaan, perkenalan diri, ungkapan terima kasih/maaf |
| **CP-BIN.04** | Menulis | Peserta didik mampu menulis huruf lepas, menebalkan garis pola, dan menyalin kata pendek dengan ejaan yang benar. | Menulis, Menyalin, Menebalkan | Pola garis, huruf besar/kecil, nama sendiri |`,

  tp: `# TUJUAN PEMBELAJARAN (TP)
## Penurunan TP dari Capaian Pembelajaran (CP)

| Bab / Unit | Kode TP | Tujuan Pembelajaran Spesifik beserta Konten Materi |
| :--- | :--- | :--- |
| **Bab 1: Bunyi Apa?** | **TP-1.1** | Mengenal bunyi huruf abjad (A-Z) dan melafalkan bunyi konsonan b-d-g melalui media visual hewan sekitar. |
| **Bab 1: Bunyi Apa?** | **TP-1.2** | Membaca suku kata berawalan "b" (ba, bi, bu, be, bo) dengan bantuan ilustrasi gambar interaktif. |
| **Bab 2: Aku Istimewa** | **TP-2.1** | Memperkenalkan diri dengan sopan di depan kelas menyebutkan nama panggilan, kegemaran, dan alamat rumah. |
| **Bab 2: Aku Istimewa** | **TP-2.2** | Menulis nama diri sendiri secara mandiri menggunakan huruf cetak tegak bersambung atau huruf lepas teratur. |`,

  atp: `# ALUR TUJUAN PEMBELAJARAN (ATP)
## Aliran Urutan Pembelajaran Logis Kelas 1

| Urutan TP | Bab / Unit | Materi Esensial | Alokasi JP | Keterangan Alur |
| :--- | :--- | :--- | :--- | :--- |
| **1 (Pertama)** | Bab 1: Bunyi Apa? | Huruf abjad & Fonem dasar | 4 JP | Pondasi awal pengenalan bunyi huruf sebelum merangkai suku kata. |
| **2 (Kedua)** | Bab 1: Bunyi Apa? | Suku kata ba-bi-bu-be-bo | 4 JP | Prasyarat krusial sebelum masuk membaca kata utuh sederhana. |
| **3 (Ketiga)** | Bab 2: Aku Istimewa | Struktur sapaan & perkenalan diri | 6 JP | Mengembangkan aspek berbicara, keberanian diri, dan tata krama sapaan. |
| **4 (Keempat)** | Bab 2: Aku Istimewa | Motorik halus & penulisan huruf | 6 JP | Sinkronisasi motorik koordinasi mata-tangan menulis nama mandiri. |`,

  prota: `# PROGRAM TAHUNAN (PROTA)
## Tahun Pelajaran 2026/2027

| Semester | Bab / Unit | Topik Utama | Alokasi JP | Perkiraan Bulan Pelaksanaan |
| :--- | :--- | :--- | :--- | :--- |
| **Semester 1 (Ganjil)** | Bab 1: Bunyi Apa? | Mengenal Fonem & Suku Kata | 8 JP | Juli - Agustus 2026 |
| **Semester 1 (Ganjil)** | Bab 2: Aku Istimewa | Perkenalan Diri & Menulis Sederhana | 12 JP | September 2026 |
| **Semester 1 (Ganjil)** | Bab 3: Awas Kuman | Hidup Sehat & Bersih (Huruf k-m-p) | 10 JP | Oktober - November 2026 |
| **Semester 2 (Genap)** | Bab 4: Aku Bisa! | Aktivitas Fisik & Kata Kerja (Huruf l-r) | 12 JP | Januari - Februari 2027 |
| **Semester 2 (Genap)** | Bab 5: Teman Baru | Keragaman Sosial & Kata Sifat dasar | 10 JP | Maret - April 2027 |`,

  promes: `# PROGRAM SEMESTER (PROMES)
## Semester 1 - Tahun Pelajaran 2026/2027

| Minggu Ke- | Topik | TP Spesifik | JP | Kegiatan Pembelajaran Utama | Jenis Asesmen |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Minggu 1-2** | Mengenal Fonem Abjad | TP-1.1: Melafalkan bunyi abjad & fonem | 4 JP | Menyanyi lagu abjad, tebak kartu huruf | Diagnostik & Formatif |
| **Minggu 3-4** | Suku Kata B | TP-1.2: Membaca ba-bi-bu-be-bo | 4 JP | Merangkai puzzle suku kata dengan gambar | Formatif (Kinerja) |
| **Minggu 5-6** | Perkenalan Sopan | TP-2.1: Berbicara di depan kelas | 6 JP | Simulasi bermain peran bertamu ke teman | Observasi Sikap |
| **Minggu 7-8** | Penulisan Nama | TP-2.2: Menulis nama sendiri | 6 JP | Menghias kartu nama diri menggunakan krayon | Sumatif (Portofolio) |`,

  modul_ajar: `# MODUL AJAR MENDALAM (TP-1.2)
## Kurikulum Merdeka - Bahasa Indonesia Kelas 1

### A. INFORMASI UMUM (TABEL UTAMA)

| IDENTITAS MODUL AJAR (KOLOM 1) | IDENTITAS MODUL AJAR (KOLOM 2) |
| :--- | :--- |
| 🏫 **Nama Sekolah:**<br>SD Negeri Contoh<br><br>👤 **Penyusun:**<br>Drs. Ahmad Rifai<br><br>📅 **Tahun Pelajaran:**<br>2026/2027<br><br>📖 **Mata Pelajaran:**<br>Bahasa Indonesia | 🎒 **Jenjang / Fase / Kelas:**<br>SD / Fase A / Kelas 1<br><br>🍂 **Semester:**<br>1 (Ganjil)<br><br>🎯 **Materi Pokok:**<br>Mengenal Suku Kata ba-bi-bu-be-bo<br><br>⏱️ **Alokasi Waktu:**<br>2 JP x 35 Menit (1 Kali Pertemuan) |

---

### B. KOMPETENSI AWAL & PROFIL PELAJAR PANCASILA (P3)
* **Kompetensi Awal:** Peserta didik sudah mengenal huruf vokal (a, i, u, e, o) dan huruf konsonan b secara terpisah.
* **Profil Pelajar Pancasila:**
  * **Penalaran Kritis:** Menganalisis perpaduan huruf menjadi suku kata logis.
  * **Kreativitas:** Menyusun kata benda baru dari kartu suku kata acak.
  * **Kolaborasi:** Berpasangan memecahkan teka-teki visual.

---

### C. PEMAHAMAN BERMAKNA
Menghubungkan visualisasi benda nyata di sekitar dengan simbol fonetik bahasa mempermudah anak mengenali bacaan dan meningkatkan kecerdasan literasi dasar mereka.

---

### D. PERTANYAAN PEMANTIK
* "Anak-anak, binatang apa yang suaranya *'petok-petok'* dan bertelur? Dimulai dari suku kata apa nama binatang tersebut?"
* "Bagaimana cara kita membaca rangkaian huruf **B** dan **U**?"

---

### E. MATERI ESENSIAL
Materi utama berfokus pada penggabungan konsonan **b** dengan vokal **a, i, u, e, o** membentuk suku kata **ba, bi, bu, be, bo**, serta penggunaannya dalam kosakata sederhana sehari-hari (contoh: *buku, bola, baju, biru*).

---

### F. KOMPONEN PEMBELAJARAN

| MODEL PEMBELAJARAN | PENDEKATAN PEMBELAJARAN |
| :--- | :--- |
| Problem Based Learning (PBL) | Scientific Approach, TPACK |

| STRATEGI PEMBELAJARAN | METODE PEMBELAJARAN |
| :--- | :--- |
| Cooperative Learning & Peer Tutoring | Diskusi, Tanya Jawab, Penugasan |

---

### G. LANGKAH PEMBELAJARAN (Sintaks Problem Based Learning)

#### 1. Pendahuluan (10 Menit)
* Guru memberikan salam hangat, mengajak berdoa bersama, dan mengecek kehadiran murid.
* **Apersepsi:** Guru menunjukkan sebuah benda fisik berupa **buku** berwarna **biru**.
* Guru menyampaikan tujuan pembelajaran hari ini dengan bahasa yang komunikasi untuk anak kelas 1.

#### 2. Kegiatan Inti - Sintaks PBL (45 Menit)
* **Tahap 1: Orientasi Siswa pada Masalah**
  * Guru menempelkan gambar sebuah balon misterius di papan tulis tanpa nama di bawahnya. 
  * Guru memantik masalah: *"Bagaimana kita membaca tulisan nama gambar di papan jika huruf-hurufnya masih acak?"*
* **Tahap 2: Mengorganisasikan Siswa untuk Belajar**
  * Siswa dibagi menjadi kelompok kecil beranggotakan 4 orang.
  * Setiap kelompok menerima amplop berisi kartu huruf (b, a, l, o, n) dan kartu suku kata (ba, bi, bu, be, bo).
* **Tahap 3: Membimbing Penyelidikan Mandiri/Kelompok**
  * Guru membimbing siswa melafalkan suara gabungan /b/ dan /a/ menjadi /ba/.
  * Siswa secara interaktif mencoba merangkai kata benda lain di atas lembar kerja.
* **Tahap 4: Mengembangkan dan Menyajikan Hasil Karya**
  * Setiap perwakilan kelompok maju membacakan keras-keras kata yang berhasil mereka rangkai (misal: *baju, bola, bayi*).
* **Tahap 5: Menganalisis dan Mengevaluasi Proses Pemecahan Masalah**
  * Guru mengapresiasi keberanian siswa dan memberi penguatan pelafalan intonasi huruf konsonan letup /b/.

#### 3. Penutup (15 Menit)
* Guru membimbing murid merangkum pembelajaran (suku kata ba-bi-bu-be-bo).
* Melakukan refleksi perasaan belajar murid hari ini dengan menempelkan emoji wajah senang/bingung di dinding refleksi.
* Memberikan pesan moral menjaga kebersihan buku dan diakhiri dengan doa penutup.

---

### H. SUMBER BELAJAR
* Buku Guru Bahasa Indonesia Kelas 1, Kartu Gambar Suku Kata.
* Buku Siswa Bahasa Indonesia Kelas 1.

---

### I. LAMPIRAN
* **Glosarium:**
  * Fonem: Satuan bunyi terkecil dari bahasa.
  * Suku Kata: Struktur gabungan vokal dan konsonan.
* **Daftar Pustaka:**
  * Kemdikbudristek. (2021). *Bahasa Indonesia: Aku Bisa! Kelas 1*. Jakarta.`,

  lkpd: `# LEMBAR KERJA PESERTA DIDIK (LKPD)
## Aktivitas Interaktif: "Ayo Berburu Suku Kata!"

### Petunjuk Belajar:
1. Tuliskan namamu dan nama kelompokmu di kolom sebelah kanan atas.
2. Amatilah gambar-gambar benda yang ada di bawah ini dengan saksama.
3. Hubungkan garis antara gambar benda dengan suku kata awal yang sesuai!

---

### Tugas LKPD Mandiri:
Tariklah garis lurus dari lingkaran kiri ke kanan!

| Gambar Benda | Hubungkan | Pilihan Suku Kata Awal |
| :---: | :---: | :---: |
| 👕 (Baju) | ----------> | **ba** |
| 🎈 (Balon) | ----------> | **ba** |
| 📖 (Buku) | ----------> | **bu** |
| 🍼 (Botol) | ----------> | **bo** |
| 🦆 (Bebek) | ----------> | **be** |

---

### Rubrik Penilaian LKPD:

| Kriteria Penilaian | Berkembang Sangat Baik (A) | Berkembang Sesuai Harapan (B) | Mulai Berkembang (C) |
| :--- | :--- | :--- | :--- |
| **Ketepatan Menghubungkan** | Mampu menghubungkan ke-5 gambar dengan suku kata awal 100% tepat. | Menghubungkan 3-4 suku kata awal secara tepat. | Hanya mampu menghubungkan 1-2 suku kata dengan benar. |
| **Kerapian Garis & Tulisan** | Garis sangat lurus, tulisan rapi dan mudah dibaca tanpa coretan. | Cukup rapi, terdapat sedikit coretan kecil. | Garis tumpang tindih dan sangat sulit dibaca guru. |`,

  asesmen: `# ASESMEN PEMBELAJARAN
## Instrumen Asesmen Komprehensif

### 1. Asesmen Diagnostik (Sebelum Belajar)
* **Metode:** Tanya jawab visual lisan bergambar.
* **Pertanyaan:** *"Siapa yang bisa mengeja huruf pertama dari kata 'Bola'?"*

### 2. Asesmen Formatif (Selama Belajar)
* **Kuis Kinerja Kelompok:** Penilaian ketepatan menempelkan kartu suku kata.
* **Instrumen Lembar Pengamatan Sikap:**

| Nama Siswa | Nilai Gotong Royong | Nilai Bernalar Kritis | Tindak Lanjut Guru |
| :--- | :---: | :---: | :--- |
| Siswa A | Mandiri | Sangat Aktif | Berikan apresiasi & perluasan materi |
| Siswa B | Perlu Bimbingan | Cukup Aktif | Diberikan scaffolding personal |

### 3. Asesmen Sumatif (Akhir Bab)
* **Instrumen Tes Tertulis:** Menuliskan 3 suku kata rumpang yang mewakili gambar visual di kertas lembar evaluasi akhir.`,

  rubrik: `# RUBRIK PENILAIAN KOMPREHENSIF
## Rubrik Sikap, Keterampilan, dan Pengetahuan

### 1. Rubrik Penilaian Sikap (Profil Pelajar Pancasila)

| Dimensi Profil | Indikator Penilaian | Skor 4 (Sangat Baik) | Skor 3 (Baik) | Skor 2 (Cukup) | Skor 1 (Perlu Bimbingan) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Bernalar Kritis** | Mampu menganalisis suku kata dan merangkai kata | Secara mandiri, cepat dan tepat menyusun 5 kata | Membutuhkan 1 kali petunjuk kecil guru | Memerlukan banyak bantuan visual | Belum mampu menyusun kata sama sekali |
| **Mandiri** | Tanggung jawab menyelesaikan LKPD tepat waktu | Menyelesaikan sebelum waktu berakhir dengan bersih | Menyelesaikan tepat waktu dengan rapi | Menyelesaikan agak terlambat dari durasi | Tidak menyelesaikan tugas sama sekali |

### 2. Rubrik Penilaian Kinerja Keterampilan Membaca Lisan

| Kriteria Kinerja | Sangat Lancar (Skor 3) | Cukup Lancar (Skor 2) | Perlu Latihan Lagi (Skor 1) |
| :--- | :--- | :--- | :--- |
| **Artikulasi Bunyi /b/** | Sangat jelas, fonem meletup sempurna, intonasi tepat. | Fonem terdengar jelas namun intonasi agak monoton. | Suara terlalu pelan dan ragu-ragu melafalkan huruf. |`,

  soal: `# SOAL EVALUASI & KISI-KISI
## Evaluasi Materi Bahasa Indonesia Kelas 1

### Kisi-kisi Soal:
* **Materi:** Suku kata awal Ba, Bi, Bu, Be, Bo.
* **Level Kognitif:** L1 (Mengingat), L2 (Memahami), L3 (Mengaplikasikan).

---

### Lembar Naskah Soal Evaluasi:

**1. Gambar di bawah ini adalah baju milik adik. Suku kata awal untuk kata "baju" yang tepat adalah...**
* A. bi
* B. ba
* C. bu
* **Kunci Jawaban:** B
* **Pembahasan:** Kata "baju" dibentuk dari suku kata "ba" dan "ju". Suku kata awalnya adalah "ba".

**2. Isilah titik-titik berikut! Gambar hewan bebek diawali dengan suku kata...**
* **Kunci Jawaban:** be
* **Pembahasan:** Bebek dieja b-e-b-e-k. Suku kata awalnya yaitu "be".

**3. Susunlah suku kata acak berikut menjadi kata yang benar: [ku] - [bu]**
* **Kunci Jawaban:** buku
* **Pembahasan:** Jika dirangkai terbalik, suku kata [bu] dan [ku] akan berbunyi "buku" yang merupakan benda bacaan bermanfaat.`,

  media: `# PANDUAN MEDIA PEMBELAJARAN
## Alat Peraga Edukatif: "Papan Saku Suku Kata"

### 1. Karakteristik Media:
* **Jenis Media:** Media fisik taktil dikombinasikan dengan visual berwarna tinggi.
* **Bahan:** Kertas karton tebal berperekat velcro, stik es krim bergambar maskot buah dan hewan lucu.

### 2. Blueprint Tampilan Presentasi Slide:
* **Slide 1:** Judul menarik dengan animasi berjalan: *"Ayo Mengenal Dunia Kata"*
* **Slide 2:** Gambar kartun buah-buahan lengkap dengan ejaan rumpang: *_imbing, _elon, _apel*.
* **Slide 3:** Petunjuk permainan tebak kata misteri di dalam kelompok.

### 3. Petunjuk Penggunaan bagi Guru:
* Tampilkan Slide 2 sebagai apersepsi di layar LCD atau poster kelas.
* Berikan stik bergambar kepada siswa, minta mereka mencocokkannya ke dalam kantung saku di papan tulis yang bertuliskan suku kata **ba, bi, bu, be, bo** yang sesuai.`
};

// Helper to transform '<br>' strings in markdown cells into actual JSX breaks safely
const renderWithBr = (child: React.ReactNode): React.ReactNode => {
  if (typeof child === "string") {
    if (child.includes("<br")) {
      const parts = child.split(/<br\s*\/?>/gi);
      return parts.reduce((acc: React.ReactNode[], part, index) => {
        if (index > 0) {
          acc.push(<br key={`br-${index}`} />);
        }
        if (part) {
          acc.push(part);
        }
        return acc;
      }, []);
    }
    return child;
  }
  if (React.isValidElement(child)) {
    const props = child.props as any;
    if (props && props.children) {
      return React.cloneElement(child, {
        ...props,
        children: React.Children.map(props.children, renderWithBr)
      } as any);
    }
  }
  return child;
};

export default function App() {
  // Input State A. Identitas
  const [identitas, setIdentitas] = useState<IdentitasInput>({
    kurikulum: "Kurikulum Merdeka",
    mataPelajaran: "Bahasa Indonesia",
    jenjang: "SD",
    fase: "A",
    kelas: "1",
    semester: "1 (Ganjil)",
    tahunPelajaran: "2026/2027"
  });

  // Input State B. Identitas Sekolah
  const [sekolah, setSekolah] = useState<IdentitasSekolahInput>({
    namaSekolah: "SD Negeri Contoh",
    guru: "Drs. Ahmad Rifai",
    kepalaSekolah: "Hj. Siti Aminah, M.Pd."
  });

  // Input State C. Identitas Modul
  const [modul, setModul] = useState<IdentitasModulInput>({
    penyusun: "Drs. Ahmad Rifai",
    instansi: "SD Negeri Contoh",
    alokasiWaktu: "2 JP x 35 Menit",
    jumlahPertemuan: "2 Kali Pertemuan",
    materi: "Bunyi Apa? (Membaca Suku Kata, Abjad)"
  });

  // Input State D. Komponen Pembelajaran
  const [komponen, setKomponen] = useState<KomponenInput>({
    model: "Problem Based Learning (PBL)",
    pendekatan: "TPACK (Technological Pedagogical Content Knowledge)",
    strategi: "Cooperative Learning (Kerja Kelompok)",
    metode: "Diskusi, Tanya Jawab, Penugasan",
    teknik: "Scaffolding & Peer Tutoring",
    media: "Slide Presentasi, Video Pembelajaran, Kartu Gambar",
    sumberBelajar: "Buku Guru dan Buku Siswa Kurikulum Merdeka"
  });

  // Input State E. Profil Lulusan Checklist
  const [profil, setProfil] = useState<string[]>([
    "Penalaran Kritis",
    "Kreativitas",
    "Kolaborasi",
    "Kemandirian"
  ]);

  // Input State F. Asesmen Checklist
  const [asesmenList, setAsesmenList] = useState<string[]>([
    "Diagnostik",
    "Formatif",
    "Sumatif",
    "Observasi"
  ]);

  // Generated Output state loaded with high quality default
  const [output, setOutput] = useState<GeneratedOutput>(SAMPLE_OUTPUT);

  // Active Output tab
  const [activeTab, setActiveTab] = useState<keyof GeneratedOutput>("cp");

  // System Loading / Fetch states
  const [isGenerating, setIsGenerating] = useState(false);
  const [isProcessingAction, setIsProcessingAction] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Auto clear success/error messages
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  useEffect(() => {
    if (errorMessage) {
      const timer = setTimeout(() => setErrorMessage(null), 6000);
      return () => clearTimeout(timer);
    }
  }, [errorMessage]);

  // Automatically sync Identitas Modul's Penyusun and Instansi from Identitas Sekolah
  useEffect(() => {
    setModul(prev => ({
      ...prev,
      penyusun: sekolah.guru,
      instansi: sekolah.namaSekolah
    }));
  }, [sekolah.guru, sekolah.namaSekolah]);

  // Automatically update modul.materi to the first available option when Mata Pelajaran changes
  useEffect(() => {
    const subject = identitas.mataPelajaran;
    const defaultMateriList = MATERI_MAP_OPTIONS[subject] || [];
    if (defaultMateriList.length > 0) {
      setModul(prev => ({
        ...prev,
        materi: defaultMateriList[0]
      }));
    } else {
      setModul(prev => ({
        ...prev,
        materi: ""
      }));
    }
  }, [identitas.mataPelajaran]);

  // Handle Checkbox for Profil
  const handleProfilToggle = (option: string) => {
    if (profil.includes(option)) {
      setProfil(profil.filter((p) => p !== option));
    } else {
      setProfil([...profil, option]);
    }
  };

  // Handle Checkbox for Asesmen
  const handleAsesmenToggle = (option: string) => {
    if (asesmenList.includes(option)) {
      setAsesmenList(asesmenList.filter((a) => a !== option));
    } else {
      setAsesmenList([...asesmenList, option]);
    }
  };

  // Reset function to clear inputs & outputs
  const handleReset = () => {
    if (window.confirm("Apakah Anda yakin ingin mengatur ulang semua parameter dan menghapus hasil perangkat pembelajaran?")) {
      setIdentitas({
        kurikulum: "Kurikulum Merdeka",
        mataPelajaran: "Bahasa Indonesia",
        jenjang: "SD",
        fase: "A",
        kelas: "1",
        semester: "1 (Ganjil)",
        tahunPelajaran: "2026/2027"
      });
      setSekolah({
        namaSekolah: "",
        guru: "",
        kepalaSekolah: ""
      });
      setModul({
        penyusun: "",
        instansi: "",
        alokasiWaktu: "2 JP x 35 Menit",
        jumlahPertemuan: "2 Kali Pertemuan",
        materi: ""
      });
      setKomponen({
        model: "Problem Based Learning (PBL)",
        pendekatan: "TPACK (Technological Pedagogical Content Knowledge)",
        strategi: "Cooperative Learning (Kerja Kelompok)",
        metode: "Diskusi, Tanya Jawab, Penugasan",
        teknik: "Scaffolding & Peer Tutoring",
        media: "Slide Presentasi, Video Pembelajaran, Kartu Gambar",
        sumberBelajar: "Buku Guru dan Buku Siswa Kurikulum Merdeka"
      });
      setProfil([]);
      setAsesmenList([]);
      setOutput({
        cp: "",
        tp: "",
        atp: "",
        prota: "",
        promes: "",
        modul_ajar: "",
        lkpd: "",
        asesmen: "",
        rubrik: "",
        soal: "",
        media: ""
      });
      setSuccessMessage("Semua data berhasil dibersihkan.");
    }
  };

  // Call server to generate curriculum documents
  const handleGenerate = async () => {
    setIsGenerating(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identitas,
          sekolah,
          modul,
          komponen,
          profil,
          asesmenList
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Gagal menghubungi server generator AI.");
      }

      const data: GeneratedOutput = await response.json();
      setOutput(data);
      setSuccessMessage("✨ Berhasil membuat perangkat pembelajaran terintegrasi baru secara sinkron!");
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || "Terjadi kesalahan saat memproses generator AI.");
    } finally {
      setIsGenerating(false);
    }
  };

  // Process specific AI adjustments (Improve, Expand, Shorten, Align)
  const handleAIAction = async (action: "improve" | "expand" | "shorten" | "adjust_curriculum") => {
    const currentText = output[activeTab];
    if (!currentText || currentText.trim() === "") {
      setErrorMessage("Silakan generate dokumen terlebih dahulu sebelum menggunakan fitur asisten AI.");
      return;
    }

    setIsProcessingAction(action);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/action", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action,
          currentText,
          tab: activeTab,
          identitas
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Gagal memproses tindakan asisten AI.");
      }

      const data = await response.json();
      setOutput((prev) => ({
        ...prev,
        [activeTab]: data.result
      }));
      setSuccessMessage(`🪄 Berhasil menerapkan optimasi AI pada tab ${activeTab.toUpperCase()}!`);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || "Terjadi kesalahan saat memproses asisten AI.");
    } finally {
      setIsProcessingAction(null);
    }
  };

  const convertMarkdownToHtmlForWord = (md: string) => {
    const lines = md.split("\n");
    let html = "";
    let inList = false;
    let listType: "ul" | "ol" | null = null;
    let inTable = false;
    let tableRows: string[][] = [];
    let tableAlignments: string[] = [];

    const closeList = () => {
      if (inList && listType) {
        html += `</${listType}>\n`;
        inList = false;
        listType = null;
      }
    };

    const closeTable = () => {
      if (inTable) {
        html += `<table border="1" style="border-collapse: collapse; width: 100%; font-family: 'Segoe UI', Arial, sans-serif; margin: 15pt 0; border: 1px solid #cbd5e1;">\n`;
        tableRows.forEach((row, rowIndex) => {
          const isSeparator = row.every(cell => cell.trim().match(/^:?-+:?$/));
          if (isSeparator) return;

          const isHeader = rowIndex === 0;
          html += "  <tr>\n";
          row.forEach((cell, cellIndex) => {
            const tag = isHeader ? "th" : "td";
            const align = tableAlignments[cellIndex] || "left";
            const style = isHeader 
              ? `background-color: #f1f5f9; font-weight: bold; border: 1px solid #94a3b8; padding: 10px; text-align: ${align}; color: #0f172a;`
              : `border: 1px solid #cbd5e1; padding: 8px; text-align: ${align}; color: #334155;`;
            
            let cellHtml = cell.trim();
            cellHtml = cellHtml.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
            cellHtml = cellHtml.replace(/\*(.*?)\*/g, "<em>$1</em>");
            
            html += `    <${tag} style="${style}">${cellHtml}</${tag}>\n`;
          });
          html += "  </tr>\n";
        });
        html += "</table>\n";
        inTable = false;
        tableRows = [];
        tableAlignments = [];
      }
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();

      // Table parsing
      if (line.startsWith("|")) {
        closeList();
        inTable = true;
        const cells = line.split("|").map(c => c.trim()).filter((_, idx, arr) => idx > 0 && idx < arr.length - 1);
        
        if (line.includes("---")) {
          tableAlignments = cells.map(cell => {
            if (cell.startsWith(":") && cell.endsWith(":")) return "center";
            if (cell.endsWith(":")) return "right";
            return "left";
          });
        } else {
          tableRows.push(cells);
        }
        continue;
      } else {
        closeTable();
      }

      // Heading parsing
      if (line.startsWith("#")) {
        closeList();
        const level = (line.match(/^#+/) || ["#"])[0].length;
        const text = line.replace(/^#+\s*/, "");
        const cleanText = text.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>").replace(/\*(.*?)\*/g, "<em>$1</em>");
        
        let size = "18pt";
        let color = "#1e3a8a"; 
        if (level === 2) { size = "14pt"; color = "#1e40af"; }
        if (level === 3) { size = "12pt"; color = "#1f2937"; }

        html += `<h${level} style="font-family: 'Space Grotesk', 'Segoe UI', Arial, sans-serif; color: ${color}; font-weight: bold; margin-top: 18pt; margin-bottom: 8pt; font-size: ${size};">${cleanText}</h${level}>\n`;
        continue;
      }

      // Bullet list parsing
      if (line.startsWith("* ") || line.startsWith("- ")) {
        if (!inList || listType !== "ul") {
          closeList();
          inList = true;
          listType = "ul";
          html += `<ul style="margin-bottom: 10pt; padding-left: 20pt; font-family: 'Segoe UI', Arial, sans-serif;">\n`;
        }
        const text = line.substring(2).replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>").replace(/\*(.*?)\*/g, "<em>$1</em>");
        html += `  <li style="margin-bottom: 4pt; color: #334155;">${text}</li>\n`;
        continue;
      }

      // Numbered list parsing
      if (line.match(/^\d+\.\s/)) {
        if (!inList || listType !== "ol") {
          closeList();
          inList = true;
          listType = "ol";
          html += `<ol style="margin-bottom: 10pt; padding-left: 20pt; font-family: 'Segoe UI', Arial, sans-serif;">\n`;
        }
        const text = line.replace(/^\d+\.\s*/, "").replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>").replace(/\*(.*?)\*/g, "<em>$1</em>");
        html += `  <li style="margin-bottom: 4pt; color: #334155;">${text}</li>\n`;
        continue;
      }

      // Empty line
      if (line === "") {
        closeList();
        continue;
      }

      // Horizontal line
      if (line === "---") {
        closeList();
        html += `<hr style="border: none; border-top: 1px solid #cbd5e1; margin: 18pt 0;" />\n`;
        continue;
      }

      // Plain paragraphs
      closeList();
      const cleanText = line.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>").replace(/\*(.*?)\*/g, "<em>$1</em>");
      html += `<p style="margin-bottom: 10pt; line-height: 1.6; color: #334155; font-family: 'Segoe UI', Arial, sans-serif; font-size: 11pt;">${cleanText}</p>\n`;
    }

    closeList();
    closeTable();

    return html;
  };

  // Export functions
  const exportToWord = () => {
    try {
      const currentText = output[activeTab];
      if (!currentText) return;

      const renderedBodyHtml = convertMarkdownToHtmlForWord(currentText);

      // School signature table for Word
      const signatureHtml = `
        <table style="width: 100%; border: none; margin-top: 50px; font-family: 'Segoe UI', Arial, sans-serif; font-size: 10.5pt; border-collapse: collapse;">
          <tr>
            <td style="width: 50%; border: none; text-align: left; padding: 0; vertical-align: top;">
              <p style="margin: 0 0 5px 0; color: #475569;">Mengetahui,</p>
              <p style="margin: 0 0 60px 0; font-weight: bold; color: #0f172a;">Kepala Sekolah ${sekolah.namaSekolah || "..."}</p>
              <p style="margin: 0; font-weight: bold; text-decoration: underline; color: #0f172a;">${sekolah.kepalaSekolah || "Nama Kepala Sekolah"}</p>
              <p style="margin: 0; color: #64748b; font-size: 9pt;">NIP. ..........................................</p>
            </td>
            <td style="width: 50%; border: none; text-align: right; padding: 0; vertical-align: top;">
              <p style="margin: 0 0 5px 0; color: #475569;">${sekolah.namaSekolah ? "Mempawah" : "Kota"}, ${new Date().toLocaleDateString("id-ID", { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              <p style="margin: 0 0 60px 0; font-weight: bold; color: #0f172a;">Guru Mata Pelajaran,</p>
              <p style="margin: 0; font-weight: bold; text-decoration: underline; color: #0f172a;">${sekolah.guru || "Nama Guru Pengajar"}</p>
              <p style="margin: 0; color: #64748b; font-size: 9pt;">NIP. ..........................................</p>
            </td>
          </tr>
        </table>
      `;

      const htmlContent = `
        <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
        <head><title>Perangkat Pembelajaran - EduGen Pro</title>
        <style>
          @page {
            size: A4;
            margin: 2cm;
          }
          body { font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #334155; }
          table { border-collapse: collapse; width: 100%; margin: 20px 0; border: 1px solid #cbd5e1; }
          th { background-color: #f1f5f9; border: 1px solid #94a3b8; padding: 10px; text-align: left; font-weight: bold; color: #0f172a; }
          td { border: 1px solid #cbd5e1; padding: 8px; color: #334155; }
          h1, h2, h3 { color: #1e3a8a; font-family: 'Space Grotesk', 'Segoe UI', sans-serif; font-weight: bold; margin-top: 18pt; margin-bottom: 8pt; }
          h1 { font-size: 18pt; border-bottom: 2px solid #cbd5e1; padding-bottom: 4px; }
          h2 { font-size: 14pt; }
          h3 { font-size: 12pt; }
        </style></head>
        <body>
          <div style="font-family: 'Segoe UI', Arial, sans-serif;">
            ${renderedBodyHtml}
            ${signatureHtml}
          </div>
        </body></html>
      `;

      const blob = new Blob(['\ufeff' + htmlContent], { type: 'application/msword' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Perangkat_Pembelajaran_${activeTab.toUpperCase()}_${identitas.mataPelajaran}.doc`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setSuccessMessage("📄 Dokumen Word (.doc) terstruktur rapi berhasil diunduh!");
    } catch (error) {
      setErrorMessage("Gagal mengekspor dokumen.");
    }
  };

  const exportToExcel = () => {
    try {
      const currentText = output[activeTab];
      if (!currentText) return;
      
      // Match markdown tables from string
      const lines = currentText.split("\n");
      let csvContent = "";
      lines.forEach((line) => {
        if (line.trim().startsWith("|")) {
          const cells = line.split("|").map(cell => cell.trim()).filter((_, idx, arr) => idx > 0 && idx < arr.length - 1);
          if (cells.length > 0 && !cells[0].includes("---")) {
            csvContent += cells.map(cell => `"${cell.replace(/"/g, '""')}"`).join(",") + "\n";
          }
        }
      });

      if (!csvContent) {
        // Fallback simple line separation
        csvContent = lines.map(line => `"${line.replace(/"/g, '""')}"`).join("\n");
      }

      const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Tabel_${activeTab.toUpperCase()}_${identitas.mataPelajaran}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setSuccessMessage("📊 Tabel data Excel (.csv) berhasil diunduh!");
    } catch (error) {
      setErrorMessage("Gagal mengekspor tabel ke Excel.");
    }
  };

  const exportToCanva = () => {
    try {
      const currentText = output[activeTab];
      if (!currentText) return;
      
      // Prepare simplified layout outline for easy bulk creation or paste in Canva
      const lines = currentText.split("\n").filter(l => l.trim().startsWith("#") || l.includes("|"));
      const outline = lines.join("\n");
      navigator.clipboard.writeText(outline);
      setSuccessMessage("🎨 Blueprint struktur visual disalin ke clipboard! Siap ditempel di Canva bulk text.");
    } catch (err) {
      setErrorMessage("Gagal menyalin ke clipboard.");
    }
  };

  const triggerPrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col text-slate-800">
      
      {/* Top Professional Header Bar */}
      <header className="bg-white border-b border-slate-200 shadow-xs px-6 py-4 flex items-center justify-between no-print sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold shadow-md shadow-blue-200">
            <Sparkles className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <h1 className="text-lg font-bold font-display text-slate-900 flex items-center gap-2">
              EduGen Pro <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-sans font-medium">Kurikulum Hub v2.0</span>
            </h1>
            <p className="text-xs text-slate-500">Generator Perangkat Pembelajaran Otomatis & Terintegrasi Secara Hierarkis</p>
          </div>
        </div>

        {/* Global Notifications and Quick Help info */}
        <div className="flex items-center gap-4">
          <div className="text-xs text-slate-400 hidden lg:block bg-slate-100 px-3 py-1.5 rounded-lg">
            Sesi aktif: <span className="font-mono text-slate-600">mirwanto38@guru.sd.belajar.id</span>
          </div>
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 px-3 py-1.5 rounded-lg text-xs font-semibold transition"
            title="Bersihkan Semua Data"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </header>

      {/* Main Container - Left Panel Input, Right Document Preview */}
      <div className="flex-1 flex flex-col lg:flex-row print-container">
        
        {/* Sidebar Input Controls - Left Side */}
        <aside className="w-full lg:w-[640px] bg-white border-r border-slate-200 flex flex-col no-print shrink-0 max-h-[calc(100vh-73px)] overflow-y-auto custom-scrollbar">
          
          <div className="p-4 bg-slate-50 border-b border-slate-200">
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest flex items-center gap-1">
              <Sliders className="w-3.5 h-3.5" /> PANEL KONFIGURASI AI
            </span>
            <p className="text-[11px] text-slate-500 mt-0.5">Isi seluruh variabel di bawah untuk menyusun perangkat pembelajaran yang saling sinkron.</p>
          </div>

          <div className="p-4 space-y-6">
            
            {/* Section A. Identitas Kurikulum */}
            <section className="space-y-3 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-1.5 border-b border-slate-100 pb-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">A. Identitas Kurikulum</h3>
              </div>
              <div className="text-xs">
                <div>
                  <label className="block text-slate-500 mb-1 font-medium">Kurikulum</label>
                  <select
                    value={identitas.kurikulum}
                    onChange={(e) => setIdentitas({ ...identitas, kurikulum: e.target.value })}
                    className="w-full border border-slate-200 p-2 rounded-lg bg-slate-50 focus:border-blue-500 focus:bg-white focus:outline-none transition text-slate-700"
                  >
                    <option value="Kurikulum Merdeka">Kurikulum Merdeka (Otonom)</option>
                    <option value="Kurikulum Nasional">Kurikulum Nasional (Kurnas)</option>
                    <option value="Kurikulum 2013">Kurikulum 2013 (K13 Revisi)</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Section B. Identitas Sekolah */}
            <section className="space-y-3 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-1.5 border-b border-slate-100 pb-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                  <Building className="w-3.5 h-3.5" /> B. Identitas Sekolah
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="block text-slate-500 mb-1 font-medium">Nama Sekolah</label>
                  <input
                    type="text"
                    value={sekolah.namaSekolah}
                    onChange={(e) => setSekolah({ ...sekolah, namaSekolah: e.target.value })}
                    className="w-full border border-slate-200 p-2 rounded-lg focus:border-blue-500 focus:outline-none transition text-slate-700"
                    placeholder="Contoh: SD Negeri Contoh"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 mb-1 font-medium">Nama Guru Pengajar</label>
                  <input
                    type="text"
                    value={sekolah.guru}
                    onChange={(e) => setSekolah({ ...sekolah, guru: e.target.value })}
                    className="w-full border border-slate-200 p-2 rounded-lg focus:border-blue-500 focus:outline-none transition text-slate-700"
                    placeholder="Contoh: Drs. Ahmad Rifai"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 mb-1 font-medium">Nama Kepala Sekolah</label>
                  <input
                    type="text"
                    value={sekolah.kepalaSekolah}
                    onChange={(e) => setSekolah({ ...sekolah, kepalaSekolah: e.target.value })}
                    className="w-full border border-slate-200 p-2 rounded-lg focus:border-blue-500 focus:outline-none transition text-slate-700"
                    placeholder="Contoh: Hj. Siti Aminah, M.Pd."
                  />
                </div>
              </div>
            </section>

            {/* Section C. Identitas Modul */}
            <section className="space-y-3 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-1.5 border-b border-slate-100 pb-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                  <Bookmark className="w-3.5 h-3.5" /> C. Identitas Modul
                </h3>
              </div>
              <div className="space-y-3 text-xs">
                {/* Baris 1: Mata Pelajaran, Jenjang, Fase */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-slate-500 mb-1 font-medium">Mata Pelajaran</label>
                    <select
                      value={identitas.mataPelajaran}
                      onChange={(e) => setIdentitas({ ...identitas, mataPelajaran: e.target.value })}
                      className="w-full border border-slate-200 p-2 rounded-lg bg-white focus:border-blue-500 focus:outline-none transition text-slate-700"
                    >
                      {MATA_PELAJARAN_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-500 mb-1 font-medium">Jenjang</label>
                    <select
                      value={identitas.jenjang}
                      onChange={(e) => setIdentitas({ ...identitas, jenjang: e.target.value })}
                      className="w-full border border-slate-200 p-2 rounded-lg bg-white focus:border-blue-500 focus:outline-none transition text-slate-700"
                    >
                      <option value="SD">SD/MI</option>
                      <option value="SMP">SMP/MTs</option>
                      <option value="SMA/SMK">SMA/SMK/MA</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-500 mb-1 font-medium">Fase</label>
                    <select
                      value={identitas.fase}
                      onChange={(e) => setIdentitas({ ...identitas, fase: e.target.value })}
                      className="w-full border border-slate-200 p-2 rounded-lg bg-white focus:border-blue-500 focus:outline-none transition text-slate-700"
                    >
                      <option value="A">Fase A (Kls 1-2)</option>
                      <option value="B">Fase B (Kls 3-4)</option>
                      <option value="C">Fase C (Kls 5-6)</option>
                      <option value="D">Fase D (Kls 7-9)</option>
                      <option value="E">Fase E (Kls 10)</option>
                      <option value="F">Fase F (Kls 11-12)</option>
                    </select>
                  </div>
                </div>

                {/* Baris 2: Kelas, Semester, Tahun Pelajaran */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-slate-500 mb-1 font-medium">Kelas</label>
                    <input
                      type="text"
                      value={identitas.kelas}
                      onChange={(e) => setIdentitas({ ...identitas, kelas: e.target.value })}
                      className="w-full border border-slate-200 p-2 rounded-lg bg-white focus:border-blue-500 focus:outline-none transition text-slate-700"
                      placeholder="Contoh: 1"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-500 mb-1 font-medium">Semester</label>
                    <select
                      value={identitas.semester}
                      onChange={(e) => setIdentitas({ ...identitas, semester: e.target.value })}
                      className="w-full border border-slate-200 p-2 rounded-lg bg-white focus:border-blue-500 focus:outline-none transition text-slate-700"
                    >
                      <option value="1 (Ganjil)">1 (Ganjil)</option>
                      <option value="2 (Genap)">2 (Genap)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-500 mb-1 font-medium">Tahun Pelajaran</label>
                    <input
                      type="text"
                      value={identitas.tahunPelajaran}
                      className="w-full border border-slate-200 p-2 rounded-lg bg-slate-100 text-slate-500 cursor-not-allowed font-medium"
                      readOnly
                    />
                  </div>
                </div>

                {/* Baris 3: Alokasi Waktu, Pertemuan, Konten / Materi Pokok */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-slate-500 mb-1 font-medium">Alokasi Waktu</label>
                    <select
                      value={modul.alokasiWaktu}
                      onChange={(e) => setModul({ ...modul, alokasiWaktu: e.target.value })}
                      className="w-full border border-slate-200 p-2 rounded-lg bg-white focus:border-blue-500 focus:outline-none transition text-slate-700"
                    >
                      <option value="1 JP x 35 Menit">1 JP x 35 Menit</option>
                      <option value="2 JP x 35 Menit">2 JP x 35 Menit</option>
                      <option value="3 JP x 35 Menit">3 JP x 35 Menit</option>
                      <option value="4 JP x 35 Menit">4 JP x 35 Menit</option>
                      <option value="2 JP x 40 Menit">2 JP x 40 Menit (SMP)</option>
                      <option value="2 JP x 45 Menit">2 JP x 45 Menit (SMA)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-500 mb-1 font-medium">Pertemuan</label>
                    <select
                      value={modul.jumlahPertemuan}
                      onChange={(e) => setModul({ ...modul, jumlahPertemuan: e.target.value })}
                      className="w-full border border-slate-200 p-2 rounded-lg bg-white focus:border-blue-500 focus:outline-none transition text-slate-700"
                    >
                      <option value="1 Kali Pertemuan">1 Kali Pertemuan</option>
                      <option value="2 Kali Pertemuan">2 Kali Pertemuan</option>
                      <option value="3 Kali Pertemuan">3 Kali Pertemuan</option>
                      <option value="4 Kali Pertemuan">4 Kali Pertemuan</option>
                      <option value="5 Kali Pertemuan">5 Kali Pertemuan</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-500 mb-1 font-medium">Konten / Materi Pokok (Sesuai ATP)</label>
                    {(() => {
                      const options = MATERI_MAP_OPTIONS[identitas.mataPelajaran] || [];
                      const isKnownMateri = options.includes(modul.materi);
                      return (
                        <div className="space-y-1.5">
                          <select
                            value={isKnownMateri ? modul.materi : "CUSTOM"}
                            onChange={(e) => {
                              const val = e.target.value;
                              if (val === "CUSTOM") {
                                setModul({ ...modul, materi: "" });
                              } else {
                                setModul({ ...modul, materi: val });
                              }
                            }}
                            className="w-full border border-slate-200 p-2 rounded-lg bg-white focus:border-blue-500 focus:outline-none transition text-slate-700"
                          >
                            {options.map((opt) => (
                              <option key={opt} value={opt}>{opt}</option>
                            ))}
                            <option value="CUSTOM">✏️ Lainnya (Ketik Manual)...</option>
                          </select>
                          {(!isKnownMateri || modul.materi === "") && (
                            <input
                              type="text"
                              value={modul.materi}
                              onChange={(e) => setModul({ ...modul, materi: e.target.value })}
                              className="w-full border border-slate-200 p-2 rounded-lg focus:border-blue-500 focus:outline-none transition text-slate-700 font-medium"
                              placeholder="Ketik materi pokok/bab kustom di sini..."
                            />
                          )}
                        </div>
                      );
                    })()}
                  </div>
                </div>
              </div>
            </section>

            {/* Section D. Komponen Pembelajaran */}
            <section className="space-y-3 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-1.5 border-b border-slate-100 pb-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">D. Komponen Pembelajaran</h3>
              </div>
              <div className="space-y-3 text-xs">
                {/* Model Pembelajaran bersebelahan dengan Pendekatan Pembelajaran */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-500 mb-1 font-medium">Model Pembelajaran</label>
                    <select
                      value={komponen.model}
                      onChange={(e) => setKomponen({ ...komponen, model: e.target.value })}
                      className="w-full border border-slate-200 p-2 rounded-lg bg-white focus:border-blue-500 focus:outline-none transition text-slate-700"
                    >
                      {MODEL_PEMBELAJARAN_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-500 mb-1 font-medium">Pendekatan Pembelajaran</label>
                    <select
                      value={komponen.pendekatan}
                      onChange={(e) => setKomponen({ ...komponen, pendekatan: e.target.value })}
                      className="w-full border border-slate-200 p-2 rounded-lg bg-white focus:border-blue-500 focus:outline-none transition text-slate-700"
                    >
                      {PENDEKATAN_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Strategi bersebelahan dengan Metode Pembelajaran */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-500 mb-1 font-medium">Strategi</label>
                    <select
                      value={komponen.strategi}
                      onChange={(e) => setKomponen({ ...komponen, strategi: e.target.value })}
                      className="w-full border border-slate-200 p-2 rounded-lg bg-white focus:border-blue-500 focus:outline-none transition text-slate-700"
                    >
                      {STRATEGI_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-500 mb-1 font-medium">Metode Pembelajaran</label>
                    <select
                      value={komponen.metode}
                      onChange={(e) => setKomponen({ ...komponen, metode: e.target.value })}
                      className="w-full border border-slate-200 p-2 rounded-lg bg-white focus:border-blue-500 focus:outline-none transition text-slate-700"
                    >
                      {METODE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </section>

            {/* Section E. Asesmen */}
            <section className="space-y-3">
              <div className="flex items-center gap-1.5 border-b border-slate-100 pb-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                  <CheckSquare className="w-3.5 h-3.5" /> E. Pilihan Asesmen
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {ASESMEN_OPTIONS.map((option) => (
                  <label
                    key={option}
                    className="flex items-center gap-2 p-2 border border-slate-100 rounded-lg bg-slate-50/50 hover:bg-slate-100/50 cursor-pointer transition select-none"
                  >
                    <input
                      type="checkbox"
                      checked={asesmenList.includes(option)}
                      onChange={() => handleAsesmenToggle(option)}
                      className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4 cursor-pointer"
                    />
                    <span className="text-slate-600 font-medium text-[11px] leading-tight">{option}</span>
                  </label>
                ))}
              </div>
            </section>

          </div>

          {/* Generate Button Stick to Bottom of Sidebar */}
          <div className="p-4 border-t border-slate-200 bg-slate-50 sticky bottom-0 mt-auto">
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-200 transition-all cursor-pointer"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Mengerjakan Perangkat...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 text-amber-300" />
                  BUAT PERANGKAT AJAR
                </>
              )}
            </button>
            <p className="text-[10px] text-center text-slate-400 mt-2">
              Menggunakan model AI Gemini 3.5 Flash dengan pemetaan kurikulum sinkron.
            </p>
          </div>
        </aside>

        {/* Main Workspace Area - Right Side */}
        <main className="flex-1 flex flex-col min-w-0 bg-white">
          
          {/* Status Message Alerts */}
          {errorMessage && (
            <div className="bg-red-50 border-b border-red-200 p-4 flex items-center gap-3 text-red-800 text-sm no-print">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <div className="flex-1 font-medium">{errorMessage}</div>
            </div>
          )}

          {successMessage && (
            <div className="bg-emerald-50 border-b border-emerald-200 p-4 flex items-center gap-3 text-emerald-800 text-sm no-print">
              <Check className="w-5 h-5 shrink-0 bg-emerald-100 text-emerald-700 p-1 rounded-full" />
              <div className="flex-1 font-medium">{successMessage}</div>
            </div>
          )}

          {/* Sticky Tab Navigation Bar */}
          <header className="bg-white border-b border-slate-200 px-6 flex items-center justify-between h-14 no-print overflow-x-auto custom-scrollbar sticky top-[73px] z-40 shrink-0">
            <div className="flex gap-4 h-full text-xs font-semibold text-slate-500">
              {(Object.keys(SAMPLE_OUTPUT) as Array<keyof GeneratedOutput>).map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`h-full px-2 border-b-2 transition flex items-center uppercase tracking-wider cursor-pointer whitespace-nowrap ${
                      isActive
                        ? "border-blue-600 text-blue-600 font-bold"
                        : "border-transparent hover:text-slate-700"
                    }`}
                  >
                    {tab === "modul_ajar" ? "Modul Ajar" : tab}
                  </button>
                );
              })}
            </div>

            {/* Global Document Actions */}
            <div className="flex gap-1 items-center bg-slate-100 p-1 rounded-lg">
              <button
                onClick={exportToWord}
                className="p-1.5 hover:bg-white hover:text-slate-800 rounded-md text-slate-500 transition cursor-pointer"
                title="Unduh file Word (.doc)"
              >
                <Download className="w-4 h-4" />
              </button>
              <button
                onClick={exportToExcel}
                className="p-1.5 hover:bg-white hover:text-slate-800 rounded-md text-slate-500 transition cursor-pointer"
                title="Ekspor sebagai CSV (Excel)"
              >
                <FileSpreadsheet className="w-4 h-4" />
              </button>
              <button
                onClick={exportToCanva}
                className="p-1.5 hover:bg-white hover:text-slate-800 rounded-md text-slate-500 transition cursor-pointer"
                title="Salin Blueprint Struktur Canva"
              >
                <Palette className="w-4 h-4" />
              </button>
              <div className="h-4 w-[1px] bg-slate-300 mx-1"></div>
              <button
                onClick={triggerPrint}
                className="p-1.5 hover:bg-white hover:text-slate-800 rounded-md text-slate-500 transition cursor-pointer"
                title="Cetak Halaman (PDF)"
              >
                <Printer className="w-4 h-4" />
              </button>
            </div>
          </header>

          {/* Dynamic Area with Interactive AI Action Toolbar */}
          <div className="flex-1 p-6 overflow-hidden flex flex-col print:p-0">
            
            {/* Header of Active Document */}
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-3 no-print">
              <div>
                <h2 className="text-xl font-bold font-display text-slate-900 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                  Pratinjau Dokumen: <span className="text-blue-600 uppercase font-mono">{activeTab === "modul_ajar" ? "Modul Ajar" : activeTab}</span>
                </h2>
                <p className="text-xs text-slate-500">Materi esensial yang tersinkronisasi berdasarkan struktur hierarki kurikulum.</p>
              </div>

              {/* AI Assistant Quick Tools */}
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mr-1">AI Assistant:</span>
                
                <button
                  onClick={() => handleAIAction("improve")}
                  disabled={!!isProcessingAction}
                  className="bg-amber-50 hover:bg-amber-100 disabled:opacity-50 text-amber-800 border border-amber-200 px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                >
                  {isProcessingAction === "improve" ? <Loader2 className="w-3 h-3 animate-spin" /> : "🪄"}
                  Improve AI
                </button>

                <button
                  onClick={() => handleAIAction("expand")}
                  disabled={!!isProcessingAction}
                  className="bg-sky-50 hover:bg-sky-100 disabled:opacity-50 text-sky-800 border border-sky-200 px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                >
                  {isProcessingAction === "expand" ? <Loader2 className="w-3 h-3 animate-spin" /> : "📚"}
                  Perluas Materi
                </button>

                <button
                  onClick={() => handleAIAction("shorten")}
                  disabled={!!isProcessingAction}
                  className="bg-slate-100 hover:bg-slate-200 disabled:opacity-50 text-slate-800 px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                >
                  {isProcessingAction === "shorten" ? <Loader2 className="w-3 h-3 animate-spin" /> : "📝"}
                  Ringkas
                </button>

                <button
                  onClick={() => handleAIAction("adjust_curriculum")}
                  disabled={!!isProcessingAction}
                  className="bg-indigo-50 hover:bg-indigo-100 disabled:opacity-50 text-indigo-800 border border-indigo-200 px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                >
                  {isProcessingAction === "adjust_curriculum" ? <Loader2 className="w-3 h-3 animate-spin" /> : "🎯"}
                  Sesuaikan Kurikulum
                </button>
              </div>
            </div>

            {/* Professional Blueprint Card Document */}
            <div className="flex-1 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col shadow-xs print:border-none print:shadow-none print-document-card">
              
              {/* Document Header Metadata Panel */}
              <div className="bg-slate-50 border-b border-slate-200 p-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                  <div>
                    <span className="block text-slate-400 uppercase font-bold text-[9px] tracking-wider">Mata Pelajaran</span>
                    <span className="font-semibold text-slate-700">{identitas.mataPelajaran || "-"}</span>
                  </div>
                  <div>
                    <span className="block text-slate-400 uppercase font-bold text-[9px] tracking-wider">Fase / Kelas</span>
                    <span className="font-semibold text-slate-700">Fase {identitas.fase} / Kelas {identitas.kelas}</span>
                  </div>
                  <div>
                    <span className="block text-slate-400 uppercase font-bold text-[9px] tracking-wider">Alokasi / Pertemuan</span>
                    <span className="font-semibold text-slate-700">{modul.alokasiWaktu} ({modul.jumlahPertemuan})</span>
                  </div>
                  <div>
                    <span className="block text-slate-400 uppercase font-bold text-[9px] tracking-wider">Instansi</span>
                    <span className="font-semibold text-slate-700 truncate block">{sekolah.namaSekolah || "-"}</span>
                  </div>
                </div>
              </div>

              {/* Dynamic Scrollable Markdown Rendering Content Panel */}
              <div className="flex-1 overflow-y-auto p-8 bg-white custom-scrollbar print:overflow-visible print-document-content">
                {isGenerating ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4">
                    <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
                    <div>
                      <h4 className="font-bold text-slate-800">Menyusun Dokumen Pembelajaran</h4>
                      <p className="text-sm text-slate-500 max-w-md mx-auto mt-1">
                        Kecerdasan Buatan sedang menelusuri korelasi CP → TP → ATP → PROTA → PROMES → MODUL AJAR secara hierarkis berdasarkan standar Kurikulum Nasional. Harap bersabar...
                      </p>
                    </div>
                  </div>
                ) : output[activeTab] ? (
                  <div className="max-w-3xl mx-auto prose-custom">
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        td: ({ children, ...props }) => (
                          <td {...props}>{React.Children.map(children, renderWithBr)}</td>
                        ),
                        th: ({ children, ...props }) => (
                          <th {...props}>{React.Children.map(children, renderWithBr)}</th>
                        ),
                        p: ({ children, ...props }) => (
                          <p {...props}>{React.Children.map(children, renderWithBr)}</p>
                        ),
                        li: ({ children, ...props }) => (
                          <li {...props}>{React.Children.map(children, renderWithBr)}</li>
                        )
                      }}
                    >
                      {output[activeTab]}
                    </ReactMarkdown>

                    {/* School Signature Panel for Professional look at the end of every tab */}
                    <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 gap-8 text-xs text-slate-600 print:keep-together">
                      <div className="space-y-1">
                        <p>Mengetahui,</p>
                        <p className="font-bold">Kepala Sekolah {sekolah.namaSekolah || "..."}</p>
                        <div className="h-16"></div>
                        <p className="underline font-bold text-slate-800">{sekolah.kepalaSekolah || "Nama Kepala Sekolah"}</p>
                        <p className="text-[10px] text-slate-400">NIP. ..........................................</p>
                      </div>
                      <div className="space-y-1 text-right">
                        <p>{sekolah.namaSekolah ? "Mempawah" : "Kota"}, {new Date().toLocaleDateString("id-ID", { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                        <p className="font-bold">Guru Mata Pelajaran,</p>
                        <div className="h-16"></div>
                        <p className="underline font-bold text-slate-800">{sekolah.guru || "Nama Guru Pengajar"}</p>
                        <p className="text-[10px] text-slate-400">NIP. ..........................................</p>
                      </div>
                    </div>

                    {/* Bottom Action Download Buttons */}
                    <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row justify-center items-center gap-4 no-print">
                      <button
                        onClick={exportToWord}
                        className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-bold px-6 py-3 rounded-xl shadow-md shadow-blue-200 transition flex items-center justify-center gap-2 text-sm cursor-pointer"
                      >
                        <Download className="w-4 h-4 text-white" />
                        Unduh Dokumen Word (.doc)
                      </button>
                      <button
                        onClick={triggerPrint}
                        className="w-full sm:w-auto bg-slate-800 hover:bg-slate-900 active:scale-[0.98] text-white font-bold px-6 py-3 rounded-xl shadow-md shadow-slate-300 transition flex items-center justify-center gap-2 text-sm cursor-pointer"
                      >
                        <Printer className="w-4 h-4 text-white" />
                        Cetak / Ekspor PDF
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4 text-slate-400">
                    <Info className="w-12 h-12 text-slate-300" />
                    <div>
                      <h4 className="font-bold text-slate-600">Dokumen Kosong</h4>
                      <p className="text-sm text-slate-500 max-w-sm mx-auto mt-1">
                        Silakan isikan data di panel konfigurasi sebelah kiri lalu klik tombol "Buat Perangkat Ajar" untuk memulai penyusunan AI.
                      </p>
                    </div>
                  </div>
                )}
              </div>

            </div>

          </div>

        </main>
      </div>

    </div>
  );
}
