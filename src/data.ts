import { HouseOfWorship, ReligiousSchool, NewsItem, RegionStat, AdminActivity } from './types';

// Hotlinked High-Resolution Images from App Resource Guidelines
export const MAP_BACKGROUND = 'https://lh3.googleusercontent.com/aida-public/AB6AXuD41iA_p1VJqEHO71tHokGfIakPoEABwJoFwY0fKvXPbAJLQbiWnKm-R1CYbr2P3PdFETcgmJeYx8ofxhbmvEd7xrgvrV5rSi6PNJA7YGf6FdjeXfk_jfL9Csu1j-m-LT1rDE8KrS7XMwVBNcx1OrNmnC_ld7pU9VX-wQrv33-VSEpnK4LeOGZNaKWaRMx5aR8cMfiBljoYOhH9pHU5I5bZWX0OprWLQz3s9731KrxpCeB4HE9koxnAL4QfgltzuML30Fj_34BpSjzb';
export const HERO_IMAGE = 'https://images.unsplash.com/photo-1542856391-010fb87dcfed?auto=format&fit=crop&q=80&w=1600'; // Gorgeous premium Indonesian coastal / tropical landscape for expensive feel

export const WORSHIP_IMAGES = {
  istiqlal: 'https://images.unsplash.com/photo-1590076215667-8845b9688eac?auto=format&fit=crop&q=80&w=800', // Premium Mosque
  alAkbar: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&q=80&w=800', 
  katedral: 'https://images.unsplash.com/photo-1548625361-155deee2627d?auto=format&fit=crop&q=80&w=800', // Premium Cathedral
  besakih: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800', // Bali temple / Pura
  vihara: 'https://images.unsplash.com/photo-1563294375-45a7bb50ae1a?auto=format&fit=crop&q=80&w=800', // Chinese pagoda / shrine
  nommensen: 'https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&q=80&w=800', // Church
  klenteng: 'https://images.unsplash.com/photo-1609137144814-633002a2082b?auto=format&fit=crop&q=80&w=800'
};

export const NEWS_IMAGES = {
  hero: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=1200', // Meeting / workshop
  workshopCat: 'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&q=80&w=800',
  classroom: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800', // Classroom
  hall: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800', // Hall
  library: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=800', // Library
  workshopBig: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=800'
};

export const ADMIN_AVATARS = {
  global: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
  seAsian: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
  schools: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200'
};

