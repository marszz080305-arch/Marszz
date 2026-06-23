import React, { useState, useMemo } from 'react';
import { 
  Building2, 
  School, 
  Search, 
  MapPin, 
  User, 
  Phone, 
  Users, 
  CheckCircle, 
  Clock, 
  Award, 
  X,
  Info
} from 'lucide-react';
import { HouseOfWorship, ReligiousSchool, Religion } from '../types';
import { RELIGION_COLORS } from '../data';

interface DirectoryTabProps {
  worships: HouseOfWorship[];
  schools: ReligiousSchool[];
}

export default function DirectoryTab({ worships, schools }: DirectoryTabProps) {
  const [activeSegment, setActiveSegment] = useState<'worship' | 'school'>('worship');
  const [selectedReligion, setSelectedReligion] = useState<Religion | 'Semua'>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal popover details state
  const [activeModalItem, setActiveModalItem] = useState<{
    type: 'worship' | 'school';
    data: any;
  } | null>(null);

  // Filter worships
  const filteredWorships = useMemo(() => {
    return worships.filter(w => {
      const matchesReligion = selectedReligion === 'Semua' || w.religion === selectedReligion;
      const matchesSearch = w.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            w.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            w.leader.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesReligion && matchesSearch;
    });
  }, [worships, selectedReligion, searchQuery]);

  // Filter schools
  const filteredSchools = useMemo(() => {
    return schools.filter(s => {
      const matchesReligion = selectedReligion === 'Semua' || s.religion === selectedReligion;
      const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            s.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            s.principal.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            s.type.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesReligion && matchesSearch;
    });
  }, [schools, selectedReligion, searchQuery]);

  return (
    <div id="directory-tab" className="space-y-6 font-sans">
      {/* Top Banner section */}
      <div className="bg-slate-900 text-white p-6 rounded-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Abstract background graphics */}
        <div className="absolute inset-0 bg-radial-gradient(ellipse_at_top_right,var(--color-sky-500),transparent) opacity-30" />
        <div className="relative z-10">
          <h2 className="text-xl font-display font-medium">Direktori Layanan Publik Keagamaan</h2>
          <p className="text-slate-300 text-xs mt-1 max-w-xl">
            Sistem informasi klasifikasi legalitas tempat ibadah dan lembaga pendidikan koordinasi Direktorat Jenderal Bimas Agama Kementerian Republik Indonesia.
          </p>
        </div>

        {/* Tab Switcher Segment inside banner */}
        <div className="relative z-10 flex bg-slate-800/70 p-1 rounded-lg border border-slate-700 self-start md:self-auto">
          <button
            id="dir-tab-worship"
            onClick={() => { setActiveSegment('worship'); setSearchQuery(''); }}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-all flex items-center gap-1.5 ${
              activeSegment === 'worship'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            Rumah Ibadah
          </button>
          <button
            id="dir-tab-school"
            onClick={() => { setActiveSegment('school'); setSearchQuery(''); }}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-all flex items-center gap-1.5 ${
              activeSegment === 'school'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <School className="w-3.5 h-3.5" />
            Sekolah Agama
          </button>
        </div>
      </div>

      {/* Advanced search widget, pills and counts */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-3xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Religion filter pills */}
        <div className="flex flex-wrap gap-1.5">
          {(['Semua', 'Islam', 'Kristen', 'Katolik', 'Hindu', 'Buddha', 'Khonghucu'] as const).map(religion => (
            <button
              key={religion}
              onClick={() => setSelectedReligion(religion)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
                selectedReligion === religion
                  ? 'bg-slate-800 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-800'
              }`}
            >
              {religion}
            </button>
          ))}
        </div>

        {/* Search bar inputs */}
        <div className="relative w-full md:w-80 shrink-0">
          <input
            id="dir-search"
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder={
              activeSegment === 'worship' 
                ? 'Cari nama masjid, gereja, kiai...' 
                : 'Cari nama madrasah, kepsek, akreditasi...'
            }
            className="w-full text-xs pl-9 pr-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-slate-400"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
        </div>
      </div>

      {/* Category header and Counter metrics */}
      <div className="flex items-center justify-between text-xs px-1">
        <span className="font-semibold text-slate-400 uppercase tracking-wider font-display">
          Daftar Terkatalog ({activeSegment === 'worship' ? filteredWorships.length : filteredSchools.length} Item)
        </span>
        <span className="text-slate-500 italic">Klik kartu untuk profil administrasi lengkap</span>
      </div>

      {/* Grid listing content */}
      {activeSegment === 'worship' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredWorships.map(w => (
            <div 
              key={w.id} 
              onClick={() => setActiveModalItem({ type: 'worship', data: w })}
              className="bg-white rounded-xl border border-slate-200 shadow-3xs overflow-hidden hover:shadow-md hover:border-slate-350 transition-all cursor-pointer flex flex-col group"
            >
              <div className="h-40 w-full bg-slate-150 relative overflow-hidden">
                <img 
                  referrerPolicy="no-referrer"
                  src={w.image} 
                  alt={w.name}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                <span 
                  className="absolute top-3 left-3 px-2 py-0.5 text-4xs font-mono tracking-wider font-semibold text-white rounded-md uppercase"
                  style={{ backgroundColor: RELIGION_COLORS[w.religion] }}
                >
                  {w.religion}
                </span>

                {/* Status Badges */}
                <span className={`absolute top-3 right-3 px-2 py-0.5 text-4xs font-semibold rounded-md border flex items-center gap-1 ${
                  w.status === 'Terverifikasi' 
                    ? 'bg-sky-50 text-sky-700 border-sky-200' 
                    : 'bg-amber-50 text-amber-700 border-amber-200'
                }`}>
                  {w.status === 'Terverifikasi' ? (
                    <CheckCircle className="w-2.5 h-2.5 text-sky-600" />
                  ) : (
                    <Clock className="w-2.5 h-2.5 text-amber-600" />
                  )}
                  {w.status}
                </span>

                <div className="absolute bottom-2.5 left-3 right-3 text-white">
                  <span className="text-4xs uppercase tracking-wider block opacity-75 font-mono">{w.type}</span>
                  <h3 className="font-bold text-sm tracking-tight font-display line-clamp-1 leading-tight">{w.name}</h3>
                </div>
              </div>

              {/* Card Meta details */}
              <div className="p-4 flex-1 flex flex-col justify-between gap-3 text-2xs. text-slate-500">
                <div className="space-y-1.5 flex-1">
                  <p className="line-clamp-2 text-slate-400 text-xs italic">
                    "{w.description}"
                  </p>

                  <div className="flex items-start gap-1 text-slate-600 pt-1.5 border-t border-slate-50 mt-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                    <span className="line-clamp-1">{w.address}</span>
                  </div>

                  <div className="flex items-center gap-1.5 text-slate-600">
                    <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>Pimpinan: <span className="font-semibold text-slate-700">{w.leader}</span></span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-3xs font-mono text-slate-400">
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    <span>Kapasitas: {w.capacity.toLocaleString('id-ID')}</span>
                  </span>
                  <span>Berdiri: Th {w.establishedYear}</span>
                </div>
              </div>
            </div>
          ))}

          {filteredWorships.length === 0 && (
            <div className="col-span-full bg-white p-12 text-center border border-slate-250 rounded-xl text-slate-400 text-sm">
              Tidak ada tempat ibadah yang cocok dengan kriteria pencarian atau saringan agama.
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSchools.map(s => (
            <div 
              key={s.id} 
              onClick={() => setActiveModalItem({ type: 'school', data: s })}
              className="bg-white rounded-xl border border-slate-200 shadow-3xs overflow-hidden hover:shadow-md hover:border-slate-350 transition-all cursor-pointer flex flex-col group"
            >
              <div className="h-40 w-full bg-slate-150 relative overflow-hidden">
                <img 
                  referrerPolicy="no-referrer"
                  src={s.image} 
                  alt={s.name}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                <span 
                  className="absolute top-3 left-3 px-2 py-0.5 text-4xs font-mono tracking-wider font-semibold text-white rounded-md uppercase"
                  style={{ backgroundColor: RELIGION_COLORS[s.religion] }}
                >
                  {s.religion}
                </span>

                {/* Status Badges */}
                <span className={`absolute top-3 right-3 px-2 py-0.5 text-4xs font-semibold rounded-md border flex items-center gap-1 ${
                  s.status === 'Aktif' 
                    ? 'bg-blue-50 text-blue-700 border-blue-200' 
                    : 'bg-rose-50 text-rose-700 border-rose-200'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${s.status === 'Aktif' ? 'bg-blue-500' : 'bg-rose-500'}`} />
                  {s.status}
                </span>

                <div className="absolute bottom-2.5 left-3 right-3 text-white">
                  <span className="text-4xs uppercase tracking-wider block opacity-75 font-mono">{s.type}</span>
                  <h3 className="font-bold text-sm tracking-tight font-display line-clamp-1 leading-tight">{s.name}</h3>
                </div>
              </div>

              {/* Card Meta details */}
              <div className="p-4 flex-1 flex flex-col justify-between gap-3 text-2xs. text-slate-500">
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-start gap-1 text-slate-600">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                    <span className="line-clamp-1">{s.address}</span>
                  </div>

                  <div className="flex items-center gap-1.5 text-slate-600">
                    <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>Kepala Sekolah: <span className="font-semibold text-slate-700">{s.principal}</span></span>
                  </div>

                  <div className="flex items-center gap-1.5 text-slate-600">
                    <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>Telepon: <span>{s.contact}</span></span>
                  </div>
                </div>

                <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-3xs font-mono text-slate-400">
                  <span className="flex items-center gap-1 bg-sky-50 text-sky-700 border border-sky-100 px-1.5 py-0.5 rounded-md font-bold">
                    <Award className="w-3 h-3 shrink-0" />
                    <span>Akreditasi: {s.accreditation}</span>
                  </span>
                  <span>{s.studentsCount} Murid • {s.teachersCount} Guru</span>
                </div>
              </div>
            </div>
          ))}

          {filteredSchools.length === 0 && (
            <div className="col-span-full bg-white p-12 text-center border border-slate-250 rounded-xl text-slate-400 text-sm">
              Tidak ada lembaga pendidikan yang cocok dengan kriteria pencarian atau saringan agama.
            </div>
          )}
        </div>
      )}

      {/* Single, Highly Polished Detail Modal popup */}
      {activeModalItem && (
        <div id="dir-modal" className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl border border-slate-100 max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-300">
            {/* Modal Image Header block */}
            <div className="h-56 bg-slate-100 relative shrink-0">
              <img 
                referrerPolicy="no-referrer"
                src={activeModalItem.data.image} 
                alt={activeModalItem.data.name} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-slate-950/70 via-slate-950/20 to-transparent" />
              
              <button 
                onClick={() => setActiveModalItem(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/40 text-white hover:bg-slate-950/70 transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span 
                  className="px-2 py-0.5 text-4xs font-semibold rounded-md tracking-wider font-mono uppercase mb-1.5 inline-block"
                  style={{ backgroundColor: RELIGION_COLORS[activeModalItem.data.religion] }}
                >
                  {activeModalItem.data.religion}
                </span>
                <span className="text-3xs block opacity-80 font-mono">
                  {activeModalItem.type === 'worship' ? 'Rumah Ibadah Terdaftar' : 'Lembaga Pendidikan Resmi'}
                </span>
                <h3 className="text-lg font-bold font-display leading-tight">{activeModalItem.data.name}</h3>
              </div>
            </div>

            {/* Modal Content Scroll */}
            <div className="p-6 overflow-y-auto space-y-4 text-slate-700 text-xs">
              {activeModalItem.type === 'worship' ? (
                <>
                  <div className="space-y-1">
                    <h4 className="text-3xs uppercase tracking-wider font-mono font-bold text-slate-400">Deskripsi / Latar Belakang Istimewa</h4>
                    <p className="text-slate-600 leading-relaxed italic">
                      "{activeModalItem.data.description}"
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 border-t border-b border-slate-100 py-3.5">
                    <div>
                      <span className="text-3xs text-slate-400 block uppercase tracking-tight font-mono">Tipe Klasifikasi</span>
                      <span className="font-bold text-slate-800">{activeModalItem.data.type}</span>
                    </div>
                    <div>
                      <span className="text-3xs text-slate-400 block uppercase tracking-tight font-mono">Kapasitas Maksimal</span>
                      <span className="font-bold text-slate-800">{activeModalItem.data.capacity.toLocaleString('id-ID')} Jamaah</span>
                    </div>
                    <div>
                      <span className="text-3xs text-slate-400 block uppercase tracking-tight font-mono">Pimpinan Instansi</span>
                      <span className="font-bold text-slate-800">{activeModalItem.data.leader}</span>
                    </div>
                    <div>
                      <span className="text-3xs text-slate-400 block uppercase tracking-tight font-mono">Tahun Berdiri</span>
                      <span className="font-bold text-slate-800">Tahun {activeModalItem.data.establishedYear} Masehi</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-3xs uppercase tracking-wider font-mono font-bold text-slate-400">Hubungi & Lokasi Kantor</h4>
                    <div className="space-y-1.5 text-slate-600">
                      <div className="flex items-start gap-1.5">
                        <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                        <span>{activeModalItem.data.address}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                        <span>{activeModalItem.data.contact}</span>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="space-y-1">
                    <h4 className="text-3xs uppercase tracking-wider font-mono font-bold text-slate-400">Deskripsi Profil Lembaga</h4>
                    <p className="text-slate-600 leading-relaxed">
                      Sekolah Keagamaan bercorak {activeModalItem.data.religion} yang berkomitmen menjalankan standar pendidikan nasional terakreditasi peringkat "{activeModalItem.data.accreditation}" didukung oleh tenaga pendidik profesional.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 border-t border-b border-slate-100 py-3.5">
                    <div>
                      <span className="text-3xs text-slate-400 block uppercase tracking-tight font-mono">Tingkat / Model Kategori</span>
                      <span className="font-bold text-slate-800">{activeModalItem.data.type}</span>
                    </div>
                    <div>
                      <span className="text-3xs text-slate-400 block uppercase tracking-tight font-mono">Nilai Akreditasi</span>
                      <span className="font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-md font-mono inline-block">Grade {activeModalItem.data.accreditation}</span>
                    </div>
                    <div>
                      <span className="text-3xs text-slate-400 block uppercase tracking-tight font-mono">Kepala Sekolah / Rektor</span>
                      <span className="font-bold text-slate-800">{activeModalItem.data.principal}</span>
                    </div>
                    <div>
                      <span className="text-3xs text-slate-400 block uppercase tracking-tight font-mono">Statistik Akademik</span>
                      <span className="font-bold text-slate-800">{activeModalItem.data.studentsCount} Murid & {activeModalItem.data.teachersCount} Guru</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-3xs uppercase tracking-wider font-mono font-bold text-slate-400">Hubungi Administrasi Sekolah</h4>
                    <div className="space-y-1.5 text-slate-600">
                      <div className="flex items-start gap-1.5">
                        <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                        <span>{activeModalItem.data.address}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                        <span>{activeModalItem.data.contact}</span>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Verified Badge footnote */}
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 text-3xs text-slate-500 flex items-start gap-2">
                <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold block mb-0.5">Sertifikasi Keabsahan Administratif</span>
                  <span>Data ini disinkronkan secara semi-otomatis dengan verifikasi berkala oleh Kantor Urusan Agama (KUA), Bimas Setempat, dan Kementerian Agama Pusat.</span>
                </div>
              </div>
            </div>

            {/* Footer buttons */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end shrink-0">
              <button 
                onClick={() => setActiveModalItem(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-semibold"
              >
                Tutup Profil
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
