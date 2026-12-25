export const STORAGE_KEY = 'medcert_exam_system_v1'
export const PASSING_SCORE = 70
export const QUESTIONS_PER_MODULE = 50
export const EXAM_DURATION_MINUTES = 60
export const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E']

export const MODULES = [
  {
    id: 1,
    code: 'MOD-01',
    title: 'Modul 1: Etika & Keselamatan Pasien',
    shortTitle: 'Etika & Keselamatan Pasien',
    description:
      'Penerapan 6 Sasaran Keselamatan Pasien (SKP), prinsip bioetika medis, informed consent, serta pelaporan insiden keselamatan pasien.',
    totalQuestions: QUESTIONS_PER_MODULE,
    durationMinutes: EXAM_DURATION_MINUTES,
    passingScore: PASSING_SCORE,
  },
  {
    id: 2,
    code: 'MOD-02',
    title: 'Modul 2: Pencegahan & Pengendalian Infeksi (PPI)',
    shortTitle: 'Pencegahan & Pengendalian Infeksi',
    description:
      'Kewaspadaan standar dan transmisi, 5 momen cuci tangan WHO, penggunaan APD yang tepat, serta pengelolaan limbah medis infeksius.',
    totalQuestions: QUESTIONS_PER_MODULE,
    durationMinutes: EXAM_DURATION_MINUTES,
    passingScore: PASSING_SCORE,
  },
  {
    id: 3,
    code: 'MOD-03',
    title: 'Modul 3: Bantuan Hidup Dasar (BHD)',
    shortTitle: 'Bantuan Hidup Dasar (BHD)',
    description:
      'Algoritma resusitasi jantung paru (RJP/CPR) berkualitas tinggi pada dewasa dan anak, penggunaan AED, serta penanganan sumbatan jalan napas.',
    totalQuestions: QUESTIONS_PER_MODULE,
    durationMinutes: EXAM_DURATION_MINUTES,
    passingScore: PASSING_SCORE,
  },
  {
    id: 4,
    code: 'MOD-04',
    title: 'Modul 4: Manajemen Rekam Medis & Komunikasi',
    shortTitle: 'Rekam Medis & Komunikasi Efektif',
    description:
      'Standar pendokumentasian rekam medis elektronik, kerahasiaan data pasien, serta teknik komunikasi efektif SBAR dan serah terima pasien.',
    totalQuestions: QUESTIONS_PER_MODULE,
    durationMinutes: EXAM_DURATION_MINUTES,
    passingScore: PASSING_SCORE,
  },
  {
    id: 5,
    code: 'MOD-05',
    title: 'Modul 5: K3 Rumah Sakit',
    shortTitle: 'K3 Rumah Sakit',
    description:
      'Keselamatan kerja tenaga kesehatan, manajemen bahan berbahaya dan beracun (B3), ergonomi kerja, serta tanggap darurat kebakaran (Code Red).',
    totalQuestions: QUESTIONS_PER_MODULE,
    durationMinutes: EXAM_DURATION_MINUTES,
    passingScore: PASSING_SCORE,
  },
]