// INITIAL HOUSES OF WORSHIP IN KABUPATEN KEPULAUAN SANGIHE
export const initialHousesOfWorship: HouseOfWorship[] = [
  {
    id: 'how-1',
    name: 'Masjid Agung Al-Muqqrabin Tahuna',
    type: 'Masjid',
    religion: 'Islam',
    address: 'Kelurahan Sawang Bendar, Kecamatan Tahuna, Kabupaten Kepulauan Sangihe',
    leader: 'H. Moh. Thalib Said, S.Ag.',
    contact: '0812-4456-1180',
    capacity: 1200,
    coordinates: { x: 45, y: 35, lat: 3.6128, lng: 125.4901 },
    image: WORSHIP_IMAGES.istiqlal,
    description: 'Masjid agung terbesar di pusat kota Tahuna, menjadi kiblat keagamaan Islam serta pusat kegiatan sosial kemasyarakatan di Kepulauan Sangihe.',
    establishedYear: 1965,
    status: 'Terverifikasi'
  },
  {
    id: 'how-2',
    name: 'Gereja GMIST Emmaus Tahuna',
    type: 'Gereja Kristen',
    religion: 'Kristen',
    address: 'Kelurahan Karatung, Kecamatan Tahuna, Kabupaten Kepulauan Sangihe',
    leader: 'Pdt. Patras Madonsa, M.Th.',
    contact: '0853-4011-2290',
    capacity: 1500,
    coordinates: { x: 48, y: 38, lat: 3.6115, lng: 125.4922 },
    image: WORSHIP_IMAGES.nommensen,
    description: 'Gereja Sinode GMIST (Gereja Masehi Injili di Sangihe Talaud) tertua yang bersejarah, melambangkan warisan iman Protestan yang kuat di bumi Sangihe.',
    establishedYear: 1913,
    status: 'Terverifikasi'
  },
  {
    id: 'how-3',
    name: 'Gereja Katolik Santo Yohanes Rasul Tahuna',
    type: 'Gereja Katolik',
    religion: 'Katolik',
    address: 'Kelurahan Apelawo, Kecamatan Tahuna, Kabupaten Kepulauan Sangihe',
    leader: 'Pastor Revi Tanod, Pr.',
    contact: '0811-432-887',
    capacity: 600,
    coordinates: { x: 42, y: 32, lat: 3.6087, lng: 125.4878 },
    image: WORSHIP_IMAGES.katedral,
    description: 'Pusat paroki Katolik di wilayah Sangihe, menghidangkan nuansa ibadah klasik dengan ornamen etnik Nusa Utara yang khidmat.',
    establishedYear: 1952,
    status: 'Terverifikasi'
  },
  {
    id: 'how-4',
    name: 'Pura Sriwijaya Penemu Sangihe',
    type: 'Pura',
    religion: 'Hindu',
    address: 'Desa Pokol, Kecamatan Tamako, Kabupaten Kepulauan Sangihe',
    leader: 'I Wayan Sudiartha, S.Pd.H.',
    contact: '0813-5561-9022',
    capacity: 250,
    coordinates: { x: 38, y: 68, lat: 3.4862, lng: 125.5015 },
    image: WORSHIP_IMAGES.besakih,
    description: 'Tempat peribadatan umat Hindu Dharma yang berada di perbukitan asri Tamako, melayani keluarga besar pendatang serta aparat sipil/militer nirlaba.',
    establishedYear: 1994,
    status: 'Terverifikasi'
  },
  {
    id: 'how-5',
    name: 'Vihara Buddha Dharma Mahena',
    type: 'Vihara',
    religion: 'Buddha',
    address: 'Kelurahan Mahena, Kecamatan Tahuna Barat, Kabupaten Kepulauan Sangihe',
    leader: 'Rudy Hartono (Suhu Xian Long)',
    contact: '0812-4521-9988',
    capacity: 180,
    coordinates: { x: 35, y: 28, lat: 3.6174, lng: 125.4841 },
    image: WORSHIP_IMAGES.vihara,
    description: 'Vihara tenang dengan pemandangan arah teluk Tahuna, didedikasikan untuk meditasi, bakti sosial kebaktian umat Buddha setempat.',
    establishedYear: 1988,
    status: 'Terverifikasi'
  },
  {
    id: 'how-6',
    name: 'Klenteng Seng Bo Bio Tahuna',
    type: 'Klenteng',
    religion: 'Khonghucu',
    address: 'Kawasan Pelabuhan Tua Kelurahan Tidore, Kecamatan Tahuna, Kabupaten Kepulauan Sangihe',
    leader: 'Tan Kok Liang',
    contact: '0852-9982-1542',
    capacity: 150,
    coordinates: { x: 46, y: 37, lat: 3.6139, lng: 125.4895 },
    image: WORSHIP_IMAGES.klenteng,
    description: 'Klenteng bersejarah di area pecinan pelabuhan tua Tahuna, mencatat harmonisasi budaya Tionghoa dengan kearifan lokal Sangihe selama ratusan tahun.',
    establishedYear: 1892,
    status: 'Terverifikasi'
  },
  {
    id: 'how-7',
    name: 'Masjid Jami Al-Syuhada Kendahe',
    type: 'Masjid',
    religion: 'Islam',
    address: 'Desa Kendahe Dua, Kecamatan Kendahe, Kabupaten Kepulauan Sangihe',
    leader: 'Imam Husen Alkatiri',
    contact: '0812-4425-9008',
    capacity: 500,
    coordinates: { x: 22, y: 15, lat: 3.6784, lng: 125.4411 },
    image: WORSHIP_IMAGES.alAkbar,
    description: 'Masjid bersejarah di pesisir utara Sangihe, menjadi pilar penyebaran syiar perdamaian dan toleransi aktif di Kecamatan Kendahe.',
    establishedYear: 1942,
    status: 'Terverifikasi'
  },
  {
    id: 'how-8',
    name: 'Gereja GMIST Jerusalem Kolongan',
    type: 'Gereja Kristen',
    religion: 'Kristen',
    address: 'Kelurahan Kolongan Beha, Kecamatan Tahuna Barat, Kabupaten Kepulauan Sangihe',
    leader: 'Pdt. Ny. J. Tampi-Tempone, S.Th.',
    contact: '0823-9912-3345',
    capacity: 800,
    coordinates: { x: 39, y: 44, lat: 3.5982, lng: 125.4965 },
    image: WORSHIP_IMAGES.nommensen,
    description: 'Gereja Kristen Protestan jemaat dinamis di wilayah Kolongan, menyelenggarakan pendidikan pemuda moderat dan program cinta lingkungan pantai.',
    establishedYear: 1948,
    status: 'Terverifikasi'
  }
];

