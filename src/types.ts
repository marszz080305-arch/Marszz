export type Religion = 'Islam' | 'Kristen' | 'Katolik' | 'Hindu' | 'Buddha' | 'Khonghucu';

export interface WorshipMember {
  id: string;
  worshipId: string;
  name: string;
  birthPlace: string;
  birthDate: string;
  address: string;
  occupation: string;
  education: string;
}

export interface HouseOfWorship {
  id: string;
  name: string;
  type: 'Masjid' | 'Gereja Kristen' | 'Gereja Katolik' | 'Pura' | 'Vihara' | 'Klenteng';
  religion: Religion;
  address: string;
  leader: string;
  contact: string;
  capacity: number;
  coordinates: { x: number; y: number; lat?: number; lng?: number }; // Percentage position on the SVG map or GIS
  image: string;
  description: string;
  establishedYear: number;
  status: 'Terverifikasi' | 'Proses Validasi';
  members?: WorshipMember[];
}

export interface ReligiousSchool {
  id: string;
  name: string;
  type: 'Madrasah' | 'Sekolah Kristen' | 'Sekolah Katolik' | 'Pasraman' | 'Dhammasekha' | 'Nava Dhammasekha';
  religion: Religion;
  address: string;
  principal: string;
  contact: string;
  accreditation: 'A' | 'B' | 'C' | 'Belum Terakreditasi';
  studentsCount: number;
  teachersCount: number;
  coordinates: { x: number; y: number; lat?: number; lng?: number }; // Percentage position on the SVG map or GIS
  image: string;
  status: 'Aktif' | 'Pengajuan Izin' | 'Non-Aktif';
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: 'Moderasi Beragama' | 'Pendidikan' | 'Kegiatan' | 'Pengumuman';
  date: string; // YYYY-MM-DD
  author: string;
  image: string;
  views: number;
}

export interface RegionStat {
  id: string;
  region: string;
  mosques: number;
  christianChurches: number;
  catholicChurches: number;
  hinduTemples: number;
  buddhistTemples: number;
  confucianTemples: number;
  schools: number;
  harmonyIndex: number; // Scale out of 100
}

export interface AdminActivity {
  id: string;
  type: 'create' | 'edit' | 'delete' | 'system';
  target: 'worship' | 'school' | 'news' | 'system';
  message: string;
  time: string; // relative units e.g. "5 menit lalu"
  operator: string;
}
