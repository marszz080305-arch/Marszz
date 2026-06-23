import React, { useState, useMemo } from 'react';
import { 
  Calendar, 
  User, 
  Eye, 
  Search, 
  BookOpen, 
  Clock, 
  X, 
  ChevronRight, 
  Share2 
} from 'lucide-react';
import { NewsItem } from '../types';

interface NewsTabProps {
  news: NewsItem[];
  onReadNews: (id: string) => void;
}

export default function NewsTab({ news, onReadNews }: NewsTabProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [newsSearchQuery, setNewsSearchQuery] = useState('');
  const [selectedMonth, setSelectedMonth] = useState<string>('Semua');
  
  // Selected news detail read state
  const [readingNewsItem, setReadingNewsItem] = useState<NewsItem | null>(null);

  // Categories list
  const categories = ['Semua', 'Moderasi Beragama', 'Pendidikan', 'Kegiatan', 'Pengumuman'];

  // Months filter list options derived from actual dates in state
  const months = useMemo(() => {
    const list = new Set<string>();
    news.forEach(item => {
      const dateParts = item.date.split('-');
      if (dateParts.length >= 2) {
        // Build e.g. "2026-06" or just represent beautifully
        const monthNum = parseInt(dateParts[1]);
        const year = dateParts[0];
        const monthNames = [
          'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
          'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
        ];
        list.add(`${monthNames[monthNum - 1]} ${year}`);
      }
    });
    return ['Semua', ...Array.from(list)];
  }, [news]);

  // Handle open reading modal and increment views
  const handleReadNews = (item: NewsItem) => {
    onReadNews(item.id);
    setReadingNewsItem(item);
  };

  // Match month strings
  const matchesMonth = (itemDate: string, filterMonth: string) => {
    if (filterMonth === 'Semua') return true;
    
    const dateParts = itemDate.split('-');
    if (dateParts.length < 2) return false;
    
    const monthNum = parseInt(dateParts[1]);
    const year = dateParts[0];
    const monthNames = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    const itemMonthName = `${monthNames[monthNum - 1]} ${year}`;
    return itemMonthName === filterMonth;
  };

  // Handle filter logic
  const filteredNews = useMemo(() => {
    return news.filter(item => {
      const matchCat = selectedCategory === 'Semua' || item.category === selectedCategory;
      const matchSearch = item.title.toLowerCase().includes(newsSearchQuery.toLowerCase()) || 
                          item.summary.toLowerCase().includes(newsSearchQuery.toLowerCase()) ||
                          item.content.toLowerCase().includes(newsSearchQuery.toLowerCase());
      const matchMon = matchesMonth(item.date, selectedMonth);

      return matchCat && matchSearch && matchMon;
    });
  }, [news, selectedCategory, newsSearchQuery, selectedMonth]);

  // First item acts as prominent hero banner if categories in "Semua"
  const heroNewsItem = useMemo(() => {
    if (selectedCategory === 'Semua' && newsSearchQuery === '' && selectedMonth === 'Semua') {
      return news[0] || null;
    }
    return null;
  }, [news, selectedCategory, newsSearchQuery, selectedMonth]);

  // Remaining list
  const gridNewsItems = useMemo(() => {
    if (heroNewsItem) {
      return filteredNews.filter(n => n.id !== heroNewsItem.id);
    }
    return filteredNews;
  }, [filteredNews, heroNewsItem]);

  return (
    <div id="news-tab" className="space-y-6 font-sans">
      {/* Category control headers */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5 order-2 lg:order-1">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                selectedCategory === cat
                  ? 'bg-sky-700 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Filters and search layout */}
        <div className="flex flex-row items-center gap-2 order-1 lg:order-2 w-full lg:w-auto">
          {/* Month selector dropdown */}
          <select
            id="month-dropdown"
            value={selectedMonth}
            onChange={e => setSelectedMonth(e.target.value)}
            className="text-xs bg-white border border-slate-200 rounded-lg py-2 px-3 focus:outline-none focus:border-slate-400"
          >
            <option value="Semua">Semua Bulan</option>
            {months.filter(m => m !== 'Semua').map(month => (
              <option key={month} value={month}>{month}</option>
            ))}
          </select>
          
          <div className="relative flex-1 lg:flex-none">
            <input
              id="news-search"
              type="text"
              value={newsSearchQuery}
              onChange={e => setNewsSearchQuery(e.target.value)}
              placeholder="Cari berita..."
              className="w-full lg:w-56 pl-8 pr-3 py-2 border border-slate-200 text-xs rounded-lg focus:outline-none focus:border-slate-400"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
          </div>
        </div>
      </div>

      {/* Hero Featured Article */}
      {heroNewsItem && (
        <div 
          onClick={() => handleReadNews(heroNewsItem)}
          className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs cursor-pointer hover:shadow-md transition-all duration-300 group grid grid-cols-1 md:grid-cols-2"
        >
          <div className="h-64 md:h-full bg-slate-100 relative overflow-hidden">
            <img 
              referrerPolicy="no-referrer"
              src={heroNewsItem.image} 
              alt={heroNewsItem.title} 
              className="w-full h-full object-cover group-hover:scale-101 transition-transform duration-500"
            />
            <div className="absolute top-4 left-4 bg-sky-700 text-white px-2.5 py-1 rounded text-4xs font-mono font-bold uppercase tracking-wider">
              {heroNewsItem.category}
            </div>
          </div>

          <div className="p-6 md:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-sky-700 text-3xs uppercase font-mono font-bold tracking-widest block">
                🔴 Artikel Utama Pendidikan & Moderasi
              </span>
              
              <h2 className="text-lg md:text-xl font-display font-medium text-slate-800 leading-tight group-hover:text-sky-700 transition-colors duration-300">
                {heroNewsItem.title}
              </h2>
              
              <p className="text-slate-500 text-xs line-clamp-3 leading-relaxed">
                {heroNewsItem.summary}
              </p>
            </div>

            <div className="pt-6 border-t border-slate-100 flex items-center justify-between text-3xs font-mono text-slate-400">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {heroNewsItem.date}
                </span>
                <span className="flex items-center gap-1">
                  <User className="w-3.5 h-3.5" />
                  {heroNewsItem.author}
                </span>
              </div>

              <span className="flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" />
                <span>Dibaca {heroNewsItem.views} kali</span>
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Secondary News Cards Grid layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {gridNewsItems.map(item => (
          <article 
            key={item.id} 
            onClick={() => handleReadNews(item)}
            className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-3xs hover:shadow-md cursor-pointer transition-all duration-300 flex flex-col group"
          >
            <div className="h-44 bg-slate-100 relative overflow-hidden">
              <img 
                referrerPolicy="no-referrer"
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-101 transition-transform duration-500"
              />
              <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-xs text-white text-3xs px-2 py-0.5 rounded-md font-mono font-bold uppercase">
                {item.category}
              </span>
            </div>

            <div className="p-4.5 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <h3 className="font-display font-medium text-slate-800 text-xs. leading-snug line-clamp-2 group-hover:text-sky-700 transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-slate-500 text-2xs. line-clamp-3 leading-normal">
                  {item.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-3xs font-mono text-slate-400">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {item.date}
                </span>

                <span className="flex items-center gap-1 shrink-0">
                  <Eye className="w-3.5 h-3.5" />
                  <span>{item.views} views</span>
                </span>
              </div>
            </div>
          </article>
        ))}

        {filteredNews.length === 0 && (
          <div className="col-span-full bg-white p-12 text-center border border-slate-200 rounded-xl text-slate-400 text-sm">
            Tidak ada berita yang ditemukan berdasarkan saringan pencarian Anda.
          </div>
        )}
      </div>

      {/* Reader overlay Dialog Modal with Article Text */}
      {readingNewsItem && (
        <div id="reader-modal" className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl border border-slate-100 max-h-[92vh] flex flex-col animate-in zoom-in-95 duration-300">
            {/* Image Header banner */}
            <div className="h-64 relative bg-slate-100 shrink-0">
              <img 
                referrerPolicy="no-referrer"
                src={readingNewsItem.image} 
                alt={readingNewsItem.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-slate-900 via-slate-900/40 to-transparent" />
              
              <button 
                onClick={() => setReadingNewsItem(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/40 text-white hover:bg-slate-950/60 transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="bg-sky-600 text-white px-2 py-0.5 text-4xs font-bold uppercase rounded font-mono tracking-wider mb-2 inline-block">
                  {readingNewsItem.category}
                </span>

                <h1 className="text-base md:text-lg font-bold leading-tight font-display pr-6">
                  {readingNewsItem.title}
                </h1>
              </div>
            </div>

            {/* Scrolling rich content */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-6 text-slate-700 text-xs border-b border-slate-100">
              {/* Meta stats block */}
              <div className="flex flex-wrap items-center gap-4 text-3xs font-mono text-slate-400 bg-slate-50 border border-slate-100 px-3.5 py-2.5 rounded-lg shrink-0">
                <span className="flex items-center gap-1 font-semibold text-slate-500">
                  <User className="w-3.5 h-3.5" />
                  Penulis: {readingNewsItem.author}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  Tanggal Rilis: {readingNewsItem.date}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5" />
                  Dibaca {readingNewsItem.views + 1} kali
                </span>
                <span>•</span>
                <span className="flex items-center gap-1 bg-sky-50 text-sky-700 px-1.5 py-0.5 rounded-xs font-semibold">
                  <Clock className="w-3 h-3" />
                  3 Menit Bacaan
                </span>
              </div>

              {/* Rich Content paragraphs */}
              <div className="space-y-4 leading-relaxed text-slate-600 font-sans pr-1">
                {readingNewsItem.content.split('\n\n').map((paragraph, idx) => (
                  <p key={idx} className="whitespace-pre-line text-xs">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Footer triggers */}
            <div className="p-4 bg-slate-50 flex items-center justify-between shrink-0">
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Tautan artikel disalin ke papan klip!');
                }}
                className="px-3.5 py-1.5 border border-slate-200 hover:bg-slate-100 rounded-lg text-xs font-medium text-slate-600 flex items-center gap-1.5 cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                Bagikan Artikel
              </button>
              
              <button 
                onClick={() => setReadingNewsItem(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-semibold"
              >
                Selesai Membaca
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