// INITIAL EDUCATIONAL RELIGIOUS SCHOOLS IN KABUPATEN KEPULAUAN SANGIHE
export const initialSchools: ReligiousSchool[] = [
  {
    id: 'school-1',
    name: 'Madrasah Aliyah Negeri (MAN) Model 1 Kepulauan Sangihe',
    type: 'Madrasah',
    religion: 'Islam',
    address: 'Kelurahan Bungalang, Kecamatan Tahuna Barat, Kabupaten Kepulauan Sangihe',
    principal: 'Drs. H. Rasid Umar, M.Pd.I.',
    contact: '0812-4428-1990',
    accreditation: 'A',
    studentsCount: 380,
    teachersCount: 32,
    coordinates: { x: 33, y: 24, lat: 3.6160, lng: 125.4815 },
    image: NEWS_IMAGES.classroom,
    status: 'Aktif'
  },
  {
    id: 'school-2',
    name: 'SMA Kristen GMIST Tahuna',
    type: 'Sekolah Kristen',
    religion: 'Kristen',
    address: 'Kelurahan Karatung, Kecamatan Tahuna, Kabupaten Kepulauan Sangihe',
    principal: 'Meyke Hanghalangi, S.Pd., M.Si.',
    contact: '0852-4411-9210',
    accreditation: 'A',
    studentsCount: 620,
    teachersCount: 45,
    coordinates: { x: 52, y: 41, lat: 3.6125, lng: 125.4935 },
    image: NEWS_IMAGES.workshopBig,
    status: 'Aktif'
  },
  {
    id: 'school-3',
    name: 'SD Katolik Santa Maria Tahuna',
    type: 'Sekolah Katolik',
    religion: 'Katolik',
    address: 'Kelurahan Apelawo, Kecamatan Tahuna, Kabupaten Kepulauan Sangihe',
    principal: 'Suster Maria Goretti, TMM, S.Pd.',
    contact: '0813-5562-4112',
    accreditation: 'A',
    studentsCount: 220,
    teachersCount: 18,
    coordinates: { x: 41, y: 34, lat: 3.6094, lng: 125.4870 },
    image: NEWS_IMAGES.library,
    status: 'Aktif'
  },
  {
    id: 'school-4',
    name: 'MTs Al-Khairaat Tahuna',
    type: 'Madrasah',
    religion: 'Islam',
    address: 'Kelurahan Tidore, Kecamatan Tahuna, Kabupaten Kepulauan Sangihe',
    principal: 'Ustadz Jufri Al-Habsyi, S.HI.',
    contact: '0853-9988-1246',
    accreditation: 'B',
    studentsCount: 190,
    teachersCount: 14,
    coordinates: { x: 44, y: 38, lat: 3.6142, lng: 125.4885 },
    image: NEWS_IMAGES.hall,
    status: 'Aktif'
  },
  {
    id: 'school-5',
    name: 'Pasraman Widya Dharma Sangihe',
    type: 'Pasraman',
    religion: 'Hindu',
    address: 'Kawasan Komunitas Pokol, Kecamatan Tamako, Kabupaten Kepulauan Sangihe',
    principal: 'Ketut Widana, S.Ag.',
    contact: '0813-5612-4091',
    accreditation: 'B',
    studentsCount: 65,
    teachersCount: 6,
    coordinates: { x: 39, y: 70, lat: 3.4851, lng: 125.5030 },
    image: NEWS_IMAGES.classroom,
    status: 'Aktif'
  }
];

