import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// Initialize Gemini Client
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("WARNING: GEMINI_API_KEY is not defined in the environment variables.");
  }
  return new GoogleGenAI({
    apiKey: apiKey || "",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// Helper to call generateContent with automatic exponential backoff retries for transient 503/429/high-demand errors
const generateContentWithRetry = async (ai: GoogleGenAI, options: any, maxRetries = 4) => {
  let attempt = 0;
  while (attempt < maxRetries) {
    try {
      return await ai.models.generateContent(options);
    } catch (error: any) {
      attempt++;
      console.error(`Gemini API Attempt ${attempt}/${maxRetries} failed:`, error.message || error);
      
      const errMsg = (error.message || "").toUpperCase();
      const status = error.status || error.code || 0;
      
      const isRetryable = status === 503 || 
                          status === 429 ||
                          errMsg.includes("503") || 
                          errMsg.includes("429") || 
                          errMsg.includes("UNAVAILABLE") || 
                          errMsg.includes("EXHAUSTED") ||
                          errMsg.includes("DEMAND") ||
                          errMsg.includes("BUSY") ||
                          errMsg.includes("TEMPORARY") ||
                          errMsg.includes("LIMIT");
      
      if (isRetryable && attempt < maxRetries) {
        // Exponential backoff: 2s, 4s, 8s with some random jitter
        const delay = Math.pow(2, attempt) * 1000 + Math.random() * 1000;
        console.log(`[Transient Error Detected] Retrying attempt ${attempt + 1}/${maxRetries} in ${delay.toFixed(0)}ms...`);
        await new Promise((resolve) => setTimeout(resolve, delay));
      } else {
        throw error;
      }
    }
  }
  throw new Error("Gagal menghubungi server AI setelah beberapa kali mencoba karena kepadatan antrean yang tinggi.");
};

// API Endpoint to generate curriculum tools
app.post("/api/generate", async (req, res) => {
  try {
    const {
      identitas,
      sekolah,
      modul,
      komponen,
      profil,
      asesmenList,
    } = req.body;

    const isPjok = (identitas.mataPelajaran || "").toUpperCase().includes("PJOK") || (identitas.mataPelajaran || "").toUpperCase().includes("JASMANI");
    const landasanCP = isPjok 
      ? "Panduan Pembelajaran PJOK Tahun 2025" 
      : "Keputusan Kepala BSKAP Nomor 046 Tahun 2025";

    const ai = getGeminiClient();

    const prompt = `
Bertindaklah sebagai AI Educational Curriculum Generator Professional tingkat tinggi di Indonesia.
Buatkan seluruh perangkat pembelajaran terintegrasi secara hierarkis yang rapi, lengkap, mendalam, dan profesional menggunakan bahasa Indonesia yang baku sesuai kurikulum dan identitas berikut:

IDENTITAS KURIKULUM:
- Kurikulum: ${identitas.kurikulum || "Kurikulum Merdeka"}
- Mata Pelajaran: ${identitas.mataPelajaran || "Pendidikan Pancasila"}
- Jenjang: ${identitas.jenjang || "SD"}
- Fase: ${identitas.fase || "A"}
- Kelas: ${identitas.kelas || "1"}
- Semester: ${identitas.semester || "1 (Ganjil)"}
- Tahun Pelajaran: ${identitas.tahunPelajaran || "2026/2027"}
- LANDASAN ACUAN CP (OTOMATIS): **${landasanCP}** (Wajib digunakan untuk menyusun Capaian Pembelajaran Anda)

IDENTITAS SEKOLAH:
- Nama Sekolah: ${sekolah.namaSekolah || "SD Negeri Contoh"}
- Guru Mapel: ${sekolah.guru || "Nama Guru, S.Pd."}
- Kepala Sekolah: ${sekolah.kepalaSekolah || "Nama Kepala Sekolah, M.Pd."}

IDENTITAS MODUL:
- Nama Penyusun: ${modul.penyusun || "Nama Guru, S.Pd."}
- Instansi: ${modul.instansi || "SD Negeri Contoh"}
- Alokasi Waktu: ${modul.alokasiWaktu || "2 JP x 35 Menit"}
- Jumlah Pertemuan: ${modul.jumlahPertemuan || "2 Kali Pertemuan"}
- Konten / Materi Pokok (Sesuai ATP): ${modul.materi || "Materi Pokok Umum"}

KOMPONEN PEMBELAJARAN:
- Model Pembelajaran: ${komponen.model || "Problem Based Learning (PBL)"}
- Pendekatan: ${komponen.pendekatan || "Scientific Approach / TPACK"}
- Strategi: ${komponen.strategi || "Cooperative Learning"}
- Metode: ${komponen.metode || "Diskusi, Tanya Jawab, Penugasan"}
- Teknik: ${komponen.teknik || "Scaffolding & Peer Tutoring"}
- Media: (OTOMATIS) Rancang media pembelajaran inovatif, alat peraga konkrit, atau bahan visual interaktif yang paling relevan dan sesuai dengan konteks Mata Pelajaran "${identitas.mataPelajaran || ""}" dan Kelas ${identitas.kelas || ""}.
- Sumber Belajar: (OTOMATIS) Tentukan sumber rujukan belajar resmi yang valid dan kredibel (Buku Panduan Guru & Buku Siswa Kurikulum Merdeka Kemdikbudristek, E-Modul, atau artikel ilmiah relevan).

PROFIL LULUSAN / PROFIL PELAJAR PANCASILA (P3) (OTOMATIS):
Pilih secara cerdas minimal 3 dimensi Profil Pelajar Pancasila yang paling relevan dengan materi "${modul.materi || "Materi Pokok"}" (contoh: Gotong Royong, Bernalar Kritis, Kreatif, Mandiri, Berkebinekaan Global, dll.) dan integrasikan langsung secara otomatis ke dalam dokumen modul ajar.

METODE ASESMEN yang dipilih:
${(asesmenList || []).length > 0 ? asesmenList.join(", ") : "Diagnostik, Formatif, Sumatif, Observasi"}

=== PETUNJUK PENYUSUNAN ===
Setiap bagian harus saling terhubung secara hierarkis dan sinkron:
1. CP (Capaian Pembelajaran): Rancang CP yang resmi dan logis sesuai Fase, Kelas, dan Mata Pelajaran yang dipilih.
   - **ATURAN SUMBER LANDASAN HUKUM CP (MANDATORI)**:
     * Karena mata pelajaran adalah "${identitas.mataPelajaran || ""}", Anda harus mengacu pada: **${landasanCP}**.
     * Tuliskan rujukan "**${landasanCP}**" secara eksplisit di baris pertama atau di judul utama tabel pada output dokumen CP Anda!
2. TP (Tujuan Pembelajaran): Turunkan secara spesifik dari CP beserta materi esensial konkret yang akan diajarkan.
3. ATP (Alur Tujuan Pembelajaran): Turunkan dari TP dalam bentuk urutan logis per bab/materi.
4. PROTA (Program Tahunan): Buat alokasi per tahun pelajaran 2026/2027 dengan JP spesifik, disesuaikan dengan kalender pendidikan Indonesia.
5. PROMES (Program Semester): Turunkan dari PROTA untuk semester yang dipilih, dirinci per minggu efektif beserta topik, JP, kegiatan, dan asesmen.
6. MODUL AJAR MENDALAM: Rancang modul pembelajaran super lengkap dan detail berdasarkan salah satu TP utama dari tabel TP di atas. Harus memiliki struktur lengkap yang mengikuti aturan pemetaan visual sebagai berikut:
   - **Tabel Identitas Utama (A. Informasi Umum)**: WAJIB dibuat dalam format tabel bersisian kiri-kanan (Layout 2 Kolom berdampingan) yang sangat rapi dengan header '| IDENTITAS MODUL AJAR (KOLOM 1) | IDENTITAS MODUL AJAR (KOLOM 2) |'. Di dalam sel, pisahkan setiap item dengan double line break '<br><br>' dan letakkan label (bold dengan emoji) di atas nilainya agar rapi. Kolom kiri WAJIB berisi: Nama Sekolah, Penyusun, Tahun Pelajaran, dan Mata Pelajaran (Contoh: '🏫 **Nama Sekolah:**<br>SD Negeri Contoh<br><br>👤 **Penyusun:**<br>Drs. Ahmad Rifai...'). Kolom kanan WAJIB berisi: Jenjang / Fase / Kelas, Semester, Materi Pokok, dan Alokasi Waktu. Hilangkan informasi Identitas Sekolah, Kepala Sekolah, dan Kurikulum dari tabel ini.
   - **Tabel Komponen Pembelajaran (H. Komponen Pembelajaran)**: WAJIB diletakkan tepat di atas Langkah Pembelajaran. Harus disajikan dalam bentuk tabel khusus dengan ketentuan:
     * Buat 1 tabel utama yang menyandingkan **Model Pembelajaran** (kiri) dan **Pendekatan Pembelajaran** (kanan) secara bersisian berdampingan.
     * Buat 1 tabel terpisah tepat di bawahnya yang menyandingkan **Strategi Pembelajaran** (kiri) dan **Metode Pembelajaran** (kanan) secara bersisian berdampingan.
   - **Langkah Pembelajaran (I. Langkah Pembelajaran)**: bersintaks ${komponen.model || "PBL"} (Pendahuluan, Inti, Penutup) di mana komponen pembelajaran di atas menjadi landasan sintaksnya.
   - **Sumber Belajar (K. Sumber Belajar)**: WAJIB diletakkan tepat di atas bagian Lampiran.
   - **Lampiran (L. Lampiran)**: Berisi Glosarium dan Daftar Pustaka.
7. LKPD (Lembar Kerja Peserta Didik): Berisi lembar aktivitas siswa yang siap pakai, mencakup Aktivitas Kelompok/Mandiri, Lembar Kerja, Diskusi, Praktik, dan Rubrik Penilaian LKPD.
8. ASESMEN: Rincian instrumen asesmen yang di checklist (Diagnostik, Formatif, Sumatif, dll.) beserta rubrik penilaian lengkap.
9. RUBRIK: Berbagai rubrik penilaian (sikap, pengetahuan, keterampilan) dalam bentuk tabel yang rapi.
10. SOAL: Buat minimal 5 soal evaluasi (pilihan ganda atau esai) lengkap dengan kunci jawaban, kisi-kisi, dan pembahasan detail.
11. MEDIA: Rancang blueprint media pembelajaran yang akan digunakan (panduan visual, bahan ajar digital, atau langkah penggunaan media).

WAJIB menghasilkan output dalam format JSON dengan kunci berikut, di mana nilai masing-masing kunci adalah teks MARKDOWN yang sangat rapi dan berisi TABEL yang terstruktur secara profesional:
- cp: Markdown untuk CP (Tabel yang berisi: Kode CP, Elemen, Deskripsi Elemen, Kompetensi Utama, Lingkup Materi). Jangan lupa cantumkan rujukan landasan hukum **${landasanCP}** di bagian awal.
- tp: Markdown untuk TP (Tabel yang berisi: Bab/Unit, Kode TP, Tujuan Pembelajaran spesifik beserta materi esensial).
- atp: Markdown untuk ATP (Tabel yang berisi: Urutan TP, Bab/Unit, Materi Esensial, Alokasi JP, Keterangan Alur).
- prota: Markdown untuk PROTA (Tabel yang berisi: Semester, Bab/Unit, Topik Utama, Alokasi JP, Perkiraan Bulan Pelaksanaan).
- promes: Markdown untuk PROMES (Tabel yang berisi: Minggu Ke-, Topik, TP Spesifik, JP, Kegiatan Pembelajaran Utama, Jenis Asesmen).
- modul_ajar: Markdown Modul Ajar Mendalam dengan struktur lengkap (A. Informasi Umum (WAJIB dalam bentuk tabel bersisian kiri-kanan yang rapi dengan header '| IDENTITAS MODUL AJAR (KOLOM 1) | IDENTITAS MODUL AJAR (KOLOM 2) |' di mana kolom kiri berisi: Nama Sekolah, Penyusun, Tahun Pelajaran, dan Mata Pelajaran; kolom kanan berisi: Jenjang / Fase / Kelas, Semester, Materi Pokok, dan Alokasi Waktu. Item dipisahkan '<br><br>' dan label di atas nilai. Hilangkan informasi Identitas Sekolah, Kepala Sekolah, dan Kurikulum dari tabel ini), B. Kompetensi Awal & P3, C. Capaian Pembelajaran, D. Tujuan Pembelajaran, E. Pemahaman Bermakna, F. Pertanyaan Pemantik, G. Materi Esensial, H. Komponen Pembelajaran (WAJIB tepat di atas Langkah Pembelajaran, berupa 2 tabel terpisah: tabel pertama menyandingkan Model Pembelajaran (kiri) dan Pendekatan Pembelajaran (kanan) bersisian, tabel kedua menyandingkan Strategi Pembelajaran (kiri) dan Metode Pembelajaran (kanan) bersisian), I. Langkah Pembelajaran dengan sintaks ${komponen.model || "PBL"}, J. Refleksi Guru & Siswa, K. Sumber Belajar (WAJIB terletak tepat di atas Lampiran), L. Lampiran (Glosarium, Daftar Pustaka)).
- lkpd: Markdown LKPD siap cetak (Judul Aktivitas, Petunjuk Belajar, Tugas Diskusi/Praktik, Lembar Pengamatan, dan Rubrik Penilaian LKPD).
- asesmen: Markdown Asesmen lengkap (Instrumen Asesmen Diagnostik, Formatif, Sumatif sesuai pilihan beserta instrumen observasi).
- rubrik: Markdown Rubrik Penilaian detail dalam bentuk tabel (Rubrik Sikap, Penilaian Kinerja, Portofolio).
- soal: Markdown Soal Evaluasi (Tabel Kisi-kisi Soal, Naskah Soal, Kunci Jawaban, dan Pembahasan).
- media: Markdown Media Pembelajaran (Rancangan Slide, Lembar Media Visual, petunjuk penggunaan media oleh guru dan murid).

Berikan materi yang detail dan tidak terpotong. Pastikan semua tabel menggunakan sintaks markdown tabel yang standar (| Kolom 1 | Kolom 2 |).
`;

    const response = await generateContentWithRetry(ai, {
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            cp: { type: Type.STRING },
            tp: { type: Type.STRING },
            atp: { type: Type.STRING },
            prota: { type: Type.STRING },
            promes: { type: Type.STRING },
            modul_ajar: { type: Type.STRING },
            lkpd: { type: Type.STRING },
            asesmen: { type: Type.STRING },
            rubrik: { type: Type.STRING },
            soal: { type: Type.STRING },
            media: { type: Type.STRING },
          },
          required: ["cp", "tp", "atp", "prota", "promes", "modul_ajar", "lkpd", "asesmen", "rubrik", "soal", "media"],
        },
      },
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Gemini returned empty response");
    }

    const data = JSON.parse(resultText);
    res.json(data);
  } catch (error: any) {
    console.error("Error generating curriculum tools:", error);
    
    // Provide a professional and friendly Indonesian error message if high demand or unavailable
    const errMsg = (error.message || "").toUpperCase();
    if (errMsg.includes("503") || errMsg.includes("UNAVAILABLE") || errMsg.includes("DEMAND") || errMsg.includes("BUSY") || errMsg.includes("LIMIT")) {
      res.status(503).json({ 
        error: "Server AI (Google Gemini) saat ini sedang sangat sibuk karena antrean yang padat. Silakan coba klik tombol 'Generate Perangkat Pembelajaran' lagi dalam beberapa saat." 
      });
    } else {
      res.status(500).json({ error: error.message || "Terjadi kesalahan pada server." });
    }
  }
});

