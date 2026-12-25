import { QUESTIONS_PER_MODULE } from '../constants/modules.js'

const CORE_QUESTIONS_BY_MODULE = {
  1: [
    {
      question:
        'Dalam 6 Sasaran Keselamatan Pasien (SKP), identifikasi pasien sebelum pemberian obat atau tindakan medis wajib menggunakan minimal dua identitas berikut, KECUALI:',
      options: [
        'Nama lengkap pasien sesuai gelang identitas',
        'Tanggal lahir pasien',
        'Nomor rekam medis (RM)',
        'Nomor kamar dan nomor tempat tidur pasien',
        'Nomor Induk Kependudukan (NIK) pada sistem terverifikasi',
      ],
      correctAnswer: 3,
      explanation:
        'Nomor kamar atau nomor tempat tidur TIDAK boleh digunakan sebagai identitas pasien karena pasien dapat berpindah ruangan sewaktu-waktu.',
      videoUrl: '',
    },
    {
      question:
        'Seorang perawat menyadari bahwa obat antihipertensi dosis ganda hampir diberikan kepada pasien, namun berhasil dicegah sebelum obat diminum pasien. Dalam sistem pelaporan insiden keselamatan pasien, kejadian ini diklasifikasikan sebagai:',
      options: [
        'Kejadian Tidak Diharapkan (KTD)',
        'Kejadian Nyaris Cedera (KNC / Near Miss)',
        'Kejadian Sentinel',
        'Kondisi Potensial Cedera (KPC)',
        'Kejadian Tidak Cedera (KTC)',
      ],
      correctAnswer: 1,
      explanation:
        'Kejadian Nyaris Cedera (KNC) adalah insiden yang belum sampai terpapar ke pasien sehingga tidak menimbulkan cedera.',
      videoUrl: '',
    },
    {
      question:
        'Prinsip bioetika medis yang mewajibkan tenaga kesehatan untuk selalu berbuat baik dan mengutamakan kepentingan terbaik bagi pasien adalah:',
      options: ['Autonomy', 'Non-maleficence', 'Beneficence', 'Justice', 'Veracity'],
      correctAnswer: 2,
      explanation:
        'Beneficence berarti melakukan tindakan yang memberikan manfaat terbaik bagi pasien, sedangkan Non-maleficence berarti tidak membahayakan (do no harm).',
      videoUrl: '',
    },
    {
      question:
        'Prosedur "Time Out" sebelum insisi bedah dilakukan oleh seluruh tim operasi untuk memastikan hal-hal berikut, KECUALI:',
      options: [
        'Verifikasi identitas pasien yang benar',
        'Konfirmasi sisi/lokasi operasi yang telah ditandai',
        'Konfirmasi prosedur tindakan yang akan dilakukan',
        'Verifikasi ketersediaan pembiayaan asuransi pasien',
        'Konfirmasi pemberian antibiotik profilaksis bila diperlukan',
      ],
      correctAnswer: 3,
      explanation:
        'Time Out berfokus pada keselamatan klinis (benar pasien, benar lokasi, benar prosedur), bukan aspek administratif pembiayaan.',
      videoUrl: '',
    },
    {
      question:
        'Obat-obatan yang termasuk kategori High Alert Medications (HAM) seperti elektrolit pekat (KCl 7,46%) harus disimpan dan dikelola dengan cara:',
      options: [
        'Disimpan di rak terbuka ruang perawatan agar mudah dijangkau saat darurat',
        'Diberi label stiker merah "HIGH ALERT" dan disimpan di area akses terbatas/terkunci',
        'Dicampur langsung dengan cairan infus tanpa pelabelan ulang',
        'Diletakkan di lemari pendingin bersama makanan pasien',
        'Diberikan langsung secara bolus intravena tanpa pengenceran',
      ],
      correctAnswer: 1,
      explanation:
        'Elektrolit pekat tidak boleh berada di unit perawatan umum tanpa pengawasan ketat dan wajib diberi label High Alert serta akses terbatas.',
      videoUrl: '',
    },
  ],
  2: [
    {
      question:
        'Menurut pedoman WHO "Five Moments for Hand Hygiene", kapan tenaga kesehatan wajib melakukan kebersihan tangan?',
      options: [
        'Hanya setelah menyentuh pasien dan setelah dari toilet',
        'Sebelum kontak pasien, sebelum tindakan aseptik, setelah risiko pajanan cairan tubuh, setelah kontak pasien, dan setelah kontak lingkungan pasien',
        'Sebelum masuk rumah sakit dan sebelum pulang kerja saja',
        'Hanya apabila tangan terlihat kotor secara kasat mata',
        'Setelah melepas masker bedah di ruang istirahat',
      ],
      correctAnswer: 1,
      explanation:
        'WHO menetapkan 5 momen cuci tangan: sebelum kontak pasien, sebelum tindakan aseptik, setelah terpapar cairan tubuh, setelah kontak pasien, dan setelah kontak lingkungan sekitar pasien.',
      videoUrl: '',
    },
    {
      question:
        'Durasi yang direkomendasikan saat melakukan kebersihan tangan menggunakan cairan berbasis alkohol (handrub) dengan 6 langkah WHO adalah:',
      options: ['5 – 10 detik', '10 – 15 detik', '20 – 30 detik', '40 – 60 detik', '90 – 120 detik'],
      correctAnswer: 2,
      explanation:
        'Handrub berbasis alkohol membutuhkan waktu 20–30 detik, sedangkan cuci tangan dengan air mengalir dan sabun (handwash) membutuhkan 40–60 detik.',
      videoUrl: '',
    },
    {
      question:
        'Limbah medis berupa jarum suntik bekas, skalpel, dan ampul kaca pecah harus dibuang ke dalam:',
      options: [
        'Kantong plastik kuning infeksius biasa',
        'Kantong plastik hitam limbah domestik',
        'Safety box (wadah tahan tusuk dan kedap air) berlabel biohazard',
        'Kantong plastik ungu limbah sitotoksik',
        'Tempat sampah daur ulang plastik',
      ],
      correctAnswer: 2,
      explanation:
        'Limbah benda tajam (sharps) wajib dibuang ke dalam safety box yang tahan tusuk, anti bocor, dan ditutup bila sudah terisi maksimal 2/3 atau 3/4 bagian.',
      videoUrl: '',
    },
    {
      question:
        'Untuk pasien yang terdiagnosis Tuberkulosis Paru aktif (BTA positif), jenis kewaspadaan transmisi yang harus diterapkan oleh tenaga kesehatan adalah:',
      options: [
        'Kewaspadaan Kontak (Contact Precautions)',
        'Kewaspadaan Droplet (Droplet Precautions)',
        'Kewaspadaan Udara (Airborne Precautions) dengan respirator N95 dan ruang tekanan negatif',
        'Kewaspadaan Standar saja tanpa masker khusus',
        'Isolasi protektif tekanan positif',
      ],
      correctAnswer: 2,
      explanation:
        'Mycobacterium tuberculosis menular melalui droplet nuclei di udara (airborne), sehingga memerlukan ruang isolasi tekanan negatif dan masker respirator N95.',
      videoUrl: '',
    },
    {
      question:
        'Urutan yang benar saat melepaskan Alat Pelindung Diri (APD) untuk meminimalkan risiko kontaminasi diri adalah:',
      options: [
        'Lepas masker terlebih dahulu, lalu sarung tangan, baru gaun',
        'Lepas sarung tangan, pelindung wajah/goggles, gaun, lalu masker/respirator di luar ruangan',
        'Lepas gaun bersama masker secara bersamaan',
        'Lepas penutup kepala, lalu sepatu bot, tanpa mencuci tangan',
        'Urutan pelepasan APD tidak memengaruhi risiko kontaminasi',
      ],
      correctAnswer: 1,
      explanation:
        'Sarung tangan dilepas pertama karena paling terkontaminasi, diikuti pelindung mata/wajah, gaun pelindung, dan masker dilepas paling akhir setelah keluar dari area pasien, diikuti kebersihan tangan.',
      videoUrl: '',
    },
  ],
  3: [
    {
      question:
        'Sesuai panduan AHA terbaru untuk Resusitasi Jantung Paru (RJP/CPR) pada orang dewasa, rasio kompresi dada dan napas bantuan oleh 1 atau 2 penolong adalah:',
      options: [
        '15 kompresi : 2 ventilasi',
        '30 kompresi : 2 ventilasi',
        '15 kompresi : 1 ventilasi',
        '50 kompresi : 2 ventilasi',
        '10 kompresi : 1 ventilasi',
      ],
      correctAnswer: 1,
      explanation:
        'Pada pasien dewasa tanpa jalan napas lanjut (advanced airway), rasio kompresi dan ventilasi standar adalah 30:2.',
      videoUrl: '',
    },
    {
      question:
        'Kecepatan dan kedalaman kompresi dada berkualitas tinggi (High-Quality CPR) pada pasien dewasa adalah:',
      options: [
        '60–80 kali/menit dengan kedalaman 2–3 cm',
        '80–100 kali/menit dengan kedalaman 3–4 cm',
        '100–120 kali/menit dengan kedalaman 5–6 cm (minimal 5 cm)',
        '120–140 kali/menit dengan kedalaman > 7 cm',
        'Secepat mungkin tanpa memperhatikan recoil dinding dada',
      ],
      correctAnswer: 2,
      explanation:
        'High-quality CPR dewasa membutuhkan kecepatan 100–120x/menit, kedalaman 5–6 cm, recoil dada penuh, dan minimalkan interupsi (<10 detik).',
      videoUrl: '',
    },
    {
      question:
        'Saat menemukan seseorang tidak sadarkan diri di area publik rumah sakit, langkah pertama yang harus dilakukan penolong sebelum mendekati korban adalah:',
      options: [
        'Langsung melakukan kompresi dada sekuatnya',
        'Memastikan keamanan penolong, lingkungan, dan korban (3A: Aman Diri, Aman Lingkungan, Aman Pasien)',
        'Memberikan minum air hangat kepada korban',
        'Menghubungi keluarga korban terlebih dahulu',
        'Memasang infus di tempat kejadian',
      ],
      correctAnswer: 1,
      explanation:
        'Prinsip utama BHD selalu dimulai dengan memastikan keamanan (Danger / 3A) sebelum mengecek respons korban.',
      videoUrl: '',
    },
    {
      question:
        'Berapa lama waktu maksimal yang diperbolehkan untuk memeriksa napas dan nadi karotis secara bersamaan pada korban henti jantung?',
      options: ['Maksimal 3 detik', 'Maksimal 10 detik', 'Minimal 20 detik', '30 detik agar lebih akurat', '1 menit penuh'],
      correctAnswer: 1,
      explanation:
        'Pemeriksaan napas dan nadi karotis tidak boleh lebih dari 10 detik agar tidak menunda dimulainya kompresi dada.',
      videoUrl: '',
    },
    {
      question:
        'Ketika Automated External Defibrillator (AED) telah terpasang dan memberikan instruksi "Shock Advised" (kejut listrik dianjurkan), tindakan penolong yang benar adalah:',
      options: [
        'Tetap memegang bahu pasien agar pasien tidak bergerak',
        'Memastikan tidak ada seorang pun yang menyentuh pasien ("Clear!"), lalu menekan tombol Shock',
        'Melepaskan pad AED sebelum menekan tombol Shock',
        'Melakukan kompresi dada bersamaan saat kejutan listrik diberikan',
        'Menunggu 2 menit sebelum menekan tombol Shock',
      ],
      correctAnswer: 1,
      explanation:
        'Penolong wajib memastikan seluruh tim dan penolong bebas dari kontak fisik dengan pasien ("I am clear, you are clear, everybody is clear") sebelum menekan tombol Shock.',
      videoUrl: '',
    },
  ],
  4: [
    {
      question:
        'Metode komunikasi terstandar SBAR yang digunakan tenaga kesehatan saat melaporkan kondisi kritis pasien kepada dokter merupakan singkatan dari:',
      options: [
        'Situation, Background, Assessment, Recommendation',
        'Symptom, Blood pressure, Action, Response',
        'Standard, Basic, Analysis, Report',
        'Safety, Behavior, Alert, Recovery',
        'Subjective, Objective, Analysis, Planning',
      ],
      correctAnswer: 0,
      explanation:
        'SBAR terdiri dari Situation (situasi saat ini), Background (latar belakang klinis), Assessment (penilaian), dan Recommendation (rekomendasi tindakan).',
      videoUrl: '',
    },
    {
      question:
        'Saat menerima instruksi terapi melalui telepon untuk kondisi darurat pasien, prosedur wajib yang harus dilakukan perawat untuk mencegah kesalahan komunikasi adalah:',
      options: [
        'Langsung melaksanakan instruksi tanpa mencatatnya',
        'Tulis (Write down), Baca ulang (Read back), dan Konfirmasi (Confirmation / TBaK)',
        'Meminta pasien menuliskan sendiri instruksi dokter',
        'Mengirim pesan singkat tanpa menyebutkan nama pasien',
        'Menunggu visite dokter keesokan harinya',
      ],
      correctAnswer: 1,
      explanation:
        'Teknik TBaK (Tulis, Baca kembali, Konfirmasi) wajib diterapkan untuk setiap instruksi lisan atau via telepon.',
      videoUrl: '',
    },
    {
      question:
        'Berkas atau data Rekam Medis Elektronik (RME) pasien bersifat rahasia. Pihak yang berhak mengakses isi rekam medis tanpa izin khusus adalah:',
      options: [
        'Seluruh karyawan administrasi rumah sakit meskipun tidak merawat pasien',
        'Rekan kerja pasien yang datang menjenguk',
        'Tenaga kesehatan yang terlibat langsung dalam perawatan pasien sesuai hak akses',
        'Media massa untuk kepentingan pemberitaan',
        'Pihak ketiga yang meminta melalui telepon tanpa surat kuasa',
      ],
      correctAnswer: 2,
      explanation:
        'Kerahasiaan rekam medis dilindungi undang-undang; akses hanya diberikan kepada tenaga medis/kesehatan yang merawat atau pihak berwenang sesuai ketentuan hukum.',
      videoUrl: '',
    },
    {
      question:
        'Jika terjadi kesalahan penulisan catatan medis pada dokumen rekam medis manual, cara koreksi yang sesuai standar akreditasi adalah:',
      options: [
        'Menghapus tulisan yang salah menggunakan cairan koreksi (tipp-ex)',
        'Menyobek halaman tersebut dan menggantinya dengan halaman baru',
        'Mencoret satu garis lurus pada tulisan yang salah sehingga masih terbaca, membubuhkan paraf, tanggal, dan menuliskan koreksinya',
        'Menghitamkan tulisan hingga tidak dapat dibaca sama sekali',
        'Membiarkan kesalahan tersebut tanpa perbaikan',
      ],
      correctAnswer: 2,
      explanation:
        'Dokumen rekam medis adalah dokumen hukum; koreksi dilakukan dengan satu garis coretan (tidak menghapus tulisan asli), disertai paraf, nama terang, dan tanggal/jam koreksi.',
      videoUrl: '',
    },
    {
      question: 'Komponen utama dalam metode pendokumentasian asuhan klinis SOAP adalah:',
      options: [
        'System, Observation, Action, Prognosis',
        'Subjective, Objective, Assessment, Plan',
        'Safety, Operation, Audit, Prevention',
        'Summary, Order, Advice, Procedure',
        'Symptom, Outcome, Analysis, Prescription',
      ],
      correctAnswer: 1,
      explanation:
        'SOAP merupakan singkatan dari Subjective (keluhan pasien), Objective (pemeriksaan fisik/penunjang), Assessment (diagnosis/masalah), dan Plan (rencana terapi/tindakan).',
      videoUrl: '',
    },
  ],
  5: [
    {
      question:
        'Dalam sistem tanggap darurat rumah sakit, kode warna "Code Red" digunakan untuk menginformasikan adanya keadaan darurat berupa:',
      options: [
        'Henti jantung / kegawatdaruratan medis',
        'Penculikan bayi atau anak',
        'Kebakaran atau adanya asap/api di area rumah sakit',
        'Ancaman bom atau bahan peledak',
        'Tumpahan bahan kimia berbahaya',
      ],
      correctAnswer: 2,
      explanation:
        'Code Red adalah kode darurat standar rumah sakit untuk kebakaran. Code Blue untuk henti jantung, Code Pink untuk penculikan bayi.',
      videoUrl: '',
    },
    {
      question:
        'Prosedur penggunaan Alat Pemadam Api Ringan (APAR) yang benar mengikuti akronim PASS, yaitu:',
      options: [
        'Push, Aim, Spray, Stop',
        'Pull (tarik pin), Aim (arahkan ke pangkal api), Squeeze (tekan tuas), Sweep (sapukan dari sisi ke sisi)',
        'Point, Activate, Shake, Spray',
        'Prepare, Approach, Shoot, Secure',
        'Pull, Alert, Stand, Spray',
      ],
      correctAnswer: 1,
      explanation:
        'PASS: Pull the pin, Aim at the base of fire, Squeeze the handle, Sweep from side to side.',
      videoUrl: '',
    },
    {
      question:
        'Apabila seorang tenaga kesehatan mengalami insiden tertusuk jarum suntik bekas pakai pasien (Needle Stick Injury), tindakan PERTAMA yang harus segera dilakukan adalah:',
      options: [
        'Memeras luka tusukan sekuat mungkin agar darah keluar semua',
        'Membilas area tusukan di bawah air mengalir dan sabun tanpa memijat/memeras luka, lalu melapor ke tim PPI/K3RS',
        'Mengoleskan alkohol 96% dan melanjutkan pekerjaan tanpa melapor',
        'Menghisap luka tusukan untuk mengeluarkan kontaminan',
        'Menunggu gejala muncul dalam 1 minggu sebelum melapor',
      ],
      correctAnswer: 1,
      explanation:
        'Luka tusuk jarum harus segera dicuci dengan air mengalir dan sabun (tidak diperas karena dapat mempercepat penyebaran patogen), lalu segera dilaporkan dalam < 2 jam untuk evaluasi profilaksis pasca pajanan (PPP).',
      videoUrl: '',
    },
    {
      question:
        'Dokumen wajib yang berisi informasi lengkap mengenai sifat bahaya, penanganan, penyimpanan, dan pertolongan pertama untuk setiap Bahan Berbahaya dan Beracun (B3) adalah:',
      options: [
        'Faktur Pembelian Barang',
        'Lembar Data Keselamatan Bahan (LDKB / MSDS / SDS)',
        'Kartu Stok Gudang Farmasi',
        'Surat Izin Praktik (SIP)',
        'Formulir Informed Consent',
      ],
      correctAnswer: 1,
      explanation:
        'Material Safety Data Sheet (MSDS) atau Safety Data Sheet (SDS) / LDKB wajib tersedia di setiap unit yang menyimpan atau menggunakan bahan B3.',
      videoUrl: '',
    },
    {
      question:
        'Prinsip ergonomi yang tepat saat tenaga kesehatan mengangkat atau memindahkan pasien/beban berat untuk mencegah cedera tulang belakang adalah:',
      options: [
        'Membungkukkan punggung lurus ke depan dengan lutut tetap lurus',
        'Menjaga punggung tetap tegak, menekuk lutut, dan memanfaatkan kekuatan otot kaki serta mendekatkan beban ke tubuh',
        'Memutar pinggang secara tiba-tiba saat menahan beban',
        'Mengangkat beban dengan posisi tangan terjulur jauh dari tubuh',
        'Mengangkat sendirian tanpa alat bantu meskipun berat pasien > 70 kg',
      ],
      correctAnswer: 1,
      explanation:
        'Teknik mengangkat ergonomis bertumpu pada otot paha/kaki dengan lutut ditekuk, punggung netral/tegak, dan pusat beban sedekat mungkin dengan pusat gravitasi tubuh.',
      videoUrl: '',
    },
  ],
}

