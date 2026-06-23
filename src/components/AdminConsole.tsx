import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { 
  Building2, 
  School, 
  FileText, 
  Plus, 
  Edit, 
  Trash2, 
  Search, 
  Filter, 
  LogOut, 
  User, 
  CheckCircle,
  Activity, 
  Clock, 
  Upload, 
  Grid, 
  X,
  PlusCircle, 
  Sliders,
  Sparkles,
  Info,
  Globe
} from 'lucide-react';
import { HouseOfWorship, ReligiousSchool, NewsItem, AdminActivity, Religion, WorshipMember } from '../types';
import { ADMIN_AVATARS, RELIGION_COLORS } from '../data';
import L from 'leaflet';

interface AdminConsoleProps {
  worships: HouseOfWorship[];
  schools: ReligiousSchool[];
  news: NewsItem[];
  activities: AdminActivity[];
  currentUser: string;
  onLogout: () => void;
  // State mutations
  onAddWorship: (w: HouseOfWorship) => void;
  onUpdateWorship: (w: HouseOfWorship) => void;
  onDeleteWorship: (id: string) => void;
  onAddSchool: (s: ReligiousSchool) => void;
  onUpdateSchool: (s: ReligiousSchool) => void;
  onDeleteSchool: (id: string) => void;
  onAddNews: (n: NewsItem) => void;
  onUpdateNews: (n: NewsItem) => void;
  onDeleteNews: (id: string) => void;
  // Logs helper
  onAddActivity: (message: string, type: 'create' | 'edit' | 'delete', target: 'worship' | 'school' | 'news') => void;
  // Hero Live Media settings
  heroType: 'video' | 'image';
  setHeroType: (t: 'video' | 'image') => void;
  heroUrl: string;
  setHeroUrl: (u: string) => void;
  heroOverlayId: string;
  setHeroOverlayId: (t: string) => void;
  heroOverlayEn: string;
  setHeroOverlayEn: (t: string) => void;
  heroSubId: string;
  setHeroSubId: (t: string) => void;
  heroSubEn: string;
  setHeroSubEn: (t: string) => void;
  leaderPhotoUrl: string;
  setLeaderPhotoUrl: (u: string) => void;
  navbarLogoUrl: string;
  setNavbarLogoUrl: (u: string) => void;
}

// INTERACTIVE REUSABLE LEAFLET MAP COORDINATE PICKER WITH SATELITTE CAPABILITY
interface CoordinatePickerMapProps {
  lat: number;
  lng: number;
  onChange: (lat: number, lng: number) => void;
}

