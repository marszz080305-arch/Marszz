import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import { 
  Building2, 
  School, 
  Compass, 
  BarChart3, 
  FileText, 
  LogIn, 
  LogOut, 
  Settings, 
  Menu, 
  X, 
  Globe, 
  Sparkles, 
  Heart, 
  Flag, 
  BookOpen, 
  ShieldAlert,
  ChevronRight,
  Info,
  Sun,
  Moon
} from 'lucide-react';

import { Religion, HouseOfWorship, ReligiousSchool, NewsItem, RegionStat, AdminActivity } from './types';
import { 
  HERO_IMAGE,
  initialRegions
} from './data';

// Modular Child Tabs
import MapTab from './components/MapTab';
import StatsTab from './components/StatsTab';
import DirectoryTab from './components/DirectoryTab';
import NewsTab from './components/NewsTab';
import LoginTab from './components/LoginTab';
import AdminConsole from './components/AdminConsole';
import { api } from './api';

type MainTab = 'home' | 'map' | 'stats' | 'directory' | 'news' | 'login' | 'admin';

const TRANSLATIONS = {
  id: {
    home: "Beranda",
    map: "Peta Digital",
    stats: "Statistik",
    
    news: "Berita",
    login: "Masuk Operator",
    admin: "Konsol Admin",
    logout: "Keluar Sesi",
    subdistricts: "Kecamatan",
    activeOperator: "Super Administrator",
    language: "Bahasa",
    themeMode: "Tampilan",
    systemStatus: "Status Server & DB SIKETAGI",
    harmonyNusaUtara: "Satu Data Kerukunan Nusa Utara",
    exploreMap: "Jelajahi Peta Digital",
    exploreDirectory: "Daftar Direktori",
    worshipStat: "Rumah Ibadah Terdata",
    schoolStat: "Sekolah Keagamaan",
    indexStat: "Indeks Harmonis FKUB",
    newsStat: "Berita & Publikasi",
    foundationChar: "Landasan Karakter",
    unitedNation: "Umat Rukun, Bangsa Hebat",
    unitedDesc: "Kami mengusung platform koordinasi nirlaba guna mendekatkan data otentik kepada masyarakat demi memelihara kerukunan primordial.",
    visionPillar: "Visi Kebinekaan",
    missionPillar: "Misi Pendidikan Rakyat",
    coexistencePillar: "Pilar Koeksistensi",
    visionTitle: "Toleransi Inklusif Berlandaskan Pancasila",
    visionSub: "Mewujudkan Indonesia yang rukun, damai, dan inklusif di mana seluruh umat bergandengan tangan dengan saling menghargai keyakinan kultural primordial demi tegaknya sendi-sendi kebangsaan Pancasila dan Undang-Undang Dasar 1945.",
    missionTitle: "Penyamaan Derajat & Digitalisasi Pengajaran Keagamaan",
    missionSub1: "Mendorong standarisasi kurikulum bernuansa kearifan lokal di seluruh tingkatan madrasah, pasraman, sekolah teologia, dan dhammasekha nasional.",
    coexistenceTitle: "Harmonisasi Kearifan Lokal Nusa Utara Sangihe",
    coexistenceSub: "Melestarikan nilai luhur 'Senggighilang' (Saling Menyayangi, Saling Menjaga) dalam kehidupan bermasyarakat lintas teologi keagamaan.",
    easeOfAccess: "Kemudahan Akses",
    bentoTitle: "Bento Fitur Utama SIKETAGI Sangihe",
    bento1Title: "Spasial Pemetaan Digital",
    bento1Desc: "Navigasi titik lokasi rumah ibadah dan sebaran sekolah berbasis data koordinat riil.",
    bento2Title: "Statistik Umat & Grafik",
    bento2Desc: "Visualisasi diagram lingkaran penganut agama dan rasio kecukupan sarana per kecamatan.",
    bento3Title: "Moderasi Berita Kemenag",
    bento3Desc: "Rilis pers resmi seputar sinergi kerukunan antar umat beragama nusa utara.",
    bento4Title: "E-Sarpras Handal",
    bento4Desc: "Verifikasi sertifikat pendaftaran rumah ibadah mandiri yang transparan.",
    light: "Terang",
    dark: "Gelap",
    selayangPandang: "Selayang Pandang Pimpinan",
    selayangPandangTitle: "Sambutan Kepala Kantor Kemenag Kabupaten Kepulauan Sangihe",
    selayangPandangAuthor: "Bapak H. Irwan Musa, SE, M.Si",
    selayangPandangRole: "Kepala Kantor Kemenag Sangihe",
    selayangPandangText: "Syalom, Assalamu'alaikum Wr. Wb., Om Swastyastu, Namo Buddhaya, Salam Kebajikan.\n\nSelamat datang di SIKETAGI Sangihe (Sistem Informasi Keberagaman, Statistik & Peta Digital). Aplikasi ini digagas sebagai wujud integritas dan keterbukan layanan publik Kantor Kementerian Agama Kabupaten Kepulauan Sangihe.\n\nDalam dinamika wilayah perbatasan Nusa Utara, kerukunan umat beragama adalah fondasi kebangsaan yang tak ternilai harganya. Melalui pemetaan spasial digital terintegrasi ini, masyarakat kini dapat mengakses satu data terverifikasi mengenai sarana prasarana peribadatan dan lembaga keagamaan dengan transparan.\n\nMari kita terus erat merawat tali silaturahmi, memupuk toleransi, serta menjunjung tinggi 'Senggighilang'—saling menyayangi dan saling menjaga—demi Kabupaten Kepulauan Sangihe yang rukun, damai, dan sejahtera di beranda depan NKRI.",
    homeChartTitle: "Visualisasi & Distribusi Real-Time SIKETAGI Sangihe",
    homeChartSub: "Proporsi sebaran tempat ibadah dan sekolah keagamaan di Kabupaten Kepulauan Sangihe yang disinkronisasi langsung dari koordinat lapangan."
  },
  en: {
    home: "Home",
    map: "Digital Map",
    stats: "Statistics",
    directory: "Public Services",
    news: "News",
    login: "Operator Login",
    admin: "Admin Console",
    logout: "Logout",
    subdistricts: "Sub-districts",
    activeOperator: "Super Administrator",
    language: "Language",
    themeMode: "Theme",
    systemStatus: "SIKETAGI Server & DB Status",
    harmonyNusaUtara: "Nusa Utara Harmony Integrated Data",
    exploreMap: "Explore Digital Map",
    exploreDirectory: "Explore Directories",
    worshipStat: "Recorded Houses of Worship",
    schoolStat: "Religious Schools",
    indexStat: "FKUB Harmony Index",
    newsStat: "News & Publications",
    foundationChar: "Character Foundation",
    unitedNation: "Harmonious People, Great Nation",
    unitedDesc: "We bring a non-profit coordination platform to bring authentic data closer to citizens to maintain primordial harmony.",
    visionPillar: "Diversity Vision",
    missionPillar: "People Education Mission",
    coexistencePillar: "Coexistence Pillars",
    visionTitle: "Inclusive Tolerance Based on Pancasila",
    visionSub: "Realizing a harmonious, peaceful, and inclusive Indonesia where all communities go hand-in-hand to respect cultural-primordial beliefs for cementing Pancasila and the 1945 Constitution.",
    missionTitle: "Equal Education & Digitalization of Religious Teaching",
    missionSub1: "Encouraging the standardization of local wisdom-infused curricula at all levels of madrasah, pasraman, theological schools, and national dhammasekha.",
    coexistenceTitle: "Local Wisdom Harmony of Sangihe Nusa Utara",
    coexistenceSub: "Preserving the noble value of 'Senggighilang' (Mutual Love, Mutual Care) in inter-theological social life.",
    easeOfAccess: "Ease of Access",
    bentoTitle: "SIKETAGI Sangihe Key Bento Features",
    bento1Title: "Spatial Digital Mapping",
    bento1Desc: "Navigate location coordinates of places of worship and schools with real geographic data.",
    bento2Title: "Statistics & Charts",
    bento2Desc: "Visualization of religious demographics and facilities ratio per sub-district.",
    bento3Title: "Kemenag News Moderation",
    bento3Desc: "Official press releases regarding inter-religious harmony in Nusa Utara.",
    bento4Title: "Reliable E-Sarpras",
    bento4Desc: "Transparent verification of places of worship and infrastructure registrations.",
    light: "Light",
    dark: "Dark",
    selayangPandang: "Leadership Foreword",
    selayangPandangTitle: "Address by the Head of Kemenag Sangihe Islands Regency",
    selayangPandangAuthor: "Mr. H. Irwan Musa, SE, M.Si",
    selayangPandangRole: "Head of Kemenag Sangihe Office",
    selayangPandangText: "Shalom, Peace be upon you, Om Swastyastu, Namo Buddhaya, Greetings of Virtue.\n\nWelcome to SIKETAGI Sangihe (Information System of Diversity, Statistics & Digital Map). This platform is launched as a pledge of integrity and transparent public services of the Office of the Ministry of Religious Affairs in Sangihe Islands Regency.\n\nIn the border dynamics of Nusa Utara, inter-religious harmony stands as our most precious national pillar. Through this integrated spatial and statistical system, our citizens can access verified, transparent one-data on houses of worship and religious academies.\n\nLet us continue to nurture our warm relationships, foster high mutual respect, and safeguard the absolute local tenets of 'Senggighilang'—mutual love, mutual care—for a peaceful, progressive, and prosperous Sangihe Islands Regency.",
    homeChartTitle: "Real-Time Visualizations & Distribution",
    homeChartSub: "Dynamic statistics displaying places of worship and religious institutions of SIKETAGI Sangihe, synced straight from verified terrain points."
  }
};

