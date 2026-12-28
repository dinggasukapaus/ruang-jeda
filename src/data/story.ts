export type Pose =
  | 'calm'
  | 'overwhelmed'
  | 'warm'
  | 'breath'
  | 'tense'
  | 'relieved'
  | 'nodd'
  | 'wave';

export interface Verse {
  id: string;
  surah: number;
  ayah: number;
  ayahTo?: number;
  label: string;
  arabic: string;
  translation: string;
  url: string;
}

export interface Act {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  pose: Pose;
  side: 'left' | 'right';
  verses?: Verse[];
  pullQuote?: string;
}

export interface ScenarioOption {
  id: 'A' | 'B';
  tag: string;
  response: string;
  impact: string;
  pose: 'tense' | 'relieved';
}

export interface Scenario {
  id: string;
  title: string;
  setting: string;
  context: string;
  options: [ScenarioOption, ScenarioOption];
  verse: Verse;
  reflection: string;
}

export interface Commitment {
  id: string;
  text: string;
  hint: string;
}

export function kemenagUrl(surah: number, ayah: number, ayahTo?: number): string {
  const to = ayahTo ?? ayah;
  return `https://quran.kemenag.go.id/quran/per-ayat/surah/${surah}?from=${ayah}&to=${to}`;
}

const verses = {
  qalam4: {
    id: 'qalam-4',
    surah: 68,
    ayah: 4,
    label: 'QS. Al-Qalam [68]: 4',
    arabic: 'وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ',
    translation: 'Dan sesungguhnya engkau (Muhammad) benar-benar berbudi pekerti yang agung.',
    url: kemenagUrl(68, 4),
  },
  imran159: {
    id: 'imran-159',
    surah: 3,
    ayah: 159,
    label: "QS. Ali 'Imran [3]: 159",
    arabic:
      'فَبِمَا رَحْمَةٍ مِّنَ اللَّهِ لِنتَ لَهُمْ ۚ وَلَوْ كُنْتَ فَظًّا غَلِيظَ الْقَلْبِ لَانفَضُّوا مِنْ حَوْلِكَ ۖ فَاعْفُ عَنْهُمْ وَاسْتَغْفِرْ لَهُمْ وَشَاوِرْهُمْ فِي الْأَمْرِ ۖ فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى اللَّهِ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُتَوَكِّلِينَ',
    translation:
      'Maka dengan rahmat Allah engkau (Muhammad) berlaku lemah lembut terhadap mereka. Sekiranya engkau bersikap keras dan berhati kasar, tentulah mereka menjauhkan diri dari sekitarmu. Karena itu maafkanlah mereka dan mohonkanlah ampunan untuk mereka, dan bermusyawarahlah dengan mereka dalam urusan itu. Kemudian apabila engkau telah membulatkan tekad, maka bertawakallah kepada Allah. Sungguh, Allah mencintai orang yang bertawakal.',
    url: kemenagUrl(3, 159),
  },
  baqarah153: {
    id: 'baqarah-153',
    surah: 2,
    ayah: 153,
    label: 'QS. Al-Baqarah [2]: 153',
    arabic:
      'يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ',
    translation:
      'Wahai orang-orang yang beriman! Mohonlah pertolongan (kepada Allah) dengan sabar dan salat. Sungguh, Allah beserta orang-orang yang sabar.',
    url: kemenagUrl(2, 153),
  },
  baqarah155: {
    id: 'baqarah-155-156',
    surah: 2,
    ayah: 155,
    ayahTo: 156,
    label: 'QS. Al-Baqarah [2]: 155–156',
    arabic:
      'وَلَنَبْلُوَنَّكُمْ بِشَيْءٍ مِّنَ الْخَوْفِ وَالْجُوعِ وَنَقْصٍ مِّنَ الْأَمْوَالِ وَالْأَنفُسِ وَالثَّمَرَاتِ ۗ وَبَشِّرِ الصَّابِرِينَ ۝ الَّذِينَ إِذَا أَصَابَتْهُم مُّصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ',
    translation:
      'Dan sungguh, Kami akan menguji kamu dengan sedikit ketakutan, kelaparan, kekurangan harta, jiwa, dan buah-buahan. Dan sampaikanlah kabar gembira kepada orang-orang yang sabar: (yaitu) orang-orang yang apabila ditimpa musibah, mereka mengucapkan: “Innā lillāhi wa innā ilaihi rāji‘ūn” (Sesungguhnya kami milik Allah dan kepada-Nyalah kami kembali).',
    url: kemenagUrl(2, 155, 156),
  },
  imran200: {
    id: 'imran-200',
    surah: 3,
    ayah: 200,
    label: "QS. Ali 'Imran [3]: 200",
    arabic:
      'يَا أَيُّهَا الَّذِينَ آمَنُوا اصْبِرُوا وَصَابِرُوا وَرَابِطُوا وَاتَّقُوا اللَّهَ لَعَلَّكُمْ تُفْلِحُونَ',
    translation:
      'Wahai orang-orang yang beriman! Bersabarlah kamu dan kuatkanlah kesabaranmu dan tetaplah bersiap siaga dan bertakwalah kepada Allah agar kamu beruntung.',
    url: kemenagUrl(3, 200),
  },
} satisfies Record<string, Verse>;