// REVELANT NEWS HIGHLIGHTS LINKED TO SANGIHE
export const initialNews: NewsItem[] = [
  {
    id: 'news-1',
    title: 'FKUB Sangihe Gelar Dialog Pemuda Lintas Agama Menjelang Pilkada Damai',
    summary: 'Forum Kerukunan Umat Beragama (FKUB) Kabupaten Kepulauan Sangihe menyelenggarakan workshop toleransi pemuda di gedung PGI Tahuna demi memelihara kerukunan primordial.',
    content: 'Pemerintah Kabupaten Kepulauan Sangihe melalui Forum Kerukunan Umat Beragama (FKUB) bersama Kementerian Agama menyelenggarakan Dialog Pemuda Lintas Agama bertajuk "Membangun Sinergi Generasi Millenial Nusa Utara untuk Harmoni Sangihe."\n\nPenjabat Bupati Kepulauan Sangihe dalam sambutan resminya menyampaikan apresiasi mendalam atas tingginya indeks toleransi yang selama ini dirawat oleh segenap denominasi GMIST, kelompok Muslim nusantara, Katolik, serta komunitas Konghucu pesisir Pelabuhan Tahuna.\n\nDialog ini membahas pentingnya menangkal berita bohong bertema SARA di media sosial serta berkomitmen tinggi menjaga netralitas rumah ibadah dari kampanye politik praktis.',
    category: 'Moderasi Beragama',
    date: '2026-06-09',
    author: 'Humas SIKETAGI Sangihe',
    image: NEWS_IMAGES.hero,
    views: 428
  },
  {
    id: 'news-2',
    title: 'MAN Model 1 Kepulauan Sangihe Luncurkan Kelas Digital Moderasi',
    summary: 'Program percontohan baru dari Kemenag Sangihe mengintegrasikan portal multimedia kebinekaan dalam kurikulum madrasah digital.',
    content: 'Guna mempercepat proses transformasi pendidikan karakter, MAN Model 1 Kepulauan Sangihe di Bungalang secara resmi meluncurkan fasilitas Laboratorium Smart Digital Keagamaan.\n\nFasilitas ini memuat platform "SIKETAGI" sebagai instrumen visualisasi peta keberagaman dan statistik untuk memahami sosio-keagamaan lokal secara empiris.\n\nKepala Sekolah mengungkapkan, "Anak-anak didik kami kini tidak hanya belajar teologi Islam, melainkan juga dibimbing untuk menghargai silsilah budaya nusa utara dan menguatkan toleransi aktif bersaudara dengan kaum Kristen."',
    category: 'Pendidikan',
    date: '2026-06-06',
    author: 'Direktorat Penmad Sangihe',
    image: NEWS_IMAGES.library,
    views: 295
  },
  {
    id: 'news-3',
    title: 'Pawai Budaya Tulude Sangihe Simbol Harmonisasi Adat dan Moderasi Keagamaan',
    summary: 'Upacara adat Tulude tahunan di Tahuna dihadiri oleh tokoh-tokoh denominasi agama dan adat Sangihe secara inklusif dan khidmat.',
    content: 'Upacara adat menyambut tahun baru tradisional "Tulude" di Kabupaten Kepulauan Sangihe kembali digelar megah di Lapangan Santiago Tahuna.\n\nAcara suci pemotongan Kue Tamo dipimpin oleh pemangku adat Al-Amin dan diselingi doa bergantian syahdu oleh Pendeta GMIST, Pastor Katolik, serta Imam Masjid Agung Tahuna.\n\n"Adat Sangihe mengajarkan koeksistensi tingkat tinggi. Tulude adalah wadah inklusif penyantun jiwa perdamaian nusa utara," terang sesepuh adat Kepulauan Sangihe.',
    category: 'Kegiatan',
    date: '2026-05-30',
    author: 'Redaksi Kebudayaan Sangihe',
    image: NEWS_IMAGES.hall,
    views: 512
  },
  {
    id: 'news-4',
    title: 'Kemenag Sangihe Umumkan Progres Bantuan Renovasi e-Sarpras Tahun 2026',
    summary: 'Anggaran e-bantuan hibah sarana prasarana rumah ibadah tersalurkan transparan di wilayah Kendahe, Tabukan Utara, dan Tamako.',
    content: 'Kantor Kementerian Agama Kabupaten Kepulauan Sangihe mengumumkan rilis data penyaluran e-Bantuan Sarpras tempat ibadah gelombang pertama.\n\nTercatat renovasi pagar GMIST Jerusalem Kolongan, perluasan serambi Masjid Jami Kendahe, dan penambahan pelataran Pura Tamako telah selesai 100% tanpa adanya potongan administrasi liar atau markup.\n\n"Masyarakat dapat memverifikasi status pembangunan dan memantau koordinat GPS langsung di peta digital SIKETAGI Sangihe," tutup Kepala Subbagian TU.',
    category: 'Pengumuman',
    date: '2026-05-15',
    author: 'Kemenag Sangihe Admin',
    image: NEWS_IMAGES.workshopBig,
    views: 310
  }
];