const CLINICAL_CONTEXT_TAGS = [
  'Unit Gawat Darurat (IGD)',
  'Ruang Rawat Inap Penyakit Dalam',
  'Poliklinik Rawat Jalan',
  'Instalasi Bedah Sentral (IBS)',
  'Ruang Perawatan Intensif (ICU)',
  'Instalasi Farmasi Klinis',
  'Unit Maternal & Perinatal',
  'Unit Hemodialisis',
  'Laboratorium Klinik Terpadu',
  'Ruang Isolasi Terpadu',
]

export function getDefaultModuleQuestions(moduleId) {
  const core = CORE_QUESTIONS_BY_MODULE[moduleId] || CORE_QUESTIONS_BY_MODULE[1]
  const questions = []

  for (let i = 0; i < QUESTIONS_PER_MODULE; i++) {
    const template = core[i % core.length]
    const cycle = Math.floor(i / core.length)
    const contextTag = CLINICAL_CONTEXT_TAGS[cycle % CLINICAL_CONTEXT_TAGS.length]

    const questionText =
      cycle === 0
        ? template.question
        : `[Studi Kasus: ${contextTag}] ${template.question}`

    questions.push({
      id: `${moduleId}-q-${i + 1}`,
      number: i + 1,
      question: questionText,
      options: [...template.options],
      correctAnswer: template.correctAnswer,
      explanation: template.explanation,
      videoUrl: template.videoUrl || '',
    })
  }

  return questions
}