export type VerseKey = keyof typeof verses;
export const verseList: Record<VerseKey, Verse> = verses;

export const hero = {
  eyebrow: 'Kajian · Klinik Rawat Inap dr. M. Suherman',
  title: 'Tenang Saat Ruang Tunggu Penuh',
  themeLabel: 'Tema Kajian',
  theme:
    'Pentingnya Memiliki Akhlak Mulia serta Menerapkan Sifat Sabar',
  intro:
    'Tiga menit untuk berhenti sejenak, menyimak kembali akhlak mulia dan sabar — bukan sebagai teori, melainkan cara kita berdiri di tengah hari yang sibuk di ruang layanan.',
  cta: 'Mulai Refleksi',
  readingTime: '3–4 menit',
};

export const acts: Act[] = [
  {
    id: 'act-1',
    number: '01',
    eyebrow: 'Babak Pertama',
    title: 'Di Balik Antrean & Layar',
    paragraphs: [
      'Pagi dimulai sebelum pintu dibuka. Kursi ruang tunggu penuh, telepon berdering bergantian, ada keluarga yang menanyakan kabar setiap beberapa menit, dan sistem yang tak selalu secepat harapan kita.',
      'Di balik meja, tenaga kerja, staf front-office, hingga tim IT menahan ritme yang sama: harus cepat, harus tepat, dan sering kali harus tetap tersenyum saat energi sudah menipis. Tekanan itu nyata, dan tidak terpisah dari kualitas iman kita.',
      'Kajian ini tidak datang untuk menambah beban. Ia mengajak kita melihat kembali satu hal yang paling mudah hilang saat hari terasa padat: cara kita memperlakukan orang di hadapan kita.',
    ],
    pose: 'overwhelmed',
    side: 'right',
    pullQuote: 'Sibuk bukan alasan untuk kehilangan kelembutan.',
  },
  {
    id: 'act-2',
    number: '02',
    eyebrow: 'Babak Kedua',
    title: 'Adab yang Bertahan',
    paragraphs: [
      'Akhlak mulia bukan sekadar keramahtamahan saat suasana tenang. Ia diuji justru ketika antrean panjang, ketika kata-kata mulai meninggi, ketika tidak ada yang melihat cara kita menahan diri.',
      'Al-Qur’an mengingatkan bahwa kelembutan adalah sifat yang dijunjung tinggi, dan bahwa sikap keras berhati kasar membuat orang menjauh. Di ruang layanan, kelembutan bukan formalitas: ia adalah standar profesional yang menjaga kepercayaan pasien dan martabat tim.',
      'Sebuah kalimat yang dipilih dengan saksama, kontak mata yang tidak tergesa, dan nada suara yang tidak ikut meninggi sering kali melakukan lebih dari sekadar menyelesaikan antrean.',
    ],
    pose: 'warm',
    side: 'left',
    verses: [verses.qalam4, verses.imran159],
  },
  {
    id: 'act-3',
    number: '03',
    eyebrow: 'Babak Ketiga',
    title: 'Sabar sebagai Jeda',
    paragraphs: [
      'Sabar kerap disalahartikan sebagai diam dan pasrah. Padahal sabar adalah daya tahan yang aktif: tetap memilih yang benar saat emosi mengajak kita berbuat sebaliknya, tetap menyelesaikan tugas meski hasilnya belum segera terlihat.',
      'Ada jeda kecil yang bisa kita ambil kapan saja: tarik napas empat detik, hembuskan perlahan, lalu kembali menjawab dengan kepala yang lebih jernih. Jeda itu bukan pelarian dari masalah — ia memberi ruang agar respons kita tidak dikendalikan oleh tekanan sesaat.',
      'Dan ketika ujian datang berlapis, kami diingatkan bahwa Allah beserta orang-orang yang sabar, serta kabar gembira disampaikan kepada mereka yang mampu kembali kepada-Nya di tengah cobaan.',
    ],
    pose: 'breath',
    side: 'right',
    verses: [verses.baqarah153, verses.baqarah155],
    pullQuote: 'Sabar bukan menahan diri sampai pecah, melainkan memberi ruang untuk memilih dengan bijak.',
  },
];

export const scenariosTitle = {
  number: '04',
  eyebrow: 'Babak Keempat',
  title: '3 Skenario Mikro',
  description:
    'Bayangkan tiga momen yang akrab di ruang layanan. Pilih respons yang paling mungkin Anda lakukan, lalu lihat dampak relasionalnya.',
  instruction: 'Pilih satu respons untuk membuka dampak dan ayat pengingat.',
  pose: 'calm',
} as const;