// SUB-DISTRICT STATISTICS (KECAMATAN) IN KABUPATEN KEPULAUAN SANGIHE
export const initialRegions: RegionStat[] = [
  { id: 'reg-1', region: 'Kecamatan Tahuna', mosques: 6, christianChurches: 24, catholicChurches: 4, hinduTemples: 0, buddhistTemples: 1, confucianTemples: 1, schools: 12, harmonyIndex: 94.6 },
  { id: 'reg-2', region: 'Kecamatan Tahuna Barat', mosques: 4, christianChurches: 18, catholicChurches: 1, hinduTemples: 0, buddhistTemples: 1, confucianTemples: 0, schools: 8, harmonyIndex: 93.2 },
  { id: 'reg-3', region: 'Kecamatan Tahuna Timur', mosques: 3, christianChurches: 22, catholicChurches: 2, hinduTemples: 0, buddhistTemples: 0, confucianTemples: 0, schools: 6, harmonyIndex: 95.1 },
  { id: 'reg-4', region: 'Kecamatan Tamako', mosques: 2, christianChurches: 28, catholicChurches: 2, hinduTemples: 1, buddhistTemples: 0, confucianTemples: 0, schools: 9, harmonyIndex: 92.8 },
  { id: 'reg-5', region: 'Kecamatan Tabukan Utara', mosques: 7, christianChurches: 20, catholicChurches: 3, hinduTemples: 0, buddhistTemples: 0, confucianTemples: 0, schools: 7, harmonyIndex: 94.1 },
  { id: 'reg-6', region: 'Kecamatan Kendahe', mosques: 8, christianChurches: 12, catholicChurches: 1, hinduTemples: 0, buddhistTemples: 0, confucianTemples: 0, schools: 5, harmonyIndex: 93.9 },
  { id: 'reg-7', region: 'Kecamatan Manganitu', mosques: 2, christianChurches: 26, catholicChurches: 2, hinduTemples: 0, buddhistTemples: 0, confucianTemples: 0, schools: 6, harmonyIndex: 95.4 },
  { id: 'reg-8', region: 'Kecamatan Tabukan Selatan', mosques: 5, christianChurches: 15, catholicChurches: 1, hinduTemples: 0, buddhistTemples: 0, confucianTemples: 0, schools: 4, harmonyIndex: 93.0 }
];

export const initialActivities: AdminActivity[] = [
  { id: 'act-1', type: 'system', target: 'system', message: 'Sistem basis data SIKETAGI Kepulauan Sangihe berhasil diinisialisasi.', time: '5 menit lalu', operator: 'Sistem Pusat' },
  { id: 'act-2', type: 'create', target: 'worship', message: 'Rumah Ibadah "Masjid Agung Al-Muqqrabin Tahuna" diunggah dengan titik GPS real.', time: '20 menit lalu', operator: 'Admin Sangihe' },
  { id: 'act-3', type: 'edit', target: 'worship', message: 'Gereja bersejarah "GMIST Emmaus Tahuna" diperbarui spesifikasinya.', time: '1 jam lalu', operator: 'Operator Kemenag' },
  { id: 'act-4', type: 'create', target: 'news', message: 'Publikasi dialog FKUB nusa utara diterbitkan.', time: '3 jam lalu', operator: 'Humas SIKETAGI' }
];

export const RELIGION_COLORS: Record<string, string> = {
  'Islam': '#0F766E', // Teal 700
  'Kristen': '#1D4ED8', // Blue 700
  'Katolik': '#4338CA', // Indigo 700
  'Hindu': '#C2410C', // Orange 700
  'Buddha': '#B45309', // Amber 700
  'Khonghucu': '#9F1239' // Rose 800
};