function CoordinatePickerMap({ lat, lng, onChange }: CoordinatePickerMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const [mapMode, setMapMode] = useState<'light' | 'satellite'>('light');

  useEffect(() => {
    if (!containerRef.current) return;

    // Center Map on selected or Sangihe Tahuna (3.6120, 125.4908)
    const initialLat = lat || 3.6120;
    const initialLng = lng || 125.4908;

    const map = L.map(containerRef.current, {
      center: [initialLat, initialLng],
      zoom: 13,
      zoomControl: true,
      scrollWheelZoom: true,
    });
    mapRef.current = map;

    // Add marker
    const marker = L.marker([initialLat, initialLng], {
      draggable: true
    }).addTo(map);
    markerRef.current = marker;

    // When dragged, update parent state coordinates
    marker.on('dragend', () => {
      const pos = marker.getLatLng();
      onChange(Number(pos.lat.toFixed(6)), Number(pos.lng.toFixed(6)));
    });

    // On clicking the map, teleport the pin and update coordinates
    map.on('click', (e: any) => {
      const pos = e.latlng;
      marker.setLatLng(pos);
      onChange(Number(pos.lat.toFixed(6)), Number(pos.lng.toFixed(6)));
    });

    // Invalidate size after delay to solve Leaflet zero-dimensions container issue when rendering in modal
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 300);

    return () => {
      clearTimeout(timer);
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // Update map layer based on mode select
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }

    const tileUrl = mapMode === 'light'
      ? 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png'
      : 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';

    tileLayerRef.current = L.tileLayer(tileUrl, {
      maxZoom: 18,
      attribution: mapMode === 'light' ? '&copy; CARTO' : '&copy; Esri Satelit'
    }).addTo(map);
  }, [mapMode]);

  // Sync state variables back to marker position if manual input changes
  useEffect(() => {
    if (markerRef.current && mapRef.current) {
      const mLatLng = markerRef.current.getLatLng();
      if (mLatLng.lat !== lat || mLatLng.lng !== lng) {
        markerRef.current.setLatLng([lat, lng]);
        mapRef.current.setView([lat, lng]);
      }
    }
  }, [lat, lng]);

  return (
    <div className="space-y-2 border border-slate-200 p-2.5 rounded-xl bg-slate-50">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-tight flex items-center gap-1">
          📍 Klik peta / geser pin untuk menaruh titik koordinat
        </span>
        <div className="flex bg-slate-200/60 p-0.5 rounded-lg border border-slate-300">
          <button
            type="button"
            onClick={() => setMapMode('light')}
            className={`px-2 py-0.5 text-4xs font-mono font-bold uppercase rounded-md transition-all ${mapMode === 'light' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}
          >
            Peta
          </button>
          <button
            type="button"
            onClick={() => setMapMode('satellite')}
            className={`px-2 py-0.5 text-4xs font-mono font-bold uppercase rounded-md transition-all flex items-center gap-0.5 ${mapMode === 'satellite' ? 'bg-sky-700 text-white shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}
          >
            <Globe className="w-3 h-3" />
            Satelit
          </button>
        </div>
      </div>
      <div ref={containerRef} className="w-full h-44 rounded-lg overflow-hidden border border-slate-200 shadow-inner" style={{ minHeight: '176px' }} />
    </div>
  );
}

type AdminTab = 'overview' | 'worship' | 'school' | 'news';

export default function AdminConsole({
  worships,
  schools,
  news,
  activities,
  currentUser,
  onLogout,
  onAddWorship,
  onUpdateWorship,
  onDeleteWorship,
  onAddSchool,
  onUpdateSchool,
  onDeleteSchool,
  onAddNews,
  onUpdateNews,
  onDeleteNews,
  onAddActivity,
  heroType,
  setHeroType,
  heroUrl,
  setHeroUrl,
  heroOverlayId,
  setHeroOverlayId,
  heroOverlayEn,
  setHeroOverlayEn,
  heroSubId,
  setHeroSubId,
  heroSubEn,
  setHeroSubEn,
  leaderPhotoUrl,
  setLeaderPhotoUrl,
  navbarLogoUrl,
  setNavbarLogoUrl
}: AdminConsoleProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [localFileName, setLocalFileName] = useState(() => localStorage.getItem('siketagi_local_media_name') || '');
  const [activeChartMonth, setActiveChartMonth] = useState<string>('Jun');
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (file: File) => {
    if (!file) return;
    const isVideo = file.type.startsWith('video/');
    const isImage = file.type.startsWith('image/');
    
    if (!isVideo && !isImage) {
      alert('Tipe file tidak didukung. Mohon unggah file video (.mp4) atau gambar (.jpg/.png).');
      return;
    }
    
    const reader = new FileReader();
    reader.onloadend = () => {
      setHeroType(isVideo ? 'video' : 'image');
      setHeroUrl(reader.result as string);
      setLocalFileName(file.name);
      localStorage.setItem('siketagi_local_media_name', file.name);
      onAddActivity(`Mengunggah file media lokal "${file.name}" sebagai background banner`, 'create', 'worship');
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const readLocalImage = (file: File, onLoad: (src: string) => void) => {
    if (!file.type.startsWith('image/')) {
      alert('Mohon pilih file gambar (.jpg, .png, .webp, atau format gambar lain).');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => onLoad(reader.result as string);
    reader.readAsDataURL(file);
  };
  
  // Search state per tab
  const [worshipFilter, setWorshipFilter] = useState('');
  const [schoolFilter, setSchoolFilter] = useState('');
  const [newsFilter, setNewsFilter] = useState('');

  // Dropdown filter state
  const [religionFilter, setReligionFilter] = useState<Religion | 'Semua'>('Semua');

  // Form Modals State
  const [worshipModal, setWorshipModal] = useState<{ mode: 'add' | 'edit'; data?: HouseOfWorship } | null>(null);
  const [schoolModal, setSchoolModal] = useState<{ mode: 'add' | 'edit'; data?: ReligiousSchool } | null>(null);
  const [newsModal, setNewsModal] = useState<{ mode: 'add' | 'edit'; data?: NewsItem } | null>(null);

  // Form Fields State - Worship
  const [wName, setWName] = useState('');
  const [wType, setWType] = useState<'Masjid' | 'Gereja Kristen' | 'Gereja Katolik' | 'Pura' | 'Vihara' | 'Klenteng'>('Masjid');
  const [wReligion, setWReligion] = useState<Religion>('Islam');
  const [wAddress, setWAddress] = useState('');
  const [wLeader, setWLeader] = useState('');
  const [wContact, setWContact] = useState('');
  const [wCapacity, setWCapacity] = useState(100);
  const [wX, setWX] = useState(50);
  const [wY, setWY] = useState(50);
  const [wLat, setWLat] = useState(3.6120);
  const [wLng, setWLng] = useState(125.4908);
  const [wImg, setWImg] = useState('');
  const [wDesc, setWDesc] = useState('');
  const [wYear, setWYear] = useState(2000);
  const [wStatus, setWStatus] = useState<'Terverifikasi' | 'Proses Validasi'>('Terverifikasi');
  const [wMembers, setWMembers] = useState<WorshipMember[]>([]);

  // Form Fields State - School
  const [sName, setSName] = useState('');
  const [sType, setSType] = useState<'Madrasah' | 'Sekolah Kristen' | 'Sekolah Katolik' | 'Pasraman' | 'Dhammasekha'>('Madrasah');
  const [sReligion, setSReligion] = useState<Religion>('Islam');
  const [sAddress, setSAddress] = useState('');
  const [sPrincipal, setSPrincipal] = useState('');
  const [sContact, setSContact] = useState('');
  const [sAccreditation, setSAccreditation] = useState<'A' | 'B' | 'C' | 'Belum Terakreditasi'>('A');
  const [sStudents, setSStudents] = useState(100);
  const [sTeachers, setSTeachers] = useState(10);
  const [sX, setSX] = useState(50);
  const [sY, setSY] = useState(50);
  const [sLat, setSLat] = useState(3.6120);
  const [sLng, setSLng] = useState(125.4908);
  const [sImg, setSImg] = useState('');
  const [sStatus, setSStatus] = useState<'Aktif' | 'Pengajuan Izin' | 'Non-Aktif'>('Aktif');

  // Form Fields State - News
  const [nTitle, setNTitle] = useState('');
  const [nSummary, setNSummary] = useState('');
  const [nContent, setNContent] = useState('');
  const [nCategory, setNCategory] = useState<'Moderasi Beragama' | 'Pendidikan' | 'Kegiatan' | 'Pengumuman'>('Moderasi Beragama');
  const [nDate, setNDate] = useState(new Date().toISOString().split('T')[0]);
  const [nAuthor, setNAuthor] = useState('');
  const [nImg, setNImg] = useState('');

  // Open Worship Modal helpers
  const handleOpenWorshipModal = (mode: 'add' | 'edit', item?: HouseOfWorship) => {
    if (mode === 'edit' && item) {
      setWName(item.name);
      setWType(item.type);
      setWReligion(item.religion);
      setWAddress(item.address);
      setWLeader(item.leader);
      setWContact(item.contact);
      setWCapacity(item.capacity);
      setWX(item.coordinates.x);
      setWY(item.coordinates.y);
      setWLat(item.coordinates.lat || 3.6120);
      setWLng(item.coordinates.lng || 125.4908);
      setWImg(item.image);
      setWDesc(item.description);
      setWYear(item.establishedYear);
      setWStatus(item.status);
      setWMembers(item.members ?? []);
      setWorshipModal({ mode, data: item });
    } else {
      setWName('');
      setWType('Masjid');
      setWReligion('Islam');
      setWAddress('');
      setWLeader('');
      setWContact('');
      setWCapacity(200);
      setWX(40 + Math.floor(Math.random() * 20));
      setWY(40 + Math.floor(Math.random() * 20));
      setWLat(3.6120);
      setWLng(125.4908);
      setWImg('https://images.unsplash.com/photo-1590076215667-8845b9688eac?auto=format&fit=crop&q=80&w=800');
      setWDesc('Rumah ibadah bersejarah dengan fokus kerukunan umat beragama serta edukasi kebinekaan murni.');
      setWYear(2010);
      setWStatus('Terverifikasi');
      setWMembers([]);
      setWorshipModal({ mode });
    }
  };

  const handleAddWorshipMember = () => {
    setWMembers(prev => [
      ...prev,
      {
        id: `member-${Date.now()}`,
        worshipId: worshipModal?.data?.id ?? '',
        name: '',
        birthPlace: '',
        birthDate: '',
        address: '',
        occupation: '',
        education: '',
      },
    ]);
  };

  const handleUpdateWorshipMember = (id: string, field: keyof WorshipMember, value: string) => {
    setWMembers(prev => prev.map(member => member.id === id ? { ...member, [field]: value } : member));
  };

  const handleDeleteWorshipMember = (id: string) => {
    setWMembers(prev => prev.filter(member => member.id !== id));
  };

  // Submit Worship
  const handleSubmitWorship = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wName || !wAddress || !wLeader) {
      alert('Mohon isi semua kolom bertanda * wajib.');
      return;
    }

    const worshipId = worshipModal?.mode === 'edit' ? worshipModal.data!.id : `how-${Date.now()}`;

    const payload: HouseOfWorship = {
      id: worshipId,
      name: wName,
      type: wType,
      religion: wReligion,
      address: wAddress,
      leader: wLeader,
      contact: wContact || '(Tidak ada)',
      capacity: Number(wCapacity),
      coordinates: { x: Number(wX), y: Number(wY), lat: Number(wLat), lng: Number(wLng) },
      image: wImg || 'https://images.unsplash.com/photo-1590076215667-8845b9688eac?auto=format&fit=crop&q=80&w=800',
      description: wDesc,
      establishedYear: Number(wYear),
      status: wStatus,
      members: wMembers
        .filter(member => member.name.trim())
        .map(member => ({
          ...member,
          worshipId,
        }))
    };

    if (worshipModal?.mode === 'edit') {
      onUpdateWorship(payload);
      onAddActivity(`Mengubah data Rumah Ibadah "${wName}"`, 'edit', 'worship');
    } else {
      onAddWorship(payload);
      onAddActivity(`Mendaftarkan Rumah Ibadah baru "${wName}"`, 'create', 'worship');
    }
    setWorshipModal(null);
  };

  // Open School Modal helpers
  const handleOpenSchoolModal = (mode: 'add' | 'edit', item?: ReligiousSchool) => {
    if (mode === 'edit' && item) {
      setSName(item.name);
      setSType(item.type);
      setSReligion(item.religion);
      setSAddress(item.address);
      setSPrincipal(item.principal);
      setSContact(item.contact);
      setSAccreditation(item.accreditation);
      setSStudents(item.studentsCount);
      setSTeachers(item.teachersCount);
      setSX(item.coordinates.x);
      setSY(item.coordinates.y);
      setSLat(item.coordinates.lat || 3.6120);
      setSLng(item.coordinates.lng || 125.4908);
      setSImg(item.image);
      setSStatus(item.status);
      setSchoolModal({ mode, data: item });
    } else {
      setSName('');
      setSType('Madrasah');
      setSReligion('Islam');
      setSAddress('');
      setSPrincipal('');
      setSContact('');
      setSAccreditation('A');
      setSStudents(150);
      setSTeachers(15);
      setSX(40 + Math.floor(Math.random() * 20));
      setSY(40 + Math.floor(Math.random() * 20));
      setSLat(3.6120);
      setSLng(125.4908);
      setSImg('https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800');
      setSStatus('Aktif');
      setSchoolModal({ mode });
    }
  };

  // Submit School
  const handleSubmitSchool = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sName || !sAddress || !sPrincipal) {
      alert('Mohon isi kolom yang bertanda * wajib.');
      return;
    }

    const payload: ReligiousSchool = {
      id: schoolModal?.mode === 'edit' ? schoolModal.data!.id : `school-${Date.now()}`,
      name: sName,
      type: sType,
      religion: sReligion,
      address: sAddress,
      principal: sPrincipal,
      contact: sContact || '(Tidak ada)',
      accreditation: sAccreditation,
      studentsCount: Number(sStudents),
      teachersCount: Number(sTeachers),
      coordinates: { x: Number(sX), y: Number(sY), lat: Number(sLat), lng: Number(sLng) },
      image: sImg || 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800',
      status: sStatus
    };

    if (schoolModal?.mode === 'edit') {
      onUpdateSchool(payload);
      onAddActivity(`Mengubah data Sekolah Keagamaan "${sName}"`, 'edit', 'school');
    } else {
      onAddSchool(payload);
      onAddActivity(`Mendaftarkan Sekolah Keagamaan baru "${sName}"`, 'create', 'school');
    }
    setSchoolModal(null);
  };

  // Open News Modal helpers
  const handleOpenNewsModal = (mode: 'add' | 'edit', item?: NewsItem) => {
    if (mode === 'edit' && item) {
      setNTitle(item.title);
      setNSummary(item.summary);
      setNContent(item.content);
      setNCategory(item.category);
      setNDate(item.date);
      setNAuthor(item.author);
      setNImg(item.image);
      setNewsModal({ mode, data: item });
    } else {
      setNTitle('');
      setNSummary('');
      setNContent('');
      setNCategory('Moderasi Beragama');
      setNDate(new Date().toISOString().split('T')[0]);
      setNAuthor(currentUser);
      setNImg('https://lh3.googleusercontent.com/aida-public/AB6AXuAd2eH3MJ5euHVM2Zaj4RDX7IMEXiwP9YeGpxBickIyQUACOUu5INt030OLCJeytM_RzMuSVPGzZ4apG6h-I3cZa1Xgg4Si3sA4qrlWoWUEgnBcNptk7BErehOWAsDjDeBHdllO82dcAK3UuQ2LhF_joDHaX2Q8Zsn9_3-a8waT6UzIklnzgwy1NZWpmdqxYEfVl8eLcpBBt8K609gGdSKlrNp3AQfNXaiKDSt3jhaaEM0fPpToiylJPlfpFa9aLWwoL4orSZVBs51U');
      setNewsModal({ mode });
    }
  };

  // Submit News
  const handleSubmitNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nTitle || !nSummary || !nContent) {
      alert('Mohon isi judul dan materi berita lengkap.');
      return;
    }

    const payload: NewsItem = {
      id: newsModal?.mode === 'edit' ? newsModal.data!.id : `news-${Date.now()}`,
      title: nTitle,
      summary: nSummary,
      content: nContent,
      category: nCategory,
      date: nDate,
      author: nAuthor || currentUser,
      image: nImg || 'https://lh3.googleusercontent.com/aida-public/AB6AXuAd2eH3MJ5euHVM2Zaj4RDX7IMEXiwP9YeGpxBickIyQUACOUu5INt030OLCJeytM_RzMuSVPGzZ4apG6h-I3cZa1Xgg4Si3sA4qrlWoWUEgnBcNptk7BErehOWAsDjDeBHdllO82dcAK3UuQ2LhF_joDHaX2Q8Zsn9_3-a8waT6UzIklnzgwy1NZWpmdqxYEfVl8eLcpBBt8K609gGdSKlrNp3AQfNXaiKDSt3jhaaEM0fPpToiylJPlfpFa9aLWwoL4orSZVBs51U',
      views: newsModal?.mode === 'edit' ? newsModal.data!.views : 0
    };

    if (newsModal?.mode === 'edit') {
      onUpdateNews(payload);
      onAddActivity(`Memperbarui artikel berita "${nTitle.substring(0, 30)}..."`, 'edit', 'news');
    } else {
      onAddNews(payload);
      onAddActivity(`Menerbitkan materi berita baru "${nTitle.substring(0, 30)}..."`, 'create', 'news');
    }
    setNewsModal(null);
  };

  // Filter lists for table views
  const filteredWorshipsTable = useMemo(() => {
    return worships.filter(w => {
      const matchSearch = w.name.toLowerCase().includes(worshipFilter.toLowerCase()) || 
                          w.address.toLowerCase().includes(worshipFilter.toLowerCase());
      const matchReligion = religionFilter === 'Semua' || w.religion === religionFilter;
      return matchSearch && matchReligion;
    });
  }, [worships, worshipFilter, religionFilter]);

  const filteredSchoolsTable = useMemo(() => {
    return schools.filter(s => {
      const matchSearch = s.name.toLowerCase().includes(schoolFilter.toLowerCase()) || 
                          s.address.toLowerCase().includes(schoolFilter.toLowerCase()) ||
                          s.type.toLowerCase().includes(schoolFilter.toLowerCase());
      const matchReligion = religionFilter === 'Semua' || s.religion === religionFilter;
      return matchSearch && matchReligion;
    });
  }, [schools, schoolFilter, religionFilter]);

  const filteredNewsTable = useMemo(() => {
    return news.filter(n => {
      return n.title.toLowerCase().includes(newsFilter.toLowerCase()) ||
             n.category.toLowerCase().includes(newsFilter.toLowerCase());
    });
  }, [news, newsFilter]);

  // Mini summary chart data calculations
  const publicationStats = useMemo(() => {
    const monthsObj: Record<string, number> = { 'Mei': 0, 'Juni': 1 };
    news.forEach(item => {
      if (item.date.includes('-05-')) monthsObj['Mei']++;
      if (item.date.includes('-06-')) monthsObj['Juni']++;
    });
    return monthsObj;
  }, [news]);

  return (
    <div id="admin-workspace" className="grid grid-cols-1 lg:grid-cols-5 gap-6 font-sans select-none">
      {/* 1. Left Operator Sidebar Navigation */}
      <div className="lg:col-span-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-8 transition-colors">
        <div className="space-y-6">
          {/* Operator profile pic info */}
          <div className="flex items-center gap-3.5 pb-4.5 border-b border-slate-100 dark:border-slate-800">
            <div className="w-11 h-11 rounded-full overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-205 dark:border-slate-700 shrink-0 shadow-inner">
              <img 
                referrerPolicy="no-referrer"
                src={ADMIN_AVATARS.global} 
                alt="Admin Avatar Profile"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="text-xs font-black text-slate-800 dark:text-white leading-tight">{currentUser}</div>
              <span className="text-[9px] text-sky-800 dark:text-sky-300 bg-sky-50 dark:bg-slate-800 px-2 py-0.5 rounded-full font-mono mt-1 inline-block font-bold">Super Admin</span>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider block font-mono">Modul Konsol</label>
            
            <nav className="space-y-1 text-xs">
              <button
                onClick={() => setActiveTab('overview')}
                className={`w-full text-left p-3 rounded-xl font-bold transition-all flex items-center gap-3 cursor-pointer ${
                  activeTab === 'overview'
                    ? 'bg-sky-50 dark:bg-slate-800/70 text-sky-800 dark:text-sky-300 border-l-4 border-sky-600'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850/50'
                }`}
              >
                <Activity className="w-4.5 h-4.5 text-sky-600 dark:text-sky-300 shrink-0" />
                Ikhtisar Sistem
              </button>
              <button
                id="admin-nav-worship"
                onClick={() => setActiveTab('worship')}
                className={`w-full text-left p-3 rounded-xl font-bold transition-all flex items-center gap-3 cursor-pointer ${
                  activeTab === 'worship'
                    ? 'bg-sky-50 dark:bg-slate-800/70 text-sky-800 dark:text-sky-300 border-l-4 border-sky-600'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850/50'
                }`}
              >
                <Building2 className="w-4.5 h-4.5 text-sky-600 dark:text-sky-300 shrink-0" />
                Kelola Rumah Ibadah
              </button>
              <button
                id="admin-nav-school"
                onClick={() => setActiveTab('school')}
                className={`w-full text-left p-3 rounded-xl font-bold transition-all flex items-center gap-3 cursor-pointer ${
                  activeTab === 'school'
                    ? 'bg-sky-50 dark:bg-slate-800/70 text-sky-800 dark:text-sky-300 border-l-4 border-sky-600'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850/50'
                }`}
              >
                <School className="w-4.5 h-4.5 text-sky-600 dark:text-sky-300 shrink-0" />
                Kelola Sekolah Agama
              </button>
              <button
                id="admin-nav-news"
                onClick={() => setActiveTab('news')}
                className={`w-full text-left p-3 rounded-xl font-bold transition-all flex items-center gap-3 cursor-pointer ${
                  activeTab === 'news'
                    ? 'bg-sky-50 dark:bg-slate-800/70 text-sky-800 dark:text-sky-300 border-l-4 border-sky-600'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850/50'
                }`}
              >
                <FileText className="w-4.5 h-4.5 text-sky-600 dark:text-sky-300 shrink-0" />
                Materi Berita Agama
              </button>
            </nav>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="w-full py-2.5 border border-slate-200 dark:border-slate-850 hover:bg-rose-50 dark:hover:bg-rose-950/20 text-slate-500 dark:text-slate-400 hover:text-rose-700 dark:hover:text-rose-400 font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          <LogOut className="w-4.5 h-4.5" />
          Keluar Sesi Admin
        </button>
      </div>

      {/* 2. Right Workspaces area panel */}
      <div className="lg:col-span-4 space-y-6">
        {/* TAB 1: SYSTEM OVERVIEW */}
        {activeTab === 'overview' && (
          <motion.div 
            id="admin-panel-overview" 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="space-y-6 animate-in fade-in duration-300"
          >
            {/* COLORFUL SYSTEM CONTENT CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Card 1: Rumah Ibadah (Emerald Theme) */}
              <div 
                id="content-card-worship"
                onClick={() => setActiveTab('worship')}
                className="group relative cursor-pointer overflow-hidden bg-gradient-to-br from-sky-500/5 via-indigo-500/10 to-transparent dark:from-slate-800/20 dark:via-slate-800/10 dark:to-transparent border border-slate-200 dark:border-slate-800 rounded-2xl p-5 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-sky-500/5 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500" />
                <div className="flex items-center justify-between gap-4 mb-3">
                  <span className="p-2.5 bg-sky-100 dark:bg-slate-800 text-sky-800 dark:text-sky-300 rounded-xl group-hover:scale-110 transition-transform duration-300">
                    <Building2 className="w-5 h-5" />
                  </span>
                  <span className="text-4xs font-mono font-bold uppercase tracking-widest text-sky-600 dark:text-sky-300 bg-sky-100/40 dark:bg-slate-800 px-2 py-0.5 rounded-full">
                    Rumah Ibadah
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="text-3xl font-black text-slate-900 dark:text-white font-mono block leading-none">
                    {worships.length}
                  </span>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    Lokasi Terdaftar
                  </p>
                  <p className="text-4xs text-slate-400 dark:text-slate-500 leading-normal">
                    GMIST, Masjid, Katolik, Pura, Vihara terpetakan dinamis.
                  </p>
                </div>
              </div>

              {/* Card 2: Sekolah Agama (Blue/Indigo Theme) */}
              <div 
                id="content-card-school"
                onClick={() => setActiveTab('school')}
                className="group relative cursor-pointer overflow-hidden bg-gradient-to-br from-blue-500/5 via-blue-505/11 to-transparent dark:from-blue-950/20 dark:via-blue-950/10 dark:to-transparent border border-blue-200 dark:border-blue-800/70 rounded-2xl p-5 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500" />
                <div className="flex items-center justify-between gap-4 mb-3">
                  <span className="p-2.5 bg-blue-100 dark:bg-blue-900/60 text-blue-808 dark:text-blue-305 rounded-xl group-hover:scale-110 transition-transform duration-300">
                    <School className="w-5 h-5" />
                  </span>
                  <span className="text-4xs font-mono font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 bg-blue-100/40 dark:bg-blue-950/60 px-2 py-0.5 rounded-full">
                    Kependidikan
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="text-3xl font-black text-slate-900 dark:text-white font-mono block leading-none">
                    {schools.length}
                  </span>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    Sekolah Keagamaan
                  </p>
                  <p className="text-4xs text-slate-400 dark:text-slate-500 leading-normal">
                    {schools.reduce((sum, s) => sum + s.studentsCount, 0)} Murid & {schools.reduce((sum, s) => sum + s.teachersCount, 0)} Guru aktif berdedikasi.
                  </p>
                </div>
              </div>

              {/* Card 3: Rilis Berita & Publikasi (Amber/Orange Theme) */}
              <div 
                id="content-card-news"
                onClick={() => setActiveTab('news')}
                className="group relative cursor-pointer overflow-hidden bg-gradient-to-br from-amber-500/5 via-amber-505/10 to-transparent dark:from-amber-950/20 dark:via-amber-950/10 dark:to-transparent border border-amber-200 dark:border-amber-800/70 rounded-2xl p-5 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500" />
                <div className="flex items-center justify-between gap-4 mb-3">
                  <span className="p-2.5 bg-amber-100 dark:bg-amber-900/60 text-amber-808 dark:text-amber-305 rounded-xl group-hover:scale-110 transition-transform duration-300">
                    <FileText className="w-5 h-5" />
                  </span>
                  <span className="text-4xs font-mono font-bold uppercase tracking-widest text-amber-600 dark:text-amber-450 bg-amber-100/40 dark:bg-amber-950/60 px-2 py-0.5 rounded-full">
                    Rilis Pers
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="text-3xl font-black text-slate-900 dark:text-white font-mono block leading-none">
                    {news.length}
                  </span>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    Artikel Publikasi
                  </p>
                  <p className="text-4xs text-slate-400 dark:text-slate-500 leading-normal">
                    Tingkat bacaan {news.reduce((sum, n) => sum + n.views, 0).toLocaleString('id-ID')} views redaksi SIKETAGI.
                  </p>
                </div>
              </div>

              {/* Card 4: Sesi & Audit Logs (Rose/Pink Theme) */}
              <div 
                id="content-card-audit"
                className="group relative overflow-hidden bg-gradient-to-br from-rose-500/5 via-rose-505/10 to-transparent dark:from-rose-950/20 dark:via-rose-950/10 dark:to-transparent border border-rose-200 dark:border-rose-800/70 rounded-2xl p-5 hover:shadow-md transition-all duration-300"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/5 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500" />
                <div className="flex items-center justify-between gap-4 mb-3">
                  <span className="p-2.5 bg-rose-100 dark:bg-rose-900/60 text-rose-800 dark:text-rose-300 rounded-xl">
                    <Activity className="w-5 h-5" />
                  </span>
                  <span className="text-4xs font-mono font-bold uppercase tracking-widest text-rose-600 dark:text-rose-455 bg-rose-100/40 dark:bg-rose-950/60 px-2 py-0.5 rounded-full">
                    Sesi Keamanan
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="text-3xl font-black text-slate-900 dark:text-white font-mono block leading-none">
                    {activities.length}
                  </span>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    Log Sunting Terbit
                  </p>
                  <p className="text-4xs text-slate-400 dark:text-slate-550 leading-normal truncate" title={currentUser}>
                    Aktif: {currentUser}
                  </p>
                </div>
              </div>
            </div>

            {/* CONFIG PANEL: HERO MEDIA CONFIGURATION */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-5 transition-colors">
              <div>
                <h3 className="text-sm font-black text-slate-900 dark:text-white font-display flex items-center gap-2">
                  <span className="p-1 px-2 text-xs bg-sky-100 dark:bg-slate-800 text-sky-800 dark:text-sky-300 rounded-lg">⚙️</span>
                  Kustomisasi Media & Konten Banner Hero Utama
                </h3>
                <p className="text-3xs text-slate-400 dark:text-slate-450 mt-1 leading-relaxed">
                  Pasang video (.mp4) atau foto banner langsung dengan **mengunggah file dari komputer lokal Anda** secara realtime, atau menempel tautan URL host di bawah.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Media Type, Local Upload, and URL Host */}
                <div className="space-y-4 p-4 bg-slate-50 dark:bg-slate-950/30 rounded-xl border border-slate-100 dark:border-slate-800/80 transition-colors">
                  <label className="text-4xs font-bold text-slate-500 dark:text-slate-400 uppercase font-mono tracking-widest block">
                    1. Tipe Media Latar Belakang & Unggah PC Lokal
                  </label>
                  
                  <div className="flex gap-6 pt-1">
                    <label className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300 font-semibold cursor-pointer">
                      <input 
                        type="radio" 
                        name="heroMediaType" 
                        checked={heroType === 'video'} 
                        onChange={() => setHeroType('video')} 
                        className="accent-sky-600 w-4 h-4"
                      />
                      📽️ Video Loop (.mp4)
                    </label>
                    <label className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300 font-semibold cursor-pointer">
                      <input 
                        type="radio" 
                        name="heroMediaType" 
                        checked={heroType === 'image'} 
                        onChange={() => setHeroType('image')} 
                        className="accent-sky-600 w-4 h-4"
                      />
                      🖼️ Foto Banner (.jpg/png)
                    </label>
                  </div>

                  {/* DRAG AND DROP LOCAL FILE UPLOAD ZONE */}
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-xl p-4.5 text-center cursor-pointer transition-all ${
                      isDragActive 
                        ? 'border-sky-500 bg-sky-50/50 dark:bg-slate-800/30 shadow-xs scale-98' 
                        : 'border-slate-250 dark:border-slate-800 hover:border-sky-600 dark:hover:border-sky-700 bg-white dark:bg-slate-900 shadow-3xs'
                    }`}
                  >
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      className="hidden" 
                      accept="image/*,video/*"
                      onChange={e => e.target.files && e.target.files[0] && handleFileChange(e.target.files[0])}
                    />
                    <Upload className="w-7 h-7 mx-auto text-sky-600 dark:text-sky-300 mb-2 animate-bounce" />
                    <span className="text-[11px] font-bold text-slate-800 dark:text-slate-205 block">
                      Pilih dari Komputer / PC Lokal
                    </span>
                    <span className="text-4xs text-slate-400 dark:text-slate-500 block mt-0.5 leading-relaxed">
                      Seret & lepas berkas foto atau video Anda ke sini, atau klik untuk merambah folder.
                    </span>
                  </div>

                  {/* Local Uploader status badge */}
                  {localFileName && (
                    <div className="flex items-center justify-between bg-sky-50 dark:bg-slate-800/40 p-2.5 rounded-lg border border-sky-100 dark:border-slate-700/60 text-4xs">
                      <div className="font-mono text-slate-750 dark:text-slate-300 truncate max-w-[180px] flex items-center gap-1.5">
                        <span className="text-sky-600 dark:text-sky-300 font-bold">📁 Aktif:</span> 
                        {localFileName}
                      </div>
                      <button 
                        type="button" 
                        onClick={() => {
                          setLocalFileName('');
                          localStorage.removeItem('siketagi_local_media_name');
                          setHeroUrl('https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-brazilian-coastline-40015-large.mp4');
                          setHeroType('video');
                        }}
                        className="text-sky-800 dark:text-sky-300 font-bold hover:underline transition-all cursor-pointer"
                      >
                        Reset Default
                      </button>
                    </div>
                  )}

                  <div className="space-y-1.5 pt-1">
                    <span className="text-4xs font-bold text-slate-400 dark:text-slate-500 font-mono uppercase block">Direct URL Alternatif (Video/Foto Host)</span>
                    <input 
                      type="text" 
                      value={heroUrl} 
                      onChange={e => {
                        setHeroUrl(e.target.value);
                        if (localFileName) {
                          setLocalFileName('');
                          localStorage.removeItem('siketagi_local_media_name');
                        }
                      }} 
                      placeholder="Atau tempel tautan mp4 / gambar eksternal..." 
                      className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:border-sky-600 focus:ring-1 focus:ring-sky-600 text-xs text-slate-800 dark:text-slate-100 font-mono transition-colors" 
                    />
                  </div>

                  {/* Media Presets */}
                  <div className="space-y-2 pt-1">
                    <span className="text-4xs font-bold text-slate-400 dark:text-slate-500 uppercase font-mono block">Video Loop Default Bawaan</span>
                    <div className="flex flex-wrap gap-2">
                      <button 
                        type="button"
                        onClick={() => {
                          setHeroType('video');
                          setHeroUrl('https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-brazilian-coastline-40015-large.mp4');
                          setLocalFileName('');
                        }}
                        className="text-4xs bg-white dark:bg-slate-900 hover:bg-sky-50 dark:hover:bg-slate-800/40 text-slate-600 dark:text-slate-450 hover:text-sky-700 dark:hover:text-sky-300 font-mono px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 transition-colors cursor-pointer"
                      >
                        Pantai Tropis
                      </button>
                      <button 
                        type="button"
                        onClick={() => {
                          setHeroType('video');
                          setHeroUrl('https://assets.mixkit.co/videos/preview/mixkit-beautiful-island-beach-with-clear-water-43394-large.mp4');
                          setLocalFileName('');
                        }}
                        className="text-4xs bg-white dark:bg-slate-900 hover:bg-sky-50 dark:hover:bg-slate-800/40 text-slate-600 dark:text-slate-450 hover:text-sky-700 dark:hover:text-sky-300 font-mono px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 transition-colors cursor-pointer"
                      >
                        Sangihe Blue Sea
                      </button>
                    </div>
                  </div>
                </div>

                {/* Overlay Text Customizer */}
                <div className="space-y-4 p-4 bg-slate-50 dark:bg-slate-950/30 rounded-xl border border-slate-100 dark:border-slate-800/80 transition-colors flex flex-col justify-between">
                  <div>
                    <label className="text-4xs font-bold text-slate-500 dark:text-slate-400 uppercase font-mono tracking-widest block">
                      2. Kustomisasi Bilingual Headline Title Banner
                    </label>
                  </div>

                  <div className="grid grid-cols-1 gap-3 bg-white dark:bg-slate-900 p-3.5 border border-slate-200/55 dark:border-slate-800 rounded-xl transition-colors">
                    <div>
                      <span className="text-4xs font-bold text-slate-400 dark:text-slate-500 font-mono block mb-1">Judul Utama (Indonesian)</span>
                      <input 
                        type="text" 
                        value={heroOverlayId} 
                        onChange={e => setHeroOverlayId(e.target.value)} 
                      className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none focus:border-sky-600 text-xs text-slate-850 dark:text-slate-100 font-semibold" 
                      />
                    </div>
                    <div>
                      <span className="text-4xs font-bold text-slate-400 dark:text-slate-500 font-mono block mb-1">Headline Title (English)</span>
                      <input 
                        type="text" 
                        value={heroOverlayEn} 
                        onChange={e => setHeroOverlayEn(e.target.value)} 
                      className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none focus:border-sky-600 text-xs text-slate-850 dark:text-slate-100 font-semibold" 
                      />
                    </div>
                    <div>
                      <span className="text-4xs font-bold text-slate-400 dark:text-slate-500 font-mono block mb-1">Sub-judul Deskripsi (Indonesian)</span>
                      <textarea
                        rows={2}
                        value={heroSubId} 
                        onChange={e => setHeroSubId(e.target.value)} 
                      className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none focus:border-sky-600 text-[11px] text-slate-700 dark:text-slate-300" 
                      />
                    </div>
                    <div>
                      <span className="text-4xs font-bold text-slate-400 dark:text-slate-500 font-mono block mb-1">Sub-title Description (English)</span>
                      <textarea
                        rows={2}
                        value={heroSubEn} 
                        onChange={e => setHeroSubEn(e.target.value)} 
                      className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none focus:border-sky-600 text-[11px] text-slate-700 dark:text-slate-300" 
                      />
                    </div>
                  </div>
                </div>

                {/* Public Leader Photo Customizer */}
                <div className="md:col-span-2 space-y-4 p-4 bg-slate-50 dark:bg-slate-950/30 rounded-xl border border-slate-100 dark:border-slate-800/80 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <label className="text-4xs font-bold text-slate-500 dark:text-slate-400 uppercase font-mono tracking-widest block">
                        3. Foto Pimpinan Pada Halaman Publik
                      </label>
                      <p className="text-3xs text-slate-400 dark:text-slate-500 mt-1 leading-relaxed">
                        Foto ini tampil pada blok Selayang Pandang di halaman utama publik.
                      </p>
                    </div>

                    <div className="w-24 h-24 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-inner shrink-0">
                      <img
                        src={leaderPhotoUrl}
                        alt="Preview foto pimpinan"
                        className="w-full h-full object-cover object-top"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={leaderPhotoUrl}
                      onChange={e => setLeaderPhotoUrl(e.target.value)}
                      placeholder="Tempel URL foto pimpinan atau pilih file lokal..."
                      className="flex-1 px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:border-sky-600 text-xs text-slate-800 dark:text-slate-100"
                    />
                    <label className="cursor-pointer bg-white dark:bg-slate-900 hover:bg-sky-50 dark:hover:bg-slate-800/40 text-slate-700 dark:text-slate-300 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-center gap-1.5 text-4xs uppercase tracking-wider font-mono font-bold transition-all whitespace-nowrap shrink-0">
                      <Upload className="w-3.5 h-3.5 text-sky-600" />
                      Upload Foto
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            readLocalImage(file, setLeaderPhotoUrl);
                          }
                        }}
                        className="hidden"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => setLeaderPhotoUrl('/src/assets/images/kepala_kemenag_sangihe_profile_1781119707891.png')}
                      className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-4xs uppercase tracking-wider font-mono font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-slate-900 transition-colors cursor-pointer"
                    >
                      Reset
                    </button>
                  </div>
                </div>

                {/* Navbar Logo Customizer */}
                <div className="md:col-span-2 space-y-4 p-4 bg-slate-50 dark:bg-slate-950/30 rounded-xl border border-slate-100 dark:border-slate-800/80 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <label className="text-4xs font-bold text-slate-500 dark:text-slate-400 uppercase font-mono tracking-widest block">
                        4. Logo Navbar & Footer Publik
                      </label>
                      <p className="text-3xs text-slate-400 dark:text-slate-500 mt-1 leading-relaxed">
                        Logo ini tampil di header utama dan footer. Gunakan gambar persegi agar hasilnya rapi.
                      </p>
                    </div>

                    <div className="w-20 h-20 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-inner shrink-0 flex items-center justify-center">
                      {navbarLogoUrl ? (
                        <img
                          src={navbarLogoUrl}
                          alt="Preview logo navbar"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <Globe className="w-8 h-8 text-sky-600" />
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={navbarLogoUrl}
                      onChange={e => setNavbarLogoUrl(e.target.value)}
                      placeholder="Tempel URL logo atau pilih file lokal..."
                      className="flex-1 px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:border-sky-600 text-xs text-slate-800 dark:text-slate-100"
                    />
                    <label className="cursor-pointer bg-white dark:bg-slate-900 hover:bg-sky-50 dark:hover:bg-slate-800/40 text-slate-700 dark:text-slate-300 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-center gap-1.5 text-4xs uppercase tracking-wider font-mono font-bold transition-all whitespace-nowrap shrink-0">
                      <Upload className="w-3.5 h-3.5 text-sky-600" />
                      Upload Logo
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            readLocalImage(file, setNavbarLogoUrl);
                          }
                        }}
                        className="hidden"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => setNavbarLogoUrl('')}
                      className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-4xs uppercase tracking-wider font-mono font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-slate-900 transition-colors cursor-pointer"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Publication Trend and Recent activity log widget side-by-side */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Publication statistic interactive AREA/LINE chart */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm md:col-span-2 flex flex-col justify-between transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-2.5">
                  <div>
                    <h4 className="text-xs font-black text-slate-900 dark:text-white font-display">Tinjauan Keaktifan Redaksi SIKETAGI</h4>
                    <p className="text-3xs text-slate-400 dark:text-slate-500 leading-normal">Tren rilis pers bulanan & logs operasi data. Klik bulan untuk rincian.</p>
                  </div>
                  
                  {/* Month timeline toggler tabs */}
                  <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-950 p-1 border border-slate-200 dark:border-slate-800 rounded-xl shrink-0">
                    {['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'].map(m => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setActiveChartMonth(m)}
                        className={`px-2 py-1 rounded-lg text-4xs font-mono font-bold uppercase transition-all duration-200 cursor-pointer ${
                          activeChartMonth === m 
                            ? 'bg-sky-600 dark:bg-sky-700 text-white shadow-xs' 
                            : 'text-slate-400 hover:text-slate-800 dark:hover:text-slate-250 hover:bg-slate-200/50 dark:hover:bg-slate-850/60'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                {/* THE PROFESSIONAL RESPIVATIVE SVG AREA CHART WITH GLOW & LINES */}
                <div id="professional-trend-chart" className="relative w-full h-44 my-2 flex items-center justify-center bg-slate-950/5 dark:bg-slate-950/20 border border-slate-150 dark:border-slate-800/40 rounded-xl p-2.5">
                  <svg 
                    viewBox="0 0 540 210" 
                    className="w-full h-full overflow-visible"
                  >
                    <defs>
                      <linearGradient id="chart-area-sky" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#0284c7" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#0284c7" stopOpacity="0.01" />
                      </linearGradient>
                      <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="3" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                      </filter>
                    </defs>

                    {/* Horizontal Grid dashed lines */}
                    {[0, 2.5, 5, 7.5, 10].map((val, idx) => {
                      const y = 25 + 150 - (val / 10) * 150;
                      return (
                        <g key={idx} className="opacity-40">
                          <line 
                            x1="45" 
                            y1={y} 
                            x2="515" 
                            y2={y} 
                            className="stroke-slate-300 dark:stroke-slate-800 stroke-1" 
                            strokeDasharray="4 4" 
                          />
                          <text 
                            x="35" 
                            y={y + 3} 
                            className="fill-slate-400 dark:fill-slate-500 font-mono text-[10px] text-right font-bold" 
                            textAnchor="end"
                          >
                            {val}
                          </text>
                        </g>
                      );
                    })}

                    {/* Vertical guideline for active month */}
                    {(() => {
                      const idx = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'].indexOf(activeChartMonth);
                      if (idx !== -1) {
                        const x = 45 + (idx * 470) / 5;
                        return (
                          <line 
                            x1={x} 
                            y1="25" 
                            x2={x} 
                            y2="175" 
                            className="stroke-sky-500/40 dark:stroke-sky-400/30 stroke-1.5" 
                            strokeDasharray="3 3 animate-pulse" 
                          />
                        );
                      }
                      return null;
                    })()}

                    {/* Area SVG Paths mapping */}
                    {(() => {
                      const cData = [
                        { label: 'Jan', pub: 3 },
                        { label: 'Feb', pub: 4 },
                        { label: 'Mar', pub: 6 },
                        { label: 'Apr', pub: 5 },
                        { label: 'Mei', pub: publicationStats['Mei'] || 5 },
                        { label: 'Jun', pub: publicationStats['Juni'] || 8 }
                      ];
                      const points = cData.map((d, i) => {
                        const x = 45 + (i * 470) / 5;
                        const y = 25 + 150 - (d.pub / 10) * 150;
                        return `${x},${y}`;
                      });
                      const areaPath = `M 45,175 L ${points.join(' L ')} L 515,175 Z`;
                      const linePath = `M ${points.join(' L ')}`;

                      return (
                        <>
                          <path 
                            d={areaPath} 
                            fill="url(#chart-area-sky)" 
                            className="transition-all duration-300"
                          />
                          <path 
                            d={linePath} 
                            fill="none" 
                            className="stroke-sky-600 dark:stroke-sky-400 stroke-[2.5]" 
                            filter="url(#glow)"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </>
                      );
                    })()}

                    {/* Node points & circles */}
                    {['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'].map((m, i) => {
                      const cData = [
                        { label: 'Jan', pub: 3 },
                        { label: 'Feb', pub: 4 },
                        { label: 'Mar', pub: 6 },
                        { label: 'Apr', pub: 5 },
                        { label: 'Mei', pub: publicationStats['Mei'] || 5 },
                        { label: 'Jun', pub: publicationStats['Juni'] || 8 }
                      ];
                      const x = 45 + (i * 470) / 5;
                      const y = 25 + 150 - (cData[i].pub / 10) * 150;
                      const isActive = activeChartMonth === m;

                      return (
                        <g key={m} className="group cursor-pointer" onClick={() => setActiveChartMonth(m)}>
                          {/* Inner circle anchor point */}
                          <circle 
                            cx={x} 
                            cy={y} 
                            r={isActive ? "7" : "4.5"} 
                            className={`${isActive ? 'fill-sky-600 stroke-white dark:stroke-slate-900 stroke-2' : 'fill-white dark:fill-slate-900 stroke-sky-500 dark:stroke-sky-300 stroke-2'} hover:scale-125 transition-all duration-300`} 
                          />
                          {isActive && (
                            <circle 
                              cx={x} 
                              cy={y} 
                              r="13" 
                              className="fill-sky-500/20 stroke-none animate-ping" 
                            />
                          )}
                          {/* Text under coordinate */}
                          <text 
                            x={x} 
                            y="195" 
                            className={`font-mono text-[10px] text-center font-black ${isActive ? 'fill-sky-600 dark:fill-sky-300 text-xs' : 'fill-slate-400 dark:fill-slate-500'}`}
                            textAnchor="middle"
                          >
                            {m}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* HIGHLIGHTED ACTIVE STATS DATA PANEL VIEW BOX */}
                {(() => {
                  const chartDetails: Record<string, { label: string; pub: number; ops: number; views: number; spec: string }> = {
                    'Jan': { label: 'Januari 2026', pub: 3, ops: 24, views: 1200, spec: 'Penyusunan basis kode repositori awal SIKETAGI.' },
                    'Feb': { label: 'Februari 2026', pub: 4, ops: 38, views: 1850, spec: 'Pemetaan sebaran pemeluk agama & GMIST Sangihe.' },
                    'Mar': { label: 'Maret 2026', pub: 6, ops: 52, views: 2500, spec: 'Sertifikasi akreditasi sekolah Protestan & Masjid Tahuna.' },
                    'Apr': { label: 'April 2026', pub: 5, ops: 48, views: 2100, spec: 'Implementasi navigasi filter Leaflet spasial multipat.' },
                    'Mei': { label: 'Mei 2026', pub: publicationStats['Mei'] || 5, ops: 68, views: 3400, spec: 'Evaluasi kepatuhan kerukunan di wilayah Kepulauan Sangihe.' },
                    'Jun': { label: 'Juni 2026', pub: publicationStats['Juni'] || 8, ops: 92, views: 4800, spec: 'Publikasi harmonisasi lintas agama dalam upacara Adat Tulude.' }
                  };
                  const detail = chartDetails[activeChartMonth] || chartDetails['Jun'];

                  return (
                    <div className="mt-2 text-xs grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 dark:bg-slate-950 p-4 border border-slate-205 dark:border-slate-805 rounded-xl transition-colors">
                      <div className="sm:col-span-1 space-y-1">
                        <span className="text-[10px] font-mono text-slate-400 uppercase font-black tracking-wide">Fokus Rilis ({detail.label})</span>
                        <div className="font-bold text-slate-800 dark:text-slate-105">{detail.pub} Rilis Baru</div>
                        <p className="text-4xs text-slate-400 leading-snug">{detail.spec}</p>
                      </div>
                      <div className="sm:col-span-1 space-y-1">
                        <span className="text-[10px] font-mono text-slate-400 uppercase font-black tracking-wide">Tindakan Supervisor</span>
                        <div className="font-black text-sky-600 dark:text-sky-300">{detail.ops} Aksi Audit</div>
                        <p className="text-4xs text-slate-400 leading-snug">Operasi CRUD, validasi pin peta, serta audit rilis berita termonitor langsung.</p>
                      </div>
                      <div className="sm:col-span-1 space-y-1">
                        <span className="text-[10px] font-mono text-slate-400 uppercase font-black tracking-wide">Rasio Keterbacaan</span>
                        <div className="font-black text-slate-850 dark:text-slate-200">{detail.views.toLocaleString('id-ID')} views</div>
                        <p className="text-4xs text-slate-400 leading-snug">Rasio antusiasme warga lokal memantau kabar moderasi kemasyarakatan.</p>
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* Dynamic Activities tracker log lists */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm md:col-span-1 flex flex-col justify-between transition-colors">
                <div>
                  <h4 className="text-xs font-black text-slate-900 dark:text-white font-display mb-3 flex items-center gap-2">
                    <Activity className="w-4.5 h-4.5 text-sky-600" />
                    Catatan Logs SIKETAGI
                  </h4>
                </div>
                
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1 flex-1 text-xs">
                  {activities.map(act => (
                    <div key={act.id} className="text-3xs border-b border-slate-100 dark:border-slate-800 pb-2 flex items-start justify-between gap-3 text-slate-600 dark:text-slate-300 leading-normal">
                      <div className="space-y-1">
                        <p className="font-bold text-slate-805 dark:text-slate-200 leading-tight">{act.message}</p>
                        <span className="text-slate-400 dark:text-slate-500 font-mono block">Operator: <b className="text-slate-600 dark:text-slate-405">{act.operator}</b></span>
                      </div>
                      <span className="text-slate-400 dark:text-slate-500 shrink-0 font-mono italic">{act.time}</span>
                    </div>
                  ))}
                  {activities.length === 0 && (
                    <div className="text-center py-8 text-slate-400 dark:text-slate-600 text-3xs font-mono">
                      Belum ada pencatatan logs aktivitas saat ini.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 2: MANAGEMENT HOUSE OF WORSHIP */}
        {activeTab === 'worship' && (
          <motion.div 
            id="admin-panel-worship" 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-5 transition-colors"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-black text-slate-905 dark:text-white font-display">Daftar Inventori Rumah Ibadah Sangihe</h3>
                <p className="text-3xs text-slate-400 dark:text-slate-500 mt-0.5">Hapus, daftarkan koordinat GIS, atau sesuaikan rekam data administratif tempat ibadah resmi secara terpusat.</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Search input with search icon */}
                <div className="relative">
                  <input
                    id="admin-worship-search"
                    type="text"
                    value={worshipFilter}
                    onChange={e => setWorshipFilter(e.target.value)}
                    placeholder="Cari rumah ibadah..."
                    className="pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs w-48 focus:outline-none focus:ring-1 focus:ring-sky-600 text-slate-800 dark:text-slate-100 transition-colors duration-300"
                  />
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                </div>

                {/* Religion dropdown filter */}
                <select
                  value={religionFilter}
                  onChange={e => setReligionFilter(e.target.value as any)}
                  className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs py-2 px-3.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-sky-600 text-slate-700 dark:text-slate-300 transition-colors duration-300 font-semibold"
                >
                  <option value="Semua">Semua Agama</option>
                  <option value="Islam">Islam</option>
                  <option value="Kristen">Kristen</option>
                  <option value="Katolik">Katolik</option>
                  <option value="Hindu">Hindu</option>
                  <option value="Buddha">Buddha</option>
                  <option value="Khonghucu">Khonghucu</option>
                </select>

                <button
                  id="admin-btn-add-worship"
                  onClick={() => handleOpenWorshipModal('add')}
                  className="px-4 py-2 bg-sky-700 hover:bg-sky-800 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-all duration-300 cursor-pointer shadow-xs"
                >
                  <Plus className="w-4.5 h-4.5" />
                  Tambah Rumah Ibadah
                </button>
              </div>
            </div>

            {/* Worship Spreadsheet table */}
            <div className="overflow-x-auto border border-slate-100 dark:border-slate-805 rounded-xl transition-colors">
              <table className="min-w-full divide-y divide-slate-100 dark:divide-slate-800 text-left text-xs text-slate-705 dark:text-slate-300">
                <thead className="bg-slate-50 dark:bg-slate-950/60 font-mono text-3xs uppercase tracking-wider text-slate-400 dark:text-slate-500 select-none border-b border-slate-100 dark:border-slate-800">
                  <tr>
                    <th className="p-4 font-bold">Rumah Ibadah</th>
                    <th className="p-4 font-bold">Afiliasi / Tipe</th>
                    <th className="p-4 font-bold">Alamat Fisik</th>
                    <th className="p-4 font-bold">Kepala / Imam</th>
                    <th className="p-4 font-bold">Kapasitas</th>
                    <th className="p-4 font-bold text-center">Titik Koordinat GIS</th>
                    <th className="p-4 text-right font-bold">Tindakan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900/30">
                  {filteredWorshipsTable.map(w => (
                    <tr key={w.id} className="hover:bg-slate-55 dark:hover:bg-slate-850/40 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3.5">
                          <div className="w-10 h-8 rounded-lg overflow-hidden shrink-0 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-3xs">
                            <img referrerPolicy="no-referrer" src={w.image} alt="" className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <span className="font-extrabold text-slate-850 dark:text-slate-100 tracking-tight leading-tight block">{w.name}</span>
                            <span className="text-4xs text-slate-405 dark:text-slate-500 font-mono">Didirikan: {w.establishedYear}</span>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="space-y-1">
                          <span className="px-2 py-0.5 rounded text-[9px] font-bold text-white uppercase block w-fit shadow-xs font-mono" style={{ backgroundColor: RELIGION_COLORS[w.religion] }}>
                            {w.religion}
                          </span>
                          <span className="text-4xs text-slate-400 dark:text-slate-500 font-mono block">{w.type}</span>
                        </div>
                      </td>
                      <td className="p-4 text-slate-500 dark:text-slate-400 max-w-[180px] truncate leading-normal" title={w.address}>{w.address}</td>
                      <td className="p-4 font-semibold text-slate-800 dark:text-slate-200">{w.leader}</td>
                      <td className="p-4 font-mono font-bold text-slate-800 dark:text-slate-300">{w.capacity.toLocaleString('id-ID')} jm</td>
                      <td className="p-4 text-center">
                        <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-650 dark:text-slate-400 rounded-lg text-4xs font-mono font-bold inline-block border border-slate-200/40 dark:border-slate-700">
                          {w.coordinates.lat?.toFixed(5) || "0.0"}, {w.coordinates.lng?.toFixed(5) || "0.0"}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleOpenWorshipModal('edit', w)}
                            className="p-2 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl transition-all cursor-pointer shadow-3xs"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Yakin ingin menghapus data "${w.name}" dari direktori?`)) {
                                onDeleteWorship(w.id);
                                onAddActivity(`Menghapus Rumah Ibadah "${w.name}"`, 'delete', 'worship');
                              }
                            }}
                            className="p-2 border border-rose-200 dark:border-rose-950 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-rose-600 dark:text-rose-455 rounded-xl transition-all cursor-pointer shadow-3xs"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredWorshipsTable.length === 0 && (
                    <tr>
                      <td colSpan={7} className="p-10 text-center text-slate-400 dark:text-slate-600 font-mono">
                        Tidak ada tempat ibadah yang cocok dengan kriteria saringan pencarian Anda.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* TAB 3: MANAGEMENT RELIGIOUS SCHOOLS */}
        {activeTab === 'school' && (
          <motion.div 
            id="admin-panel-school" 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-5 transition-colors"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-black text-slate-905 dark:text-white font-display">Registrasi Sekolah & Lembaga Keagamaan</h3>
                <p className="text-3xs text-slate-400 dark:text-slate-500 mt-0.5">Pantau tingkat akreditasi, rasio jumlah murid, kepala sekolah, sertifikasi, serta legalitas operasional SIKETAGI.</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Search inputs */}
                <div className="relative">
                  <input
                    id="admin-school-search"
                    type="text"
                    value={schoolFilter}
                    onChange={e => setSchoolFilter(e.target.value)}
                    placeholder="Cari lembaga / akreditasi..."
                    className="pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs w-48 focus:outline-none focus:ring-1 focus:ring-sky-600 text-slate-800 dark:text-slate-100 transition-colors duration-300"
                  />
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                </div>

                <button
                  id="admin-btn-add-school"
                  onClick={() => handleOpenSchoolModal('add')}
                  className="px-4 py-2 bg-sky-700 hover:bg-sky-800 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-all duration-300 cursor-pointer shadow-xs"
                >
                  <Plus className="w-4.5 h-4.5" />
                  Daftarkan Sekolah
                </button>
              </div>
            </div>

            {/* School Catalog table */}
            <div className="overflow-x-auto border border-slate-100 dark:border-slate-805 rounded-xl transition-colors">
              <table className="min-w-full divide-y divide-slate-100 dark:divide-slate-800 text-left text-xs text-slate-705 dark:text-slate-300">
                <thead className="bg-slate-50 dark:bg-slate-950/60 font-mono text-3xs uppercase tracking-wider text-slate-400 dark:text-slate-500 select-none border-b border-slate-100 dark:border-slate-800">
                  <tr>
                    <th className="p-4 font-bold">Lembaga / Sekolah</th>
                    <th className="p-4 font-bold">Afiliasi</th>
                    <th className="p-4 font-bold">Sertifikasi & Pimpinan</th>
                    <th className="p-4 font-bold">Siswa & Pengajar</th>
                    <th className="p-4 font-bold">Alamat</th>
                    <th className="p-4 font-bold">Status Layanan</th>
                    <th className="p-4 text-right font-bold">Tindakan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900/30">
                  {filteredSchoolsTable.map(s => (
                    <tr key={s.id} className="hover:bg-slate-55 dark:hover:bg-slate-850/40 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3.5">
                          <div className="w-10 h-8 rounded-lg overflow-hidden shrink-0 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-3xs">
                            <img referrerPolicy="no-referrer" src={s.image} alt="" className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <span className="font-extrabold text-slate-850 dark:text-slate-100 tracking-tight leading-tight block">{s.name}</span>
                            <span className="text-4xs text-slate-405 dark:text-slate-500 font-mono">{s.type}</span>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="px-2 py-0.5 rounded text-[9px] font-bold text-white uppercase inline-block shadow-xs font-mono" style={{ backgroundColor: RELIGION_COLORS[s.religion] }}>
                          {s.religion}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-sky-800 dark:text-sky-300 bg-sky-50 dark:bg-slate-800 px-2 py-0.5 rounded border border-sky-200/30 inline-block font-mono">Akreditasi {s.accreditation}</span>
                          <span className="text-slate-500 dark:text-slate-400 block text-4xs">Kepsek: <b className="text-slate-700 dark:text-slate-300">{s.principal}</b></span>
                        </div>
                      </td>
                      <td className="p-4 font-mono text-[11px] text-slate-650 dark:text-slate-300">
                        <span className="font-extrabold text-slate-900 dark:text-white">{s.studentsCount}</span> Siswa <span className="text-slate-400">•</span> <span className="font-semibold">{s.teachersCount}</span> Guru
                      </td>
                      <td className="p-4 text-slate-505 dark:text-slate-400 max-w-[180px] truncate leading-normal" title={s.address}>{s.address}</td>
                      <td className="p-4">
                        <span className={`px-2.5 py-1 text-4xs font-mono font-bold rounded-lg border ${
                          s.status === 'Aktif' 
                            ? 'bg-sky-50 dark:bg-slate-800 text-sky-700 dark:text-sky-300 border-sky-200/50' 
                            : 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-400 border-rose-200/40'
                        }`}>
                          {s.status.toUpperCase()}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleOpenSchoolModal('edit', s)}
                            className="p-2 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl transition-all cursor-pointer shadow-3xs"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Yakin ingin menghapus data "${s.name}"?`)) {
                                onDeleteSchool(s.id);
                                onAddActivity(`Menghapus Sekolah "${s.name}"`, 'delete', 'school');
                              }
                            }}
                            className="p-2 border border-rose-250 dark:border-rose-950 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-rose-600 dark:text-rose-455 rounded-xl transition-all cursor-pointer shadow-3xs"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredSchoolsTable.length === 0 && (
                    <tr>
                      <td colSpan={7} className="p-10 text-center text-slate-400 dark:text-slate-600 font-mono">
                        Tidak ada lokasi sekolah yang cocok dengan kriteria saringan pencarian Anda.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* TAB 4: MANAGEMENT NEWS */}
        {activeTab === 'news' && (
          <motion.div 
            id="admin-panel-news" 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-5 transition-colors"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-black text-slate-905 dark:text-white font-display">Redaksi Informasi & Publikasi Berita</h3>
                <p className="text-3xs text-slate-400 dark:text-slate-500 mt-0.5">Sunting rilis pers moderasi beragama, sesuaikan tajuk utama kementerian, serta pantau animo keterbacaan publik.</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Search inputs */}
                <div className="relative">
                  <input
                    id="admin-news-search"
                    type="text"
                    value={newsFilter}
                    onChange={e => setNewsFilter(e.target.value)}
                    placeholder="Cari tajuk berita..."
                    className="pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs w-48 focus:outline-none focus:ring-1 focus:ring-sky-600 text-slate-800 dark:text-slate-100 transition-colors duration-300"
                  />
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                </div>

                <button
                  id="admin-btn-add-news"
                  onClick={() => handleOpenNewsModal('add')}
                  className="px-4 py-2 bg-sky-700 hover:bg-sky-800 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-all duration-300 cursor-pointer shadow-xs"
                >
                  <Plus className="w-4.5 h-4.5" />
                  Buat Rilis Baru
                </button>
              </div>
            </div>

            {/* News Redactor table */}
            <div className="overflow-x-auto border border-slate-100 dark:border-slate-805 rounded-xl transition-colors">
              <table className="min-w-full divide-y divide-slate-100 dark:divide-slate-800 text-left text-xs text-slate-705 dark:text-slate-300">
                <thead className="bg-slate-50 dark:bg-slate-950/60 font-mono text-3xs uppercase tracking-wider text-slate-400 dark:text-slate-500 select-none border-b border-slate-100 dark:border-slate-800">
                  <tr>
                    <th className="p-4 font-bold">Judul Pers & Deskripsi Ringkas</th>
                    <th className="p-4 font-bold">Rubrikasi</th>
                    <th className="p-4 font-bold">Tanggal Kirim</th>
                    <th className="p-4 font-bold">Wartawan Redaksi</th>
                    <th className="p-4 font-mono font-bold">Pembaca (Views)</th>
                    <th className="p-4 text-right font-bold">Tindakan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900/30">
                  {filteredNewsTable.map(item => (
                    <tr key={item.id} className="hover:bg-slate-55 dark:hover:bg-slate-850/40 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3.5">
                          <div className="w-12 h-9 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-3xs shrink-0">
                            <img referrerPolicy="no-referrer" src={item.image} alt="" className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <span className="font-extrabold text-slate-850 dark:text-slate-100 tracking-tight leading-snug line-clamp-1 block max-w-sm">{item.title}</span>
                            <span className="text-4xs text-slate-400 dark:text-slate-500 line-clamp-1 block leading-relaxed">{item.summary}</span>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-sky-50 dark:bg-slate-800 text-sky-700 dark:text-sky-300 border border-sky-100 dark:border-slate-700/60 font-mono shadow-3xs uppercase">
                          {item.category}
                        </span>
                      </td>
                      <td className="p-4 font-mono text-slate-500 dark:text-slate-405">{item.date}</td>
                      <td className="p-4 font-extrabold text-slate-800 dark:text-slate-205">{item.author}</td>
                      <td className="p-4 font-mono text-slate-850 dark:text-slate-200 font-black flex items-center gap-1.5 mt-2.5">
                        <span className="w-1.5 h-1.5 bg-sky-500 rounded-full inline-block" />
                        {item.views.toLocaleString('id-ID')} views
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleOpenNewsModal('edit', item)}
                            className="p-2 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl transition-all cursor-pointer shadow-3xs"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Yakin mendelete naskah berita "${item.title.substring(0, 30)}..."?`)) {
                                onDeleteNews(item.id);
                                onAddActivity(`Menghapus artikel "${item.title.substring(0, 20)}..."`, 'delete', 'news');
                              }
                            }}
                            className="p-2 border border-rose-200 dark:border-rose-950 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-rose-600 dark:text-rose-455 rounded-xl transition-all cursor-pointer shadow-3xs"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredNewsTable.length === 0 && (
                    <tr>
                      <td colSpan={6} className="p-10 text-center text-slate-400 dark:text-slate-600 font-mono">
                        Tidak ada naskah tulisan atau artikel yang cocok.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </div>

      {/* MODAL EDIT/ADD: WORSHIP */}
      {worshipModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <form 
            onSubmit={handleSubmitWorship}
            className="bg-white w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl border border-slate-100 max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-250 font-sans"
          >
            <div className="bg-slate-900 px-5 py-4 text-white flex items-center justify-between shrink-0">
              <h4 className="text-xs font-bold uppercase tracking-wider font-mono">
                {worshipModal.mode === 'add' ? '🔴 Daftarkan Rumah Ibadah Baru' : '⚙️ Rubah Detail Rumah Ibadah'}
              </h4>
              <button type="button" onClick={() => setWorshipModal(null)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4 text-xs text-slate-700">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1 col-span-2">
                  <label className="text-4xs font-semibold text-slate-400 uppercase font-mono tracking-wider block">Nama Institusi *</label>
                  <input 
                    type="text" 
                    value={wName} 
                    onChange={e => setWName(e.target.value)} 
                    placeholder="Contoh: Masjid Al-Istiqomah" 
                    className="w-full pl-3 pr-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:border-slate-450" 
                    required 
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-4xs font-semibold text-slate-400 uppercase font-mono tracking-wider block">Kategori Ibadah</label>
                  <select 
                    value={wType} 
                    onChange={e => setWType(e.target.value as any)}
                    className="w-full bg-white px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none"
                  >
                    <option value="Masjid">Masjid</option>
                    <option value="Gereja Kristen">Gereja Kristen</option>
                    <option value="Gereja Katolik">Gereja Katolik</option>
                    <option value="Pura">Pura</option>
                    <option value="Vihara">Vihara</option>
                    <option value="Klenteng">Klenteng</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-4xs font-semibold text-slate-400 uppercase font-mono tracking-wider block">Afiliasi Agama</label>
                  <select 
                    value={wReligion} 
                    onChange={e => setWReligion(e.target.value as any)}
                    className="w-full bg-white px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none"
                  >
                    <option value="Islam">Islam</option>
                    <option value="Kristen">Kristen</option>
                    <option value="Katolik">Katolik</option>
                    <option value="Hindu">Hindu</option>
                    <option value="Buddha">Buddha</option>
                    <option value="Khonghucu">Khonghucu</option>
                  </select>
                </div>

                <div className="space-y-1 col-span-2">
                  <label className="text-4xs font-semibold text-slate-400 uppercase font-mono tracking-wider block">Alamat Tapak Fisik *</label>
                  <input 
                    type="text" 
                    value={wAddress} 
                    onChange={e => setWAddress(e.target.value)} 
                    placeholder="Jl. Merdeka No. 12, Kelurahan Asri..." 
                    className="w-full pl-3 pr-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none" 
                    required 
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-4xs font-semibold text-slate-400 uppercase font-mono tracking-wider block">Nama Imam / Pendeta / Pemimpin *</label>
                  <input 
                    type="text" 
                    value={wLeader} 
                    onChange={e => setWLeader(e.target.value)} 
                    placeholder="Contoh: K.H. Ahmad Dahlan" 
                    className="w-full pl-3 pr-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none" 
                    required 
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-4xs font-semibold text-slate-400 uppercase font-mono tracking-wider block">No. Telepon Kantor</label>
                  <input 
                    type="text" 
                    value={wContact} 
                    onChange={e => setWContact(e.target.value)} 
                    placeholder="(021) xxxxxxxx" 
                    className="w-full pl-3 pr-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none" 
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-4xs font-semibold text-slate-400 uppercase font-mono tracking-wider block">Kapasitas Umat (Sore Hari)</label>
                  <input 
                    type="number" 
                    value={wCapacity} 
                    onChange={e => setWCapacity(Number(e.target.value))} 
                    className="w-full pl-3 pr-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none" 
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-4xs font-semibold text-slate-400 uppercase font-mono tracking-wider block">Tahun Berdiri Masehi</label>
                  <input 
                    type="number" 
                    value={wYear} 
                    onChange={e => setWYear(Number(e.target.value))} 
                    className="w-full pl-3 pr-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none" 
                  />
                </div>

                          {/* GIS INTEGRATIVE GEOGRAPHIC COORDINATE PICKER */}
                <div className="col-span-2 space-y-3">
                  <label className="text-4xs font-bold text-slate-500 uppercase font-mono block">
                    🌐 Titik Koordinat Peta GIS Aktif
                  </label>
                  <CoordinatePickerMap 
                    lat={wLat} 
                    lng={wLng} 
                    onChange={(lat, lng) => {
                      setWLat(lat);
                      setWLng(lng);
                    }} 
                  />
                  <div className="grid grid-cols-2 gap-3 bg-white p-2.5 rounded-lg border border-slate-100">
                    <div>
                      <label className="text-4xs font-semibold text-slate-400 uppercase font-mono block mb-1">Garis Lintang (Latitude)</label>
                      <input 
                        type="number" 
                        step="any"
                        value={wLat} 
                        onChange={e => setWLat(Number(e.target.value))} 
                        className="w-full pl-3 pr-3 py-1 border border-slate-200 rounded-lg focus:outline-none focus:border-slate-450 text-xs font-mono" 
                        required
                      />
                    </div>
                    <div>
                      <label className="text-4xs font-semibold text-slate-400 uppercase font-mono block mb-1">Garis Bujur (Longitude)</label>
                      <input 
                        type="number" 
                        step="any"
                        value={wLng} 
                        onChange={e => setWLng(Number(e.target.value))} 
                        className="w-full pl-3 pr-3 py-1 border border-slate-200 rounded-lg focus:outline-none focus:border-slate-450 text-xs font-mono" 
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* FILE UPLOADER FROM PC & IMAGE PREVIEW SYSTEM */}
                <div className="col-span-2 space-y-1">
                  <label className="text-4xs font-semibold text-slate-400 uppercase font-mono tracking-wider block">Gambar Sarana Rumah Ibadah (Upload dari PC / URL)</label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input 
                      type="text" 
                      value={wImg} 
                      onChange={e => setWImg(e.target.value)} 
                      placeholder="Masukkan URL Gambar atau Pilih dari PC..." 
                      className="flex-1 pl-3 pr-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none text-xs" 
                    />
                    <label className="cursor-pointer bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-lg border border-slate-200 flex items-center justify-center gap-1.5 text-4xs uppercase tracking-wider font-mono font-bold transition-all whitespace-nowrap shrink-0">
                      <Upload className="w-3.5 h-3.5 text-slate-500" />
                      Pilih dari PC
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            readLocalImage(file, setWImg);
                          }
                        }} 
                        className="hidden" 
                      />
                    </label>
                  </div>
                  {wImg && (
                    <div className="mt-2.5 relative w-24 h-16 rounded-lg overflow-hidden border border-slate-200 shadow-sm group">
                      <img src={wImg} className="w-full h-full object-cover" />
                      <button 
                        type="button" 
                        onClick={() => setWImg('')} 
                        className="absolute inset-0 bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Hapus gambar"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="col-span-2 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <label className="text-4xs font-bold text-slate-500 uppercase font-mono tracking-wider block">
                        Data Jemaat / Umat Terdaftar
                      </label>
                      <p className="text-3xs text-slate-400 mt-1">
                        Data ini dipakai untuk infografis statistik pendidikan, pekerjaan, umur, dan sebaran jemaat.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleAddWorshipMember}
                      className="px-3 py-2 rounded-lg bg-sky-700 text-white text-4xs font-mono font-bold uppercase flex items-center justify-center gap-1.5 cursor-pointer hover:bg-sky-800"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Tambah Jemaat
                    </button>
                  </div>

                  {wMembers.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-slate-300 bg-white p-4 text-center text-3xs text-slate-400">
                      Belum ada data jemaat. Tambahkan data untuk memperkaya halaman statistik.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {wMembers.map((member, index) => (
                        <div key={member.id} className="rounded-xl border border-slate-200 bg-white p-3 space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-4xs font-mono font-bold uppercase text-slate-400">
                              Jemaat #{index + 1}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleDeleteWorshipMember(member.id)}
                              className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                              title="Hapus jemaat"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="text-4xs font-semibold text-slate-400 uppercase font-mono block mb-1">Nama Lengkap</label>
                              <input
                                type="text"
                                value={member.name}
                                onChange={e => handleUpdateWorshipMember(member.id, 'name', e.target.value)}
                                className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none text-xs"
                                placeholder="Nama jemaat"
                              />
                            </div>
                            <div>
                              <label className="text-4xs font-semibold text-slate-400 uppercase font-mono block mb-1">Tempat Lahir</label>
                              <input
                                type="text"
                                value={member.birthPlace}
                                onChange={e => handleUpdateWorshipMember(member.id, 'birthPlace', e.target.value)}
                                className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none text-xs"
                                placeholder="Contoh: Tahuna"
                              />
                            </div>
                            <div>
                              <label className="text-4xs font-semibold text-slate-400 uppercase font-mono block mb-1">Tanggal Lahir</label>
                              <input
                                type="date"
                                value={member.birthDate}
                                onChange={e => handleUpdateWorshipMember(member.id, 'birthDate', e.target.value)}
                                className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none text-xs font-mono"
                              />
                            </div>
                            <div>
                              <label className="text-4xs font-semibold text-slate-400 uppercase font-mono block mb-1">Pekerjaan</label>
                              <input
                                type="text"
                                value={member.occupation}
                                onChange={e => handleUpdateWorshipMember(member.id, 'occupation', e.target.value)}
                                className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none text-xs"
                                placeholder="Petani, ASN, Wiraswasta..."
                              />
                            </div>
                            <div>
                              <label className="text-4xs font-semibold text-slate-400 uppercase font-mono block mb-1">Pendidikan</label>
                              <select
                                value={member.education}
                                onChange={e => handleUpdateWorshipMember(member.id, 'education', e.target.value)}
                                className="w-full bg-white px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none text-xs"
                              >
                                <option value="">Pilih pendidikan</option>
                                <option value="SD">SD</option>
                                <option value="SMP">SMP</option>
                                <option value="SMA/SMK">SMA/SMK</option>
                                <option value="D3">D3</option>
                                <option value="S1">S1</option>
                                <option value="S2">S2</option>
                                <option value="S3">S3</option>
                              </select>
                            </div>
                            <div>
                              <label className="text-4xs font-semibold text-slate-400 uppercase font-mono block mb-1">Alamat</label>
                              <input
                                type="text"
                                value={member.address}
                                onChange={e => handleUpdateWorshipMember(member.id, 'address', e.target.value)}
                                className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none text-xs"
                                placeholder="Alamat domisili"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-1 col-span-2">
                  <label className="text-4xs font-semibold text-slate-400 uppercase font-mono tracking-wider block">Deskripsi Sejarah Singkat</label>
                  <textarea 
                    value={wDesc} 
                    onChange={e => setWDesc(e.target.value)} 
                    className="w-full pl-3 pr-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none h-16" 
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-4xs font-semibold text-slate-400 uppercase font-mono tracking-wider block">Verifikasi Legalitas</label>
                  <select 
                    value={wStatus} 
                    onChange={e => setWStatus(e.target.value as any)}
                    className="w-full bg-white px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none"
                  >
                    <option value="Terverifikasi">Terverifikasi</option>
                    <option value="Proses Validasi">Proses Validasi</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-2 shrink-0">
              <button 
                type="button" 
                onClick={() => setWorshipModal(null)}
                className="px-4 py-2 border border-slate-200 hover:bg-slate-100 rounded-lg text-xs font-semibold cursor-pointer"
              >
                Batalkan
              </button>
              <button 
                type="submit" 
                className="px-5 py-2 bg-sky-700 hover:bg-sky-800 text-white rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer"
              >
                <CheckCircle className="w-4 h-4" />
                Simpan Data
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL EDIT/ADD: SCHOOL */}
      {schoolModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200 font-sans">
          <form 
            onSubmit={handleSubmitSchool}
            className="bg-white w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl border border-slate-100 max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-200"
          >
            <div className="bg-slate-900 px-5 py-4 text-white flex items-center justify-between shrink-0">
              <h4 className="text-xs font-bold uppercase tracking-wider font-mono">
                {schoolModal.mode === 'add' ? '🏫 Daftarkan Sekolah / Madrasah Baru' : '⚙️ Rubah Detail Sekolah'}
              </h4>
              <button type="button" onClick={() => setSchoolModal(null)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4 text-xs text-slate-700">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1 col-span-2">
                  <label className="text-4xs font-semibold text-slate-400 uppercase font-mono tracking-wider block">Nama Sekolah *</label>
                  <input 
                    type="text" 
                    value={sName} 
                    onChange={e => setSName(e.target.value)} 
                    placeholder="Contoh: Madrasah Aliyah Negeri 3 Surabaya" 
                    className="w-full pl-3 pr-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none" 
                    required 
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-4xs font-semibold text-slate-400 uppercase font-mono tracking-wider block">Tingkatan Kategori</label>
                  <select 
                    value={sType} 
                    onChange={e => setSType(e.target.value as any)}
                    className="w-full bg-white px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none"
                  >
                    <option value="Madrasah">Madrasah (Islam)</option>
                    <option value="Sekolah Kristen">Sekolah Kristen</option>
                    <option value="Sekolah Katolik">Sekolah Katolik</option>
                    <option value="Pasraman">Pasraman (Hindu)</option>
                    <option value="Dhammasekha">Dhammasekha (Buddha)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-4xs font-semibold text-slate-400 uppercase font-mono tracking-wider block">Afiliasi Agama</label>
                  <select 
                    value={sReligion} 
                    onChange={e => setSReligion(e.target.value as any)}
                    className="w-full bg-white px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none"
                  >
                    <option value="Islam">Islam</option>
                    <option value="Kristen">Kristen</option>
                    <option value="Katolik">Katolik</option>
                    <option value="Hindu">Hindu</option>
                    <option value="Buddha">Buddha</option>
                    <option value="Khonghucu">Khonghucu</option>
                  </select>
                </div>

                <div className="space-y-1 col-span-2">
                  <label className="text-4xs font-semibold text-slate-400 uppercase font-mono tracking-wider block">Alamat Sekolah Lengkap *</label>
                  <input 
                    type="text" 
                    value={sAddress} 
                    onChange={e => setSAddress(e.target.value)} 
                    placeholder="Jl. Gajah Mada No. 45, Komplek Keagamaan..." 
                    className="w-full pl-3 pr-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none" 
                    required 
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-4xs font-semibold text-slate-400 uppercase font-mono tracking-wider block">Kepala Sekolah / Dekan *</label>
                  <input 
                    type="text" 
                    value={sPrincipal} 
                    onChange={e => setSPrincipal(e.target.value)} 
                    placeholder="Contoh: Dra. Sri Wahyuni, M.Si" 
                    className="w-full pl-3 pr-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none" 
                    required 
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-4xs font-semibold text-slate-400 uppercase font-mono tracking-wider block">Akreditasi</label>
                  <select 
                    value={sAccreditation} 
                    onChange={e => setSAccreditation(e.target.value as any)}
                    className="w-full bg-white px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none"
                  >
                    <option value="A">Grade A</option>
                    <option value="B">Grade B</option>
                    <option value="C">Grade C</option>
                    <option value="Belum Terakreditasi">Belum Terakreditasi</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-4xs font-semibold text-slate-400 uppercase font-mono tracking-wider block">Jumlah Siswa / Siswi</label>
                  <input 
                    type="number" 
                    value={sStudents} 
                    onChange={e => setSStudents(Number(e.target.value))} 
                    className="w-full pl-3 pr-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none" 
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-4xs font-semibold text-slate-400 uppercase font-mono tracking-wider block">Jumlah Guru Pengajar</label>
                  <input 
                    type="number" 
                    value={sTeachers} 
                    onChange={e => setSTeachers(Number(e.target.value))} 
                    className="w-full pl-3 pr-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none" 
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-4xs font-semibold text-slate-400 uppercase font-mono tracking-wider block">No. Telpon Administrasi</label>
                  <input 
                    type="text" 
                    value={sContact} 
                    onChange={e => setSContact(e.target.value)} 
                    placeholder="(031) xxxxxxx" 
                    className="w-full pl-3 pr-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none" 
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-4xs font-semibold text-slate-400 uppercase font-mono tracking-wider block">Status Izin Operasional</label>
                  <select 
                    value={sStatus} 
                    onChange={e => setSStatus(e.target.value as any)}
                    className="w-full bg-white px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none"
                  >
                    <option value="Aktif">Aktif</option>
                    <option value="Pengajuan Izin">Pengajuan Izin</option>
                    <option value="Non-Aktif">Non-Aktif</option>
                  </select>
                </div>

                {/* GIS INTEGRATIVE GEOGRAPHIC COORDINATE PICKER */}
                <div className="col-span-2 space-y-3">
                  <label className="text-4xs font-bold text-slate-500 uppercase font-mono block">
                    🌐 Titik Koordinat Peta GIS Aktif Lembaga
                  </label>
                  <CoordinatePickerMap 
                    lat={sLat} 
                    lng={sLng} 
                    onChange={(lat, lng) => {
                      setSLat(lat);
                      setSLng(lng);
                    }} 
                  />
                  <div className="grid grid-cols-2 gap-3 bg-white p-2.5 rounded-lg border border-slate-100">
                    <div>
                      <label className="text-4xs font-semibold text-slate-400 uppercase font-mono block mb-1">Garis Lintang (Latitude)</label>
                      <input 
                        type="number" 
                        step="any"
                        value={sLat} 
                        onChange={e => setSLat(Number(e.target.value))} 
                        className="w-full pl-3 pr-3 py-1 border border-slate-200 rounded-lg focus:outline-none focus:border-slate-450 text-xs font-mono" 
                        required
                      />
                    </div>
                    <div>
                      <label className="text-4xs font-semibold text-slate-400 uppercase font-mono block mb-1">Garis Bujur (Longitude)</label>
                      <input 
                        type="number" 
                        step="any"
                        value={sLng} 
                        onChange={e => setSLng(Number(e.target.value))} 
                        className="w-full pl-3 pr-3 py-1 border border-slate-200 rounded-lg focus:outline-none focus:border-slate-450 text-xs font-mono" 
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* FILE UPLOADER FROM PC & IMAGE PREVIEW SYSTEM */}
                <div className="col-span-2 space-y-1">
                  <label className="text-4xs font-semibold text-slate-400 uppercase font-mono tracking-wider block">Gambar Banner Lembaga (Upload dari PC / URL)</label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input 
                      type="text" 
                      value={sImg} 
                      onChange={e => setSImg(e.target.value)} 
                      placeholder="Masukkan URL Cover atau Pilih dari PC..." 
                      className="flex-1 pl-3 pr-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none text-xs" 
                    />
                    <label className="cursor-pointer bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-lg border border-slate-200 flex items-center justify-center gap-1.5 text-4xs uppercase tracking-wider font-mono font-bold transition-all whitespace-nowrap shrink-0">
                      <Upload className="w-3.5 h-3.5 text-slate-500" />
                      Pilih dari PC
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            readLocalImage(file, setSImg);
                          }
                        }} 
                        className="hidden" 
                      />
                    </label>
                  </div>
                  {sImg && (
                    <div className="mt-2.5 relative w-24 h-16 rounded-lg overflow-hidden border border-slate-200 shadow-sm group">
                      <img src={sImg} className="w-full h-full object-cover" />
                      <button 
                        type="button" 
                        onClick={() => setSImg('')} 
                        className="absolute inset-0 bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Hapus gambar"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-2 shrink-0">
              <button 
                type="button" 
                onClick={() => setSchoolModal(null)}
                className="px-4 py-2 border border-slate-200 rounded-lg text-xs font-semibold cursor-pointer"
              >
                Batalkan
              </button>
              <button 
                type="submit" 
                className="px-5 py-2 bg-sky-700 hover:bg-sky-800 text-white rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer"
              >
                <CheckCircle className="w-4 h-4" />
                Simpan Lembaga
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL EDIT/ADD: NEWS */}
      {newsModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200 font-sans">
          <form 
            onSubmit={handleSubmitNews}
            className="bg-white w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl border border-slate-100 max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-200"
          >
            <div className="bg-slate-900 px-5 py-4 text-white flex items-center justify-between shrink-0">
              <h4 className="text-xs font-bold uppercase tracking-wider font-mono">
                {newsModal.mode === 'add' ? '✍️ Terbitkan Rilis Pers Baru' : '⚙️ Update Materi Rilis Pers'}
              </h4>
              <button type="button" onClick={() => setNewsModal(null)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4 text-xs text-slate-700">
              <div className="space-y-1">
                <label className="text-4xs font-semibold text-slate-400 uppercase font-mono tracking-wider block">Judul Berita Utama *</label>
                <input 
                  type="text" 
                  value={nTitle} 
                  onChange={e => setNTitle(e.target.value)} 
                  placeholder="Masukkan judul menarik..." 
                  className="w-full pl-3 pr-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:border-slate-400" 
                  required 
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-4xs font-semibold text-slate-400 uppercase font-mono tracking-wider block">Rubrik Kategori</label>
                  <select 
                    value={nCategory} 
                    onChange={e => setNCategory(e.target.value as any)}
                    className="w-full bg-white px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none"
                  >
                    <option value="Moderasi Beragama">Moderasi Beragama</option>
                    <option value="Pendidikan">Pendidikan</option>
                    <option value="Kegiatan">Kegiatan</option>
                    <option value="Pengumuman">Pengumuman</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-4xs font-semibold text-slate-400 uppercase font-mono tracking-wider block">Wartawan / Penulis</label>
                  <input 
                    type="text" 
                    value={nAuthor} 
                    onChange={e => setNAuthor(e.target.value)} 
                    placeholder="Nama Jurnalis..." 
                    className="w-full pl-3 pr-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none" 
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-4xs font-semibold text-slate-400 uppercase font-mono tracking-wider block">Tanggal Terbit</label>
                  <input 
                    type="date" 
                    value={nDate} 
                    onChange={e => setNDate(e.target.value)} 
                    className="w-full pl-3 pr-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none font-mono" 
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-4xs font-semibold text-slate-400 uppercase font-mono tracking-wider block">Ilustrasi Foto Berita</label>
                  <div className="flex flex-col gap-2">
                    <input 
                      type="text" 
                      value={nImg} 
                      onChange={e => setNImg(e.target.value)} 
                      placeholder="URL gambar atau upload dari PC..." 
                      className="w-full pl-3 pr-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none" 
                    />
                    <label className="cursor-pointer bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-lg border border-slate-200 flex items-center justify-center gap-1.5 text-4xs uppercase tracking-wider font-mono font-bold transition-all whitespace-nowrap">
                      <Upload className="w-3.5 h-3.5 text-slate-500" />
                      Pilih Foto Lokal
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            readLocalImage(file, setNImg);
                          }
                        }} 
                        className="hidden" 
                      />
                    </label>
                  </div>
                  {nImg && (
                    <div className="mt-2.5 relative w-full h-28 rounded-lg overflow-hidden border border-slate-200 shadow-sm group bg-slate-100">
                      <img src={nImg} alt="Preview foto berita" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      <button 
                        type="button" 
                        onClick={() => setNImg('')} 
                        className="absolute inset-0 bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Hapus gambar berita"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-4xs font-semibold text-slate-400 uppercase font-mono tracking-wider block">Abstrak Ringkasan Pembuka *</label>
                <textarea 
                  value={nSummary} 
                  onChange={e => setNSummary(e.target.value)} 
                  placeholder="Torehkan ringkasan 2-3 baris untuk kartu list depan..."
                  className="w-full pl-3 pr-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none h-16" 
                  required 
                />
              </div>

              <div className="space-y-1">
                <label className="text-4xs font-semibold text-slate-400 uppercase font-mono tracking-wider block">Materi Berita Lengkap *</label>
                <textarea 
                  value={nContent} 
                  onChange={e => setNContent(e.target.value)} 
                  placeholder="Gunakan spasi baris ganda (double-enter) untuk memisahkan antar paragraf artikel."
                  className="w-full pl-3 pr-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none h-44 font-sans leading-relaxed" 
                  required 
                />
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-2 shrink-0">
              <button 
                type="button" 
                onClick={() => setNewsModal(null)}
                className="px-4 py-2 border border-slate-200 rounded-lg text-xs font-semibold cursor-pointer"
              >
                Batalkan
              </button>
              <button 
                type="submit" 
                className="px-5 py-2 bg-sky-700 hover:bg-sky-800 text-white rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer"
              >
                <CheckCircle className="w-4 h-4" />
                Menerbitkan Rilis
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