export const scenarios: Scenario[] = [
  {
    id: 'scenario-1',
    title: 'Pasien / Keluarga Mulai Meninggi',
    setting: 'Ruang Tunggu · Jam Sibuk',
    context:
      'Antrean ruang tunggu padat, keluarga pasien mengeluh dengan nada tinggi soal lamanya waktu tunggu.',
    options: [
      {
        id: 'A',
        tag: 'Reaktif',
        response: '“Mohon sabar ya, Bu, di sini semua juga antre!”',
        impact: 'Eskalasi emosi, pasien merasa disalahkan.',
        pose: 'tense',
      },
      {
        id: 'B',
        tag: 'Berakhlak & Sabar',
        response:
          'Tarik napas 4 detik, dengarkan tanpa memotong, akui ketidaknyamanan, lalu beri estimasi waktu jelas.',
        impact: 'Nada suara turun, kepercayaan tetap terjaga.',
        pose: 'relieved',
      },
    ],
    verse: verses.imran159,
    reflection: 'Kelembutan hati mempertahankan hubungan, bahkan saat informasi harus disampaikan dengan tegas.',
  },
  {
    id: 'scenario-2',
    title: 'Rekan Kerja Terlambat Serah Terima Shift',
    setting: 'Serah Terima · Akhir Shift',
    context:
      'Shift Anda sudah hampir selesai, namun rekan pengganti terlambat 20 menit tanpa kabar jelas.',
    options: [
      {
        id: 'A',
        tag: 'Sinis',
        response: 'Sindir di grup WhatsApp atau pergi begitu saja tanpa briefing.',
        impact: 'Miskomunikasi data pasien & retaknya kekompakan tim.',
        pose: 'tense',
      },
      {
        id: 'B',
        tag: 'Dewasa & Terukur',
        response:
          'Pastikan serah terima inti tetap rapi, lalu konfirmasi pribadi dengan tenang setelah situasi kondusif.',
        impact: 'Keselamatan pasien terjaga, rekan lebih terbuka.',
        pose: 'relieved',
      },
    ],
    verse: verses.imran200,
    reflection: 'Ṣābirū — saling menguatkan dalam kesabaran, agar keselamatan pasien tidak menjadi korban ketegangan tim.',
  },
  {
    id: 'scenario-3',
    title: 'Sistem / Bridging Mendadak Bermasalah',
    setting: 'Meja Layanan · Pagi Hari',
    context:
      'Saat jam sibuk pagi, koneksi bridging atau aplikasi mendadak melambat dan keluhan berdatangan dari beberapa meja.',
    options: [
      {
        id: 'A',
        tag: 'Panik',
        response: 'Terburu-buru menyalahkan vendor/tim lain dan bekerja tanpa urutan prioritas.',
        impact: 'Risiko salah input atau konfigurasi makin besar.',
        pose: 'tense',
      },
      {
        id: 'B',
        tag: 'Tenang & Bertahap',
        response:
          'Jeda sejenak, isolasi masalah utama, komunikasikan estimasi transparan, lalu eksekusi perbaikan satu per satu.',
        impact: 'Masalah lebih cepat terurai, suasana kerja tetap terkendali.',
        pose: 'relieved',
      },
    ],
    verse: verses.baqarah153,
    reflection: 'Memohon pertolongan dengan sabar dan salat berjalan berdampingan dengan langkah kerja yang teratur.',
  },
];

export const commitmentsTitle = {
  number: '05',
  eyebrow: 'Babak Kelima',
  title: 'Komitmen Shift Hari Ini',
  description:
    'Tiga kebiasaan kecil yang bisa dibawa pulang ke meja kerja. Centang yang ingin Anda jalani hari ini — progres tersimpan di perangkat ini.',
  pose: 'nodd',
} as const;

export const commitments: Commitment[] = [
  {
    id: 'jeda-4-detik',
    text: 'Ambil jeda 4 detik sebelum menjawab keluhan',
    hint: 'Napas lebih dulu, kata-kata kemudian.',
  },
  {
    id: 'sapa-lembut',
    text: 'Sapa setiap pasien atau keluarga dengan satu kalimat lembut',
    hint: 'Kelembutan yang terasa, bukan sekadar sopan santun.',
  },
  {
    id: 'serah-terima-rapi',
    text: 'Jaga serah terima shift tetap rapi meski situasi tergesa',
    hint: 'Keselamatan pasien dimulai dari komunikasi tim.',
  },
];

export const closing = {
  eyebrow: 'Penutup',
  title: 'Semoga Kita Menjadi Ruang Jeda Satu Sama Lain',
  doa:
    'Ya Allah, jadikanlah akhlak kami lembut dalam tindakan, sabar dalam ujian, dan jernih dalam setiap pelayanan. Ampunilah kelalaian kami dan kuatkanlah niat kami untuk kebaikan. Āmīn.',
  verse: verses.qalam4,
  resourceLabel: 'Periksa rujukan ayat di Qur’an Kemenag',
  resourceUrl: 'https://quran.kemenag.go.id/',
  pose: 'wave' as Pose,
};