// API Endpoint to process interactive AI actions (Improve, Expand, Shorten, etc.)
app.post("/api/action", async (req, res) => {
  try {
    const { action, currentText, tab, identitas } = req.body;
    const ai = getGeminiClient();

    let instruction = "";
    if (action === "improve") {
      instruction = "Lakukan penyempurnaan (Improve) pada konten berikut agar bahasanya lebih akademis, profesional, mendalam, dan kaya akan konten pedagogis. Pertahankan struktur tabel jika ada.";
    } else if (action === "expand") {
      instruction = "Perluas materi (Expand) pada konten berikut dengan menambahkan rincian materi esensial, contoh nyata, analogi, serta langkah detail tambahan. Jaga agar tetap sinkron dan profesional.";
    } else if (action === "shorten") {
      instruction = "Ringkas konten berikut (Shorten) menjadi lebih padat, ringkas, dan fokus pada poin-poin paling krusial saja tanpa mengurangi kejelasan esensi kurikulum.";
    } else if (action === "adjust_curriculum") {
      instruction = `Sesuaikan gaya penyajian konten berikut agar sangat mencerminkan karakteristik khas dari Kurikulum: ${identitas?.kurikulum || "Kurikulum Merdeka"}.`;
    } else {
      instruction = "Sempurnakan konten berikut sesuai dengan kaidah pendidikan profesional di Indonesia.";
    }

    const prompt = `
Sebagai pakar kurikulum pendidikan di Indonesia, bantu saya untuk melakukan aksi "${action}" pada bagian "${tab}" berikut.

BERIKUT KONTEN SAAT INI:
\`\`\`markdown
${currentText}
\`\`\`

INSTRUKSI AKSI:
${instruction}

Kembalikan hasil akhir dalam format Markdown yang rapi dan terstruktur, siap digunakan langsung di dalam aplikasi. Jangan berikan pengantar atau kesimpulan, langsung berikan konten Markdown hasil pemrosesan saja.
`;

    const response = await generateContentWithRetry(ai, {
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    const resultText = response.text;
    res.json({ result: resultText });
  } catch (error: any) {
    console.error("Error executing AI action:", error);
    const errMsg = (error.message || "").toUpperCase();
    if (errMsg.includes("503") || errMsg.includes("UNAVAILABLE") || errMsg.includes("DEMAND") || errMsg.includes("BUSY") || errMsg.includes("LIMIT")) {
      res.status(503).json({ 
        error: "Asisten AI saat ini sedang sangat sibuk. Silakan coba klik tombol aksi optimasi ini lagi dalam beberapa saat." 
      });
    } else {
      res.status(500).json({ error: error.message || "Terjadi kesalahan saat memproses aksi AI." });
    }
  }
});

// Vite middleware or static serving
const startServer = async () => {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
};

startServer();