export default function App() {
  // Localization & Theme display modes
  const [lang, setLang] = useState<'id' | 'en'>(() => {
    const saved = localStorage.getItem('siketagi_lang');
    return (saved === 'en' || saved === 'id') ? saved : 'id';
  });

  const [themeMode, setThemeMode] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('siketagi_theme');
    return (saved === 'dark' || saved === 'light') ? saved : 'light';
  });

  // Hero Live Media States from Admin Dashboard
  const [heroType, setHeroType] = useState<'video' | 'image'>(() => {
    const saved = localStorage.getItem('siketagi_hero_type');
    return (saved === 'image' || saved === 'video') ? saved : 'video';
  });

  const [heroUrl, setHeroUrl] = useState<string>(() => {
    const saved = localStorage.getItem('siketagi_hero_url');
    return saved || 'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-brazilian-coastline-40015-large.mp4';
  });

  const [heroOverlayId, setHeroOverlayId] = useState<string>(() => {
    const saved = localStorage.getItem('siketagi_hero_overlay_id');
    return saved || 'Sistem Informasi Keberagaman, Statistik & Peta Digital Sangihe';
  });

  const [heroOverlayEn, setHeroOverlayEn] = useState<string>(() => {
    const saved = localStorage.getItem('siketagi_hero_overlay_en');
    return saved || 'Information System of Diversity, Statistics & Digital Map of Sangihe';
  });

  const [heroSubId, setHeroSubId] = useState<string>(() => {
    const saved = localStorage.getItem('siketagi_hero_sub_id');
    return saved || 'Portal spasial Kabupaten Kepulauan Sangihe memetakan sebaran rumah ibadah (GMIST, Masjid, Katolik, dll), sekolah keagamaan, statistik kecamatan terintegrasi, serta pelaporan harmonisasi adat Tulude perbatasan.';
  });

  const [heroSubEn, setHeroSubEn] = useState<string>(() => {
    const saved = localStorage.getItem('siketagi_hero_sub_en');
    return saved || 'Spatial portal of Sangihe Islands Regency mapping the distribution of houses of worship, religious schools, integrated statistics, and Tulude border harmony reporting.';
  });

  const [leaderPhotoUrl, setLeaderPhotoUrl] = useState<string>(() => {
    const saved = localStorage.getItem('siketagi_leader_photo_url');
    return saved || '/src/assets/images/kepala_kemenag_sangihe_profile_1781119707891.png';
  });

  const [navbarLogoUrl, setNavbarLogoUrl] = useState<string>(() => {
    return localStorage.getItem('siketagi_navbar_logo_url') || "";
  });

  // Global States synced across panels
  const [worships, setWorships] = useState<HouseOfWorship[]>([]);
  const [schools, setSchools] = useState<ReligiousSchool[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [regions, setRegions] = useState<RegionStat[]>(initialRegions);
  const [activities, setActivities] = useState<AdminActivity[]>([]);
  const [databaseReady, setDatabaseReady] = useState(false);
  const [settingsLoaded, setSettingsLoaded] = useState(false);

  // Sync state modifications dynamically
  useEffect(() => {
    localStorage.setItem('siketagi_lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('siketagi_theme', themeMode);
    if (themeMode === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [themeMode]);

  useEffect(() => {
    localStorage.setItem('siketagi_hero_type', heroType);
    if (settingsLoaded) {
      api.saveSetting('hero_type', heroType).catch(error => {
        console.error('Gagal menyimpan tipe hero:', error);
      });
    }
  }, [heroType]);

  useEffect(() => {
    localStorage.setItem('siketagi_hero_url', heroUrl);
    if (settingsLoaded) {
      api.saveSetting('hero_url', heroUrl).catch(error => {
        console.error('Gagal menyimpan media hero:', error);
      });
    }
  }, [heroUrl]);

  useEffect(() => {
    localStorage.setItem('siketagi_hero_overlay_id', heroOverlayId);
    if (settingsLoaded) {
      api.saveSetting('hero_overlay_id', heroOverlayId).catch(error => {
        console.error('Gagal menyimpan judul hero ID:', error);
      });
    }
  }, [heroOverlayId]);

  useEffect(() => {
    localStorage.setItem('siketagi_hero_overlay_en', heroOverlayEn);
    if (settingsLoaded) {
      api.saveSetting('hero_overlay_en', heroOverlayEn).catch(error => {
        console.error('Gagal menyimpan judul hero EN:', error);
      });
    }
  }, [heroOverlayEn]);

  useEffect(() => {
    localStorage.setItem('siketagi_hero_sub_id', heroSubId);
    if (settingsLoaded) {
      api.saveSetting('hero_sub_id', heroSubId).catch(error => {
        console.error('Gagal menyimpan subjudul hero ID:', error);
      });
    }
  }, [heroSubId]);

  useEffect(() => {
    localStorage.setItem('siketagi_hero_sub_en', heroSubEn);
    if (settingsLoaded) {
      api.saveSetting('hero_sub_en', heroSubEn).catch(error => {
        console.error('Gagal menyimpan subjudul hero EN:', error);
      });
    }
  }, [heroSubEn]);

  useEffect(() => {
    localStorage.setItem('siketagi_leader_photo_url', leaderPhotoUrl);
    if (settingsLoaded) {
      api.saveSetting('leader_photo_url', leaderPhotoUrl).catch(error => {
        console.error('Gagal menyimpan foto pimpinan:', error);
      });
    }
  }, [leaderPhotoUrl]);

  useEffect(() => {
    localStorage.setItem('siketagi_navbar_logo_url', navbarLogoUrl);
    if (settingsLoaded) {
      api.saveSetting('navbar_logo_url', navbarLogoUrl).catch(error => {
        console.error('Gagal menyimpan logo navbar:', error);
      });
    }
  }, [navbarLogoUrl]);

  useEffect(() => {
    let isMounted = true;

    api.getAppData()
      .then(data => {
        if (!isMounted) return;
        setWorships(data.worships);
        setSchools(data.schools);
        setNews(data.news);
        setRegions(data.regions?.length ? data.regions : initialRegions);
        setActivities(data.activities);
        if (data.settings.hero_type === 'image' || data.settings.hero_type === 'video') {
          setHeroType(data.settings.hero_type);
        }
        if (data.settings.hero_url) setHeroUrl(data.settings.hero_url);
        if (data.settings.hero_overlay_id) setHeroOverlayId(data.settings.hero_overlay_id);
        if (data.settings.hero_overlay_en) setHeroOverlayEn(data.settings.hero_overlay_en);
        if (data.settings.hero_sub_id) setHeroSubId(data.settings.hero_sub_id);
        if (data.settings.hero_sub_en) setHeroSubEn(data.settings.hero_sub_en);
        if (data.settings.leader_photo_url) setLeaderPhotoUrl(data.settings.leader_photo_url);
        if (data.settings.navbar_logo_url) setNavbarLogoUrl(data.settings.navbar_logo_url);
        const currentSettings: Record<string, string> = {
          hero_type: heroType,
          hero_url: heroUrl,
          hero_overlay_id: heroOverlayId,
          hero_overlay_en: heroOverlayEn,
          hero_sub_id: heroSubId,
          hero_sub_en: heroSubEn,
          leader_photo_url: leaderPhotoUrl,
          navbar_logo_url: navbarLogoUrl,
        };

        Object.entries(currentSettings).forEach(([key, value]) => {
          if (!data.settings[key]) {
            api.saveSetting(key, value).catch(error => {
              console.error(`Gagal migrasi setting ${key} ke database:`, error);
            });
          }
        });
        setDatabaseReady(true);
        setSettingsLoaded(true);
      })
      .catch(error => {
        console.error('Gagal memuat data dari database:', error);
        setDatabaseReady(false);
        setSettingsLoaded(true);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Translate helper lookup shortcut
  const t = TRANSLATIONS[lang];

  // Live religion stats for clean home page visualizations
  const homeReligionStats = useMemo(() => {
    const counts: Record<Religion, number> = {
      'Islam': 0, 'Kristen': 0, 'Katolik': 0, 'Hindu': 0, 'Buddha': 0, 'Khonghucu': 0
    };
    worships.forEach(w => {
      if (counts[w.religion] !== undefined) {
        counts[w.religion]++;
      }
    });
    const total = worships.length;
    const colors: Record<Religion, string> = {
      'Islam': '#0f766e',    // teal-700
      'Kristen': '#2563eb',  // blue-600
      'Katolik': '#4338ca',  // indigo-700
      'Hindu': '#c2410c',    // orange-700
      'Buddha': '#b45309',   // amber-700
      'Khonghucu': '#9f1239' // rose-800
    };
    return Object.entries(counts).map(([name, value]) => ({
      name: name as Religion,
      value,
      percentage: total > 0 ? Math.round((value / total) * 100) : 0,
      color: colors[name as Religion] || '#64748b'
    }));
  }, [worships]);

  // Authentication & Navigation
  const [activeTab, setActiveTab] = useState<MainTab>('home');
  const [currentUser, setCurrentUser] = useState<string | null>(() => {
    return localStorage.getItem('siketagi_admin_user');
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Home Visi-Misi interactive tab
  const [visiMisiTab, setVisiMisiTab] = useState<'visi' | 'misi' | 'koeksistensi'>('visi');

  // Mutation handlers passed to AdminConsole
  const handleAddWorship = async (newW: HouseOfWorship) => {
    try {
      await api.saveWorship(newW);
      setWorships(prev => [newW, ...prev.filter(w => w.id !== newW.id)]);
    } catch (error) {
      alert(`Gagal menyimpan rumah ibadah ke database: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const handleUpdateWorship = async (updatedW: HouseOfWorship) => {
    try {
      await api.saveWorship(updatedW);
      setWorships(prev => prev.map(w => w.id === updatedW.id ? updatedW : w));
    } catch (error) {
      alert(`Gagal memperbarui rumah ibadah di database: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const handleDeleteWorship = async (id: string) => {
    try {
      await api.deleteWorship(id);
      setWorships(prev => prev.filter(w => w.id !== id));
    } catch (error) {
      alert(`Gagal menghapus rumah ibadah dari database: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const handleAddSchool = async (newS: ReligiousSchool) => {
    try {
      await api.saveSchool(newS);
      setSchools(prev => [newS, ...prev.filter(s => s.id !== newS.id)]);
    } catch (error) {
      alert(`Gagal menyimpan sekolah ke database: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const handleUpdateSchool = async (updatedS: ReligiousSchool) => {
    try {
      await api.saveSchool(updatedS);
      setSchools(prev => prev.map(s => s.id === updatedS.id ? updatedS : s));
    } catch (error) {
      alert(`Gagal memperbarui sekolah di database: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const handleDeleteSchool = async (id: string) => {
    try {
      await api.deleteSchool(id);
      setSchools(prev => prev.filter(s => s.id !== id));
    } catch (error) {
      alert(`Gagal menghapus sekolah dari database: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const handleAddNews = async (newN: NewsItem) => {
    try {
      await api.saveNews(newN);
      setNews(prev => [newN, ...prev.filter(n => n.id !== newN.id)]);
    } catch (error) {
      alert(`Gagal menyimpan berita ke database: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const handleUpdateNews = async (updatedN: NewsItem) => {
    try {
      await api.saveNews(updatedN);
      setNews(prev => prev.map(n => n.id === updatedN.id ? updatedN : n));
    } catch (error) {
      alert(`Gagal memperbarui berita di database: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const handleDeleteNews = async (id: string) => {
    try {
      await api.deleteNews(id);
      setNews(prev => prev.filter(n => n.id !== id));
    } catch (error) {
      alert(`Gagal menghapus berita dari database: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  // Log append handler
  const handleAddNewActivity = (message: string, type: 'create' | 'edit' | 'delete', target: 'worship' | 'school' | 'news') => {
    const freshAct: AdminActivity = {
      id: `act-${Date.now()}`,
      type,
      target,
      message,
      time: 'Barusan',
      operator: currentUser || 'Sistem'
    };
    setActivities(prev => [freshAct, ...prev]);
    api.saveActivity(freshAct).catch(error => {
      console.error('Gagal menyimpan aktivitas admin:', error);
    });
  };

  // Increment Read count on news click
  const handleReadNewsIncrement = (id: string) => {
    setNews(prev => prev.map(n => n.id === id ? { ...n, views: n.views + 1 } : n));
    api.readNews(id).catch(error => {
      console.error('Gagal memperbarui jumlah baca berita:', error);
    });
  };

  // Login callback
  const handleLoginSuccess = (role: string) => {
    localStorage.setItem('siketagi_admin_user', role);
    setCurrentUser(role);
    setActiveTab('admin');
  };

  // Logout callback
  const handleLogoutSuccess = () => {
    localStorage.removeItem('siketagi_admin_user');
    setCurrentUser(null);
    setActiveTab('home');
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 font-sans ${themeMode === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-[#f6f8fb] text-slate-800'}`}>
      {/* 1. Fully Colored Header Navigation Bar */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-800 text-white border-b border-slate-700/70 shadow-md shadow-slate-950/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          
          {/* Logo Brand */}
          <div 
            onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }} 
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center text-white font-bold shadow-md shadow-sky-500/10 group-hover:scale-105 transition-transform overflow-hidden">
              {navbarLogoUrl ? (
                <img src={navbarLogoUrl} alt="Logo SIKETAGI" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <Globe className="w-5.5 h-5.5 text-white" />
              )}
            </div>
            <div>
              <h1 className="text-sm font-display font-bold text-white leading-none flex items-center gap-1.5">
                SIKETAGI Sangihe
                <span className="text-3xs bg-sky-400 text-slate-950 font-black px-1.5 py-0.5 rounded-xs">KEMENAG</span>
              </h1>
              <p className="text-[9px] text-slate-300 font-medium tracking-wide mt-1 uppercase">
                {lang === 'id' ? 'Keberagaman, Statistik & Peta Digital' : 'Diversity, Statistics & Spatial Map'}
              </p>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 text-xs font-semibold">
            <button 
              id="nav-home"
              onClick={() => setActiveTab('home')}
              className={`px-3.5 py-2 rounded-lg cursor-pointer transition-colors duration-300 ${activeTab === 'home' ? 'bg-sky-400 text-slate-950 shadow-xs' : 'text-slate-300 hover:text-white hover:bg-white/10'}`}
            >
              {t.home}
            </button>
            <button 
              id="nav-map"
              onClick={() => setActiveTab('map')}
              className={`px-3.5 py-2 rounded-lg cursor-pointer transition-colors duration-300 ${activeTab === 'map' ? 'bg-sky-400 text-slate-950 shadow-xs' : 'text-slate-300 hover:text-white hover:bg-white/10'}`}
            >
              {t.map}
            </button>
            <button 
              id="nav-stats"
              onClick={() => setActiveTab('stats')}
              className={`px-3.5 py-2 rounded-lg cursor-pointer transition-colors duration-300 ${activeTab === 'stats' ? 'bg-sky-400 text-slate-950 shadow-xs' : 'text-slate-300 hover:text-white hover:bg-white/10'}`}
            >
              {t.stats}
            </button>
            <button 
              id="nav-directory"
              onClick={() => setActiveTab('directory')}
              className={`px-3.5 py-2 rounded-lg cursor-pointer transition-colors duration-300 ${activeTab === 'directory' ? 'bg-sky-400 text-slate-950 shadow-xs' : 'text-slate-300 hover:text-white hover:bg-white/10'}`}
            >
              {t.directory}
            </button>
            <button 
              id="nav-news"
              onClick={() => setActiveTab('news')}
              className={`px-3.5 py-2 rounded-lg cursor-pointer transition-colors duration-300 ${activeTab === 'news' ? 'bg-sky-400 text-slate-950 shadow-xs' : 'text-slate-300 hover:text-white hover:bg-white/10'}`}
            >
              {t.news}
            </button>
          </nav>

          {/* Admin, Language, and Theme Controls */}
          <div className="hidden md:flex items-center gap-2">
            {currentUser ? (
              <div className="flex items-center gap-2">
                <button
                  id="nav-admin"
                  onClick={() => setActiveTab('admin')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all ${
                    activeTab === 'admin' 
                      ? 'bg-sky-400 text-slate-950 shadow-xs' 
                      : 'border border-slate-600/70 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <Settings className="w-3.5 h-3.5" />
                  {t.admin}
                </button>
                <button
                  onClick={handleLogoutSuccess}
                  className="p-1.5 border border-slate-600 hover:bg-rose-600 hover:border-rose-700 text-slate-300 hover:text-white rounded-lg cursor-pointer transition-colors duration-300"
                  title={t.logout}
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                id="nav-login"
                onClick={() => setActiveTab('login')}
                className={`px-4 py-2 border border-slate-600/70 hover:bg-white/10 rounded-lg text-xs font-semibold text-slate-300 transition-colors duration-300 cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'login' ? 'bg-sky-400 text-slate-950 border-sky-400 hover:bg-sky-300' : ''
                }`}
              >
                <LogIn className="w-3.5 h-3.5 text-sky-300" />
                {t.login}
              </button>
            )}

            {/* Language Switcher and Toggle Theme Modes */}
            <div className="flex items-center gap-1 border-l border-slate-700/80 pl-3.5">
              {/* Language pill Switch */}
              <button 
                onClick={() => setLang(l => l === 'id' ? 'en' : 'id')}
                className="px-2 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-700/60 text-slate-200 hover:text-white rounded-lg cursor-pointer transition-all duration-300 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider"
                title="Ganti Bahasa (Change Language)"
              >
                <Globe className="w-3.5 h-3.5 text-sky-300" />
                <span>{lang}</span>
              </button>

              {/* Theme light/dark Mode switcher */}
              <button 
                onClick={() => setThemeMode(m => m === 'light' ? 'dark' : 'light')}
                className="p-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-700/60 text-slate-200 hover:text-white rounded-lg cursor-pointer transition-all duration-300"
                title={themeMode === 'light' ? 'Mode Gelap' : 'Mode Terang'}
              >
                {themeMode === 'light' ? (
                  <Moon className="w-3.5 h-3.5 text-indigo-300" />
                ) : (
                  <Sun className="w-3.5 h-3.5 text-sky-300" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile menu icon */}
          <button 
            onClick={() => setMobileMenuOpen(prev => !prev)}
            className="md:hidden p-1 rounded-lg text-slate-200 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu panel dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-950 border-t border-slate-800/70 py-4 space-y-1.5 px-4 font-semibold text-xs text-white flex flex-col shrink-0 transition-all duration-300">
            <button 
              onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }}
              className={`w-full text-left p-2.5 rounded-lg ${activeTab === 'home' ? 'bg-sky-400 text-slate-950 font-bold shadow-xs' : 'text-slate-300 hover:bg-white/5'}`}
            >
              {t.home}
            </button>
            <button 
              onClick={() => { setActiveTab('map'); setMobileMenuOpen(false); }}
              className={`w-full text-left p-2.5 rounded-lg ${activeTab === 'map' ? 'bg-sky-400 text-slate-950 font-bold shadow-xs' : 'text-slate-300 hover:bg-white/5'}`}
            >
              {t.map}
            </button>
            <button 
              onClick={() => { setActiveTab('stats'); setMobileMenuOpen(false); }}
              className={`w-full text-left p-2.5 rounded-lg ${activeTab === 'stats' ? 'bg-sky-400 text-slate-950 font-bold shadow-xs' : 'text-slate-300 hover:bg-white/5'}`}
            >
              {t.stats}
            </button>
            <button 
              onClick={() => { setActiveTab('directory'); setMobileMenuOpen(false); }}
              className={`w-full text-left p-2.5 rounded-lg ${activeTab === 'directory' ? 'bg-sky-400 text-slate-950 font-bold shadow-xs' : 'text-slate-300 hover:bg-white/5'}`}
            >
              {t.directory}
            </button>
            <button 
              onClick={() => { setActiveTab('news'); setMobileMenuOpen(false); }}
              className={`w-full text-left p-2.5 rounded-lg ${activeTab === 'news' ? 'bg-sky-400 text-slate-950 font-bold shadow-xs' : 'text-slate-300 hover:bg-white/5'}`}
            >
              {t.news}
            </button>

            {/* Mobile Switchers for Language & Screen Mode */}
            <div className="flex items-center gap-2 pt-2 border-t border-slate-800/40">
              <button 
                onClick={() => setLang(l => l === 'id' ? 'en' : 'id')}
                className="flex-1 py-1.5 bg-slate-900 border border-slate-700 text-slate-200 hover:text-white font-bold rounded-lg flex items-center justify-center gap-1.5 transition-all duration-300"
              >
                <Globe className="w-3.5 h-3.5 text-sky-300" />
                <span>Language: {lang.toUpperCase()}</span>
              </button>
              <button 
                onClick={() => setThemeMode(m => m === 'light' ? 'dark' : 'light')}
                className="p-1.5 py-2 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 hover:text-white flex-1 flex items-center justify-center gap-1.5 font-bold transition-all duration-300"
              >
                {themeMode === 'light' ? (
                  <>
                    <Moon className="w-3.5 h-3.5 text-indigo-300" />
                    <span>{t.light}</span>
                  </>
                ) : (
                  <>
                    <Sun className="w-3.5 h-3.5 text-sky-300" />
                    <span>{t.dark}</span>
                  </>
                )}
              </button>
            </div>
            
            {/* Operator trigger mobile list */}
            <div className="pt-2 border-t border-slate-800/40 flex flex-col gap-1.5">
              {currentUser ? (
                <>
                  <button 
                    onClick={() => { setActiveTab('admin'); setMobileMenuOpen(false); }}
                    className="w-full py-2 bg-sky-400 text-slate-950 font-bold rounded-lg text-center flex items-center justify-center gap-1 transition-all duration-300"
                  >
                    <Settings className="w-3.5 h-3.5" />
                    Buka {t.admin}
                  </button>
                  <button 
                    onClick={() => { handleLogoutSuccess(); setMobileMenuOpen(false); }}
                    className="w-full py-2 border border-slate-700 text-rose-300 rounded-lg text-center transition-all duration-300"
                  >
                    {t.logout}
                  </button>
                </>
              ) : (
                <button 
                  onClick={() => { setActiveTab('login'); setMobileMenuOpen(false); }}
                    className="w-full py-2 border border-slate-700 text-slate-200 rounded-lg text-center font-bold flex items-center justify-center gap-1.5 transition-all duration-300"
                  >
                  <LogIn className="w-3.5 h-3.5 text-sky-300" />
                  {t.login}
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* 1.5 EDGE-TO-EDGE FULL-SCREEN VIDEO / IMAGE HERO BANNER (Admin customisable) */}
      {activeTab === 'home' && (
        <section className="relative w-full h-[calc(100vh-70px)] min-h-[520px] flex items-center overflow-hidden bg-slate-950 text-white transition-all duration-700">
          {/* Overlay gradient layers for superb readability & deep cinematic feel */}
          <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-950/80 to-slate-700/25 z-10" />
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-slate-50 dark:from-slate-950 via-slate-50/40 dark:via-slate-950/40 to-transparent z-15 pointer-events-none" />
          
          {/* Background Media: Video or Direct Image */}
          {heroType === 'video' ? (
            <video
              key={heroUrl}
              src={heroUrl}
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-50 z-0 select-none pointer-events-none"
            />
          ) : (
            <img
              referrerPolicy="no-referrer"
              src={heroUrl}
              alt="Hero Backdrop Banner"
              className="absolute inset-0 w-full h-full object-cover opacity-45 z-0 select-none pointer-events-none"
            />
          )}

          {/* Core content overlaid text */}
          <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 flex flex-col justify-center h-full">
            <div className="max-w-2xl space-y-6">
              <span className="text-sky-200 text-3xs font-mono font-bold tracking-widest uppercase bg-white/10 px-2.5 py-1.5 rounded-lg border border-white/15 inline-flex items-center gap-1.5 shadow-sm backdrop-blur-sm">
                <Sparkles className="w-3.5 h-3.5 text-sky-300" />
                {t.harmonyNusaUtara}
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black leading-tight text-white tracking-tight drop-shadow-md">
                {lang === 'id' ? heroOverlayId : heroOverlayEn}
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-xl font-normal drop-shadow-sm">
                {lang === 'id' ? heroSubId : heroSubEn}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <button 
                  id="hero-btn-map"
                  onClick={() => setActiveTab('map')}
                className="px-5.5 py-3 bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold text-xs rounded-xl shadow-lg cursor-pointer transition-all duration-300 hover:-translate-y-0.5"
                >
                  {t.exploreMap}
                </button>

                <button 
                  id="hero-btn-directory"
                  onClick={() => setActiveTab('directory')}
                className="px-5.5 py-3 border border-white/30 hover:border-white bg-white/5 hover:bg-white/10 text-xs text-white font-bold rounded-xl transition-all duration-300 cursor-pointer backdrop-blur-xs"
                >
                  {t.exploreDirectory}
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2. Main Content container stage */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        
        {/* PUBLIC HOME TAB */}
        {activeTab === 'home' && (
          <motion.div 
            id="home-view" 
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="space-y-16 font-sans"
          >
            
            {/* Live Stats overview ticker floating and overlapping */}
            <section className="relative -mt-24 z-25 max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 px-4 sm:px-0">
              <motion.div 
                whileHover={{ y: -2, scale: 1.008 }}
                transition={{ duration: 0.35 }}
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl shadow-md p-5 flex items-center gap-3.5 transition-colors cursor-default"
              >
                <div className="w-10.5 h-10.5 rounded-lg bg-sky-50 dark:bg-slate-800 text-sky-700 dark:text-sky-300 flex items-center justify-center shrink-0">
                  <Building2 className="w-5.5 h-5.5" />
                </div>
                <div>
                  <div className="text-xl font-extrabold text-slate-900 dark:text-white font-display leading-none">{worships.length}</div>
                  <span className="text-[10px] text-slate-400 font-mono tracking-tight block uppercase mt-1">{t.worshipStat}</span>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ y: -2, scale: 1.008 }}
                transition={{ duration: 0.35 }}
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl shadow-md p-5 flex items-center gap-3.5 transition-colors cursor-default"
              >
                <div className="w-10.5 h-10.5 rounded-lg bg-indigo-50 dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 flex items-center justify-center shrink-0">
                  <School className="w-5.5 h-5.5" />
                </div>
                <div>
                  <div className="text-xl font-extrabold text-slate-900 dark:text-white font-display leading-none">{schools.length}</div>
                  <span className="text-[10px] text-slate-400 font-mono tracking-tight block uppercase mt-1">{t.schoolStat}</span>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ y: -2, scale: 1.008 }}
                transition={{ duration: 0.35 }}
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl shadow-md p-5 flex items-center gap-3.5 transition-colors cursor-default"
              >
                <div className="w-10.5 h-10.5 rounded-lg bg-amber-50 dark:bg-slate-800 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0">
                  <Heart className="w-5.5 h-5.5 animate-pulse" />
                </div>
                <div>
                  <div className="text-xl font-extrabold text-amber-700 dark:text-amber-300 font-display leading-none">85.1%</div>
                  <span className="text-[10px] text-slate-400 font-mono tracking-tight block uppercase mt-1">{t.indexStat}</span>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ y: -2, scale: 1.008 }}
                transition={{ duration: 0.35 }}
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl shadow-md p-5 flex items-center gap-3.5 transition-colors cursor-default"
              >
                <div className="w-10.5 h-10.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center shrink-0">
                  <FileText className="w-5.5 h-5.5" />
                </div>
                <div>
                  <div className="text-xl font-extrabold text-slate-900 dark:text-white font-display leading-none">{news.length}</div>
                  <span className="text-[10px] text-slate-400 font-mono tracking-tight block uppercase mt-1">{t.newsStat}</span>
                </div>
              </motion.div>
            </section>

            {/* Selayang Pandang Pimpinan / Chief Foreword Section */}
            <motion.section 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.65 }}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm flex flex-col md:flex-row items-center gap-10 transition-colors"
            >
              <div className="w-full md:w-1/3 shrink-0 flex flex-col items-center text-center">
                <div className="relative group p-1">
                  <div className="absolute inset-0 bg-gradient-to-tr from-sky-500 to-indigo-500 rounded-2xl blur-md opacity-18 group-hover:opacity-30 transition-opacity duration-500" />
                  <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-2xl overflow-hidden border-2 border-slate-100 dark:border-slate-800 shadow-inner">
                    <img
                      src={leaderPhotoUrl}
                      alt="Bapak H. Irwan Musa, SE, M.Si"
                      className="w-full h-full object-cover object-top transition-transform duration-900 group-hover:scale-102"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <h4 className="text-base sm:text-lg font-black text-slate-900 dark:text-white font-display mt-4 leading-tight">
                  H. Irwan Musa, SE, M.Si
                </h4>
                <div className="text-3xs text-sky-700 dark:text-sky-300 font-mono uppercase tracking-widest font-black mt-1 bg-sky-50 dark:bg-slate-800 px-2.5 py-0.5 rounded-full inline-block">
                  {lang === 'id' ? TRANSLATIONS.id.selayangPandangRole : TRANSLATIONS.en.selayangPandangRole}
                </div>
              </div>

              <div className="flex-1 space-y-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700/80 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider">
                  <Globe className="w-3.5 h-3.5 text-sky-500" />
                  {t.selayangPandang}
                </div>
                
                <h3 className="text-lg sm:text-xl font-display font-black text-slate-900 dark:text-white leading-tight">
                  {t.selayangPandangTitle}
                </h3>
                
                <div className="h-0.5 w-16 bg-gradient-to-r from-sky-500 to-indigo-500 rounded-full" />
                
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed italic whitespace-pre-line bg-slate-50 dark:bg-slate-950/40 p-4.5 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
                  "{lang === 'id' ? TRANSLATIONS.id.selayangPandangText : TRANSLATIONS.en.selayangPandangText}"
                </p>
                
                <div className="flex items-center gap-2 text-2xs text-slate-400 dark:text-slate-500 font-mono">
                  <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
                  <span>Senggighilang • Kepulauan Sangihe, Sulawesi Utara</span>
                </div>
              </div>
            </motion.section>

            {/* Live Chart Statistics on Landing Home (Clean & Animated Layout) */}
            <motion.section 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-3xs transition-colors"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-sky-700 dark:text-sky-300 text-3xs uppercase font-mono tracking-widest font-bold">
                    <BarChart3 className="w-3 h-3 text-sky-600" />
                    SIKETAGI Dynamic Analytics
                  </div>
                  <h3 className="text-base sm:text-lg md:text-xl font-display font-extrabold text-slate-900 dark:text-white mt-1">
                    {t.homeChartTitle}
                  </h3>
                  <p className="text-slate-400 dark:text-slate-450 text-xs mt-0.5">
                    {t.homeChartSub}
                  </p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-950/40 p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-3xs font-mono text-slate-500 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
                  <span>Real-time DB Sync Active</span>
                </div>
              </div>

              {/* Graphical representation grids */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                {/* 1. Progress Bar list showing distribution */}
                <div className="space-y-4">
                  {homeReligionStats.map((item, idx) => (
                    <div key={item.name} className="space-y-1.5 group select-none">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-xs" style={{ backgroundColor: item.color }} />
                          {item.name}
                        </span>
                        <span className="font-mono text-slate-400 dark:text-slate-450">
                          <strong className="text-slate-900 dark:text-white">{item.value}</strong> unit ({item.percentage}%)
                        </span>
                      </div>
                      
                      {/* Bar frame */}
                      <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full rounded-full"
                          style={{ backgroundColor: item.color }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.percentage}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: idx * 0.1, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* 2. Visual Circular SVG chart representation */}
                <div className="flex flex-col items-center justify-center p-4 bg-slate-50/40 dark:bg-slate-950/10 rounded-2xl border border-slate-100 dark:border-slate-850/50">
                  <div className="relative w-44 h-44 flex items-center justify-center">
                    {/* Ring background */}
                    <svg className="absolute w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="40" fill="transparent" stroke="currentColor" className="text-slate-100 dark:text-slate-800" strokeWidth="8" />
                      
                      {/* Interactive ring arcs */}
                      {(() => {
                        let totalCircumference = 2 * Math.PI * 40; // ~251.2
                        let currentOffset = 0;
                        return homeReligionStats.map((item) => {
                          const strokeDashArray = `${(item.value / worships.length) * totalCircumference} ${totalCircumference}`;
                          const strokeDashOffset = -currentOffset;
                          currentOffset += (item.value / worships.length) * totalCircumference;
                          return (
                            <motion.circle
                              key={item.name}
                              cx="50"
                              cy="50"
                              r="40"
                              fill="transparent"
                              stroke={item.color}
                              strokeWidth="8"
                              strokeDasharray={strokeDashArray}
                              initial={{ strokeDashoffset: totalCircumference }}
                              whileInView={{ strokeDashoffset: strokeDashOffset }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, ease: "easeOut" }}
                              strokeLinecap="round"
                            />
                          );
                        });
                      })()}
                    </svg>

                    <div className="text-center z-10 space-y-0.5">
                      <span className="text-4xs text-slate-400 font-mono tracking-widest uppercase block">Total Sarpras</span>
                      <strong className="text-2xl font-black text-slate-900 dark:text-white leading-none font-display">
                        {worships.length}
                      </strong>
                      <span className="text-4xs text-sky-700 dark:text-sky-300 font-mono block">Registered</span>
                    </div>
                  </div>

                  {/* Grid labels */}
                  <div className="grid grid-cols-3 gap-2 mt-5 text-[10px] w-full max-w-sm px-2">
                    {homeReligionStats.map(item => (
                      <div key={item.name} className="flex flex-col items-center justify-center p-1.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-150 dark:border-slate-800 shadow-3xs">
                        <span className="text-slate-400 text-3xs font-medium block truncate max-w-full">{item.name}</span>
                        <strong className="text-slate-900 dark:text-white text-2xs. mt-0.5 font-bold">{item.value}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Visi & Misi Interactive Tabs */}
            <motion.section 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-10 shadow-xs grid grid-cols-1 md:grid-cols-3 gap-8 transition-colors"
            >
              <div className="md:col-span-1 border-r border-slate-100 dark:border-slate-800 pr-0 md:pr-6 space-y-4">
                <div>
                  <span className="text-sky-700 dark:text-sky-300 text-3xs uppercase font-mono tracking-widest font-bold">{t.foundationChar}</span>
                  <h3 className="text-lg md:text-xl font-display font-bold text-slate-900 dark:text-white mt-1">{t.unitedNation}</h3>
                </div>
                
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
                  {t.unitedDesc}
                </p>

                {/* Sub-tab pills */}
                <div className="flex flex-col gap-1.5 text-xs font-semibold">
                  <button 
                    onClick={() => setVisiMisiTab('visi')}
                    className={`w-full text-left p-2.5 rounded-lg transition-all duration-300 cursor-pointer ${visiMisiTab === 'visi' ? 'bg-sky-50 dark:bg-slate-800 text-sky-800 dark:text-sky-300 font-bold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40'}`}
                  >
                    {t.visionPillar}
                  </button>
                  <button 
                    onClick={() => setVisiMisiTab('misi')}
                    className={`w-full text-left p-2.5 rounded-lg transition-all duration-300 cursor-pointer ${visiMisiTab === 'misi' ? 'bg-sky-50 dark:bg-slate-800 text-sky-800 dark:text-sky-300 font-bold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40'}`}
                  >
                    {t.missionPillar}
                  </button>
                  <button 
                    onClick={() => setVisiMisiTab('koeksistensi')}
                    className={`w-full text-left p-2.5 rounded-lg transition-all duration-300 cursor-pointer ${visiMisiTab === 'koeksistensi' ? 'bg-sky-50 dark:bg-slate-800 text-sky-800 dark:text-sky-300 font-bold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40'}`}
                  >
                    {t.coexistencePillar}
                  </button>
                </div>
              </div>

              <div className="md:col-span-2 flex flex-col justify-center text-xs lg:text-sm text-slate-600 dark:text-slate-350 leading-relaxed whitespace-pre-line space-y-4">
                {visiMisiTab === 'visi' && (
                  <div className="space-y-3 animate-in fade-in duration-200">
                    <span className="text-4xs text-slate-400 font-mono tracking-wider font-bold">Visi Utama</span>
                    <h4 className="font-bold text-slate-900 dark:text-white text-base font-display">{t.visionTitle}</h4>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {t.visionSub}
                    </p>
                    <div className="bg-slate-50 dark:bg-slate-950/50 p-2.5 text-3xs border border-slate-100 dark:border-slate-800 rounded-md text-sky-700 dark:text-sky-300 italic">
                      "Kita rukun bukan karena semua sama, melainkan karena kita bersama-sama menyayangi keragaman yang dititipkan Tuhan."
                    </div>
                  </div>
                )}

                {visiMisiTab === 'misi' && (
                  <div className="space-y-3 animate-in fade-in duration-200">
                    <span className="text-4xs text-slate-400 font-mono tracking-wider font-bold">Misi Utama</span>
                    <h4 className="font-bold text-slate-900 dark:text-white text-base font-display">{t.missionTitle}</h4>
                    <ul className="text-xs text-slate-500 dark:text-slate-400 space-y-2 leading-relaxed">
                      <li className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-600 mt-1.5 shrink-0" />
                        <span>{t.missionSub1}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-600 mt-1.5 shrink-0" />
                        <span>Menyediakan basis data GIS transparan untuk menyalurkan e-Bantuan sarana prasarana tempat ibadah secara jujur (anti-pemotongan liar).</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-600 mt-1.5 shrink-0" />
                        <span>Mempermudah masyarakat menilik legalitas resmi pendirian masjid atau gereja untuk mencegah friksi sosial di luar jalur hukum tertulis.</span>
                      </li>
                    </ul>
                  </div>
                )}

                {visiMisiTab === 'koeksistensi' && (
                  <div className="space-y-3 animate-in fade-in duration-200">
                    <span className="text-4xs text-slate-400 font-mono tracking-wider font-bold">Pilar Penting</span>
                    <h4 className="font-bold text-slate-900 dark:text-white text-base font-display">{t.coexistenceTitle}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-1">
                      {t.coexistenceSub}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-500 dark:text-slate-400 text-xs leading-normal">
                      <div className="p-2.5 bg-slate-50 dark:bg-slate-950/40 rounded-lg border border-slate-200 dark:border-slate-800">
                        <strong className="block text-slate-900 dark:text-white font-display">1. Komitmen Kebangsaan</strong>
                        Penerimaan Pancasila sebagai ideologi final yang tidak dapat dinegosiasikan lagi.
                      </div>
                      <div className="p-2.5 bg-slate-50 dark:bg-slate-950/40 rounded-lg border border-slate-200 dark:border-slate-800">
                        <strong className="block text-slate-900 dark:text-white font-display">2. Toleransi Aktif</strong>
                        Menghormati hak-hak sekte kepercayaan lain tanpa melepaskan keyakinan pribadi.
                      </div>
                      <div className="p-2.5 bg-slate-50 dark:bg-slate-950/40 rounded-lg border border-slate-200 dark:border-slate-800">
                        <strong className="block text-slate-900 dark:text-white font-display">3. Anti-Kekerasan</strong>
                        Menyelesaikan perselisihan tumpang-tindih kapling ibadah lewat konsiliasi & hukum perdata.
                      </div>
                      <div className="p-2.5 bg-slate-50 dark:bg-slate-950/40 rounded-lg border border-slate-200 dark:border-slate-800">
                        <strong className="block text-slate-900 dark:text-white font-display">4. Akomodatif Kultural</strong>
                        Menghargai tradisi adat istiadat nusantara selama tidak menciderai nilai mutlak ketuhanan.
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.section>

            {/* Core Features Bento grid */}
            <section className="space-y-6">
              <div className="text-center">
                <span className="text-sky-700 dark:text-sky-300 text-3xs uppercase font-mono tracking-widest font-bold">{t.easeOfAccess}</span>
                <h3 className="text-base sm:text-lg md:text-xl font-display font-bold text-slate-900 dark:text-white mt-0.5">{t.bentoTitle}</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <motion.div 
                  whileHover={{ scale: 1.01, y: -2 }}
                  onClick={() => setActiveTab('map')}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl p-5 hover:border-sky-500 dark:hover:border-sky-500 cursor-pointer shadow-3xs hover:shadow-xs transition-colors duration-300 text-slate-600 text-xs flex flex-col justify-between h-48 group"
                >
                  <div className="w-10 h-10 bg-sky-50 dark:bg-slate-800 rounded-lg flex items-center justify-center text-sky-700 dark:text-sky-300 group-hover:scale-105 transition-transform">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs. mb-1 flex items-center justify-between">{t.bento1Title} <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" /></h4>
                    <p className="text-slate-400 dark:text-slate-450 leading-normal text-2xs.">{t.bento1Desc}</p>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ scale: 1.01, y: -2 }}
                  onClick={() => setActiveTab('stats')}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl p-5 hover:border-indigo-500 dark:hover:border-indigo-500 cursor-pointer shadow-3xs hover:shadow-xs transition-colors duration-300 text-slate-600 text-xs flex flex-col justify-between h-48 group"
                >
                  <div className="w-10 h-10 bg-indigo-50 dark:bg-slate-800 rounded-lg flex items-center justify-center text-indigo-700 dark:text-indigo-300 group-hover:scale-105 transition-transform">
                    <BarChart3 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs. mb-1 flex items-center justify-between">{t.bento2Title} <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" /></h4>
                    <p className="text-slate-400 dark:text-slate-450 leading-normal text-2xs.">{t.bento2Desc}</p>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ scale: 1.01, y: -2 }}
                  onClick={() => setActiveTab('directory')}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl p-5 hover:border-amber-500 dark:hover:border-amber-500 cursor-pointer shadow-3xs hover:shadow-xs transition-colors duration-300 text-slate-600 text-xs flex flex-col justify-between h-48 group"
                >
                  <div className="w-10 h-10 bg-amber-50 dark:bg-slate-800 rounded-lg flex items-center justify-center text-amber-700 dark:text-amber-300 group-hover:scale-105 transition-transform">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs. mb-1 flex items-center justify-between">{t.bento3Title} <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" /></h4>
                    <p className="text-slate-400 dark:text-slate-450 leading-normal text-2xs.">{t.bento3Desc}</p>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ scale: 1.01, y: -2 }}
                  onClick={() => setActiveTab('news')}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl p-5 hover:border-slate-500 dark:hover:border-slate-500 cursor-pointer shadow-3xs hover:shadow-xs transition-colors duration-300 text-slate-600 text-xs flex flex-col justify-between h-48 group"
                >
                  <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-700 dark:text-slate-200 group-hover:scale-105 transition-transform">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs. mb-1 flex items-center justify-between">{t.bento4Title} <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" /></h4>
                    <p className="text-slate-400 dark:text-slate-450 leading-normal text-2xs.">{t.bento4Desc}</p>
                  </div>
                </motion.div>
              </div>
            </section>
          </motion.div>
        )}

        {/* PUBLIC MAPPING DETAILED LAYER TAB */}
        {activeTab === 'map' && (
          <MapTab worships={worships} schools={schools} />
        )}

        {/* PUBLIC STATISTICS DATA LAB TAB */}
        {activeTab === 'stats' && (
          <StatsTab worships={worships} schools={schools} regions={regions} />
        )}

        {/* PUBLIC DISCOVERY DIRECTORY TAB */}
        {activeTab === 'directory' && (
          <DirectoryTab worships={worships} schools={schools} />
        )}

        {/* PUBLIC NEWS REDACTION CENTER TAB */}
        {activeTab === 'news' && (
          <NewsTab news={news} onReadNews={handleReadNewsIncrement} />
        )}

        {/* PUBLIC OPERATORS REGISTER LOGIN TAB */}
        {activeTab === 'login' && (
          <LoginTab onLogin={handleLoginSuccess} />
        )}

        {/* PRIVATE OPERATOR WORKSPACE PANEL */}
        {activeTab === 'admin' && currentUser && (
          <AdminConsole 
            worships={worships}
            schools={schools}
            news={news}
            activities={activities}
            currentUser={currentUser}
            onLogout={handleLogoutSuccess}
            onAddWorship={handleAddWorship}
            onUpdateWorship={handleUpdateWorship}
            onDeleteWorship={handleDeleteWorship}
            onAddSchool={handleAddSchool}
            onUpdateSchool={handleUpdateSchool}
            onDeleteSchool={handleDeleteSchool}
            onAddNews={handleAddNews}
            onUpdateNews={handleUpdateNews}
            onDeleteNews={handleDeleteNews}
            onAddActivity={handleAddNewActivity}
            heroType={heroType}
            setHeroType={setHeroType}
            heroUrl={heroUrl}
            setHeroUrl={setHeroUrl}
            heroOverlayId={heroOverlayId}
            setHeroOverlayId={setHeroOverlayId}
            heroOverlayEn={heroOverlayEn}
            setHeroOverlayEn={setHeroOverlayEn}
            heroSubId={heroSubId}
            setHeroSubId={setHeroSubId}
            heroSubEn={heroSubEn}
            setHeroSubEn={setHeroSubEn}
            leaderPhotoUrl={leaderPhotoUrl}
            setLeaderPhotoUrl={setLeaderPhotoUrl}
            navbarLogoUrl={navbarLogoUrl}
            setNavbarLogoUrl={setNavbarLogoUrl}
          />
        )}
      </main>

      {/* 3. Global Decorative Clean Footer section */}
      <footer className="bg-slate-900 border-t border-slate-800 py-10 text-white mt-16 leading-relaxed shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 font-sans text-xs">
          
          {/* Logo brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center font-bold overflow-hidden">
                {navbarLogoUrl ? (
                  <img src={navbarLogoUrl} alt="Logo SIKETAGI" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                ) : (
                  <Globe className="w-4.5 h-4.5 text-white" />
                )}
              </div>
              <h2 className="font-display font-bold text-sm text-white">SIKETAGI Sangihe</h2>
            </div>
            <p className="text-slate-400 text-3xs leading-relaxed">
              Sistem Informasi Keberagaman, Statistik & Peta Digital Kabupaten Kepulauan Sangihe. Berkomitmen pada transparansi data sarpras dan harmonisasi kerukunan perbatasan nusa utara.
            </p>
          </div>

          {/* Quick Shortcuts */}
          <div className="space-y-2">
            <h4 className="font-semibold text-slate-300 font-display">Tautan Navigasi</h4>
            <div className="flex flex-col gap-1.5 text-slate-400 text-3xs">
              <button onClick={() => setActiveTab('home')} className="hover:text-white text-left cursor-pointer">Laman Beranda Utama</button>
              <button onClick={() => setActiveTab('map')} className="hover:text-white text-left cursor-pointer">Peta Digital Sebaran</button>
              <button onClick={() => setActiveTab('stats')} className="hover:text-white text-left cursor-pointer">Statistik Keagamaan Sangihe</button>
              <button onClick={() => setActiveTab('directory')} className="hover:text-white text-left cursor-pointer">Direktori Layanan Legalitas</button>
            </div>
          </div>

          {/* Ministry info and legal notes */}
          <div className="space-y-2 col-span-1 md:col-span-2">
            <h4 className="font-semibold text-slate-300 font-display">Hubungi Konsultasi & Pengaduan</h4>
            <div className="text-slate-400 space-y-1.5 text-3xs leading-relaxed">
              <p>Kantor Kementerian Agama Kabupaten Kepulauan Sangihe • Sulawesi Utara</p>
              <p>Jl. Jenderal Sudirman No. 12, Kelurahan Sawang Bendar, Kecamatan Tahuna, Kabupaten Kepulauan Sangihe, Sulawesi Utara</p>
              <p className="text-sky-300">Hub Pengaduan SIKETAGI: <b>(0431) 880-123</b> (Layanan Bebas Pulsa Kemenag Sangihe)</p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-800 pt-6 mt-8 flex flex-col sm:flex-row items-center justify-between text-4xs text-slate-500 font-mono">
          <p>© 2026 SIKETAGI Sangihe • Sistem Informasi Keberagaman, Statistik & Peta Digital • Kantor Kemenag Kabupaten Kepulauan Sangihe.</p>
          <p className="mt-2 sm:mt-0">Didesain dengan Standard Aksesibilitas Tinggi • Operational Layer 3000</p>
        </div>
      </footer>
    </div>
  );
}
