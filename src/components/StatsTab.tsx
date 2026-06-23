import React, { useMemo } from 'react';
import {
  Award,
  BarChart3,
  BriefcaseBusiness,
  Building2,
  CheckCircle,
  GraduationCap,
  Layers,
  MapPin,
  PieChart,
  School,
  ShieldCheck,
  TrendingUp,
  Users
} from 'lucide-react';
import { HouseOfWorship, RegionStat, ReligiousSchool, Religion, WorshipMember } from '../types';
import { RELIGION_COLORS } from '../data';

interface StatsTabProps {
  worships: HouseOfWorship[];
  schools: ReligiousSchool[];
  regions?: RegionStat[];
}

type ChartItem = {
  name: string;
  value: number;
  percentage: number;
  color: string;
};

type ReligionComparison = {
  religion: Religion;
  color: string;
  worships: number;
  capacity: number;
  members: number;
  schools: number;
  students: number;
  teachers: number;
};

const RELIGIONS: Religion[] = ['Islam', 'Kristen', 'Katolik', 'Hindu', 'Buddha', 'Khonghucu'];

const getPercent = (value: number, total: number) => total > 0 ? Math.round((value / total) * 100) : 0;

const extractRegion = (address: string) => {
  const match = address.match(/Kecamatan\s+([^,]+)/i);
  if (match?.[1]) return `Kecamatan ${match[1].trim()}`;

  const parts = address.split(',').map(part => part.trim()).filter(Boolean);
  return parts.length > 1 ? parts[parts.length - 2] : (parts[0] || 'Wilayah belum diisi');
};

const getAgeGroup = (birthDate: string) => {
  if (!birthDate) return 'Belum diisi';

  const birth = new Date(birthDate);
  if (Number.isNaN(birth.getTime())) return 'Belum diisi';

  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDelta = today.getMonth() - birth.getMonth();
  if (monthDelta < 0 || (monthDelta === 0 && today.getDate() < birth.getDate())) {
    age -= 1;
  }

  if (age < 18) return '< 18';
  if (age <= 30) return '18-30';
  if (age <= 45) return '31-45';
  if (age <= 60) return '46-60';
  return '> 60';
};

const getEducationLevel = (education: string) => {
  const value = education.toLowerCase();
  if (!value) return 'Belum diisi';
  if (/(sd|smp|mi|mts|dasar)/i.test(value)) return 'Dasar';
  if (/(sma|smk|ma|menengah|slta|sederajat)/i.test(value)) return 'Menengah';
  if (/(diploma|d3|d4|sarjana|s1|s2|s3|magister|doktor|tinggi)/i.test(value)) return 'Tinggi';
  if (/(pesantren|kursus|non|informal|paket)/i.test(value)) return 'Non-Formal';
  return education;
};

function MetricCard({
  icon,
  label,
  value,
  note,
  tone
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  note: string;
  tone: string;
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs flex items-center gap-3">
      <div className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 ${tone}`}>
        {icon}
      </div>
      <div className="min-w-0">
        <span className="text-3xs text-slate-400 font-mono uppercase block">{label}</span>
        <div className="text-lg font-black text-slate-900 font-display leading-tight truncate">{value}</div>
        <span className="text-3xs text-slate-500 block mt-1">{note}</span>
      </div>
    </div>
  );
}

function HorizontalBars({ items, emptyText }: { items: ChartItem[]; emptyText: string }) {
  const max = Math.max(...items.map(item => item.value), 1);

  if (!items.some(item => item.value > 0)) {
    return <div className="py-10 text-center text-xs text-slate-400">{emptyText}</div>;
  }

  return (
    <div className="space-y-3">
      {items.map(item => (
        <div key={item.name} className="space-y-1.5">
          <div className="flex items-center justify-between text-xs gap-3">
            <span className="font-semibold text-slate-700 truncate">{item.name}</span>
            <span className="font-mono font-bold text-slate-900 shrink-0">{item.value.toLocaleString('id-ID')} ({item.percentage}%)</span>
          </div>
          <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${item.value > 0 ? Math.max((item.value / max) * 100, 4) : 0}%`, backgroundColor: item.color }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function VisualCard({
  icon,
  title,
  subtitle,
  action,
  children,
  className = ''
}: {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden ${className}`}>
      <div className="px-5 py-4 border-b border-slate-100 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-sm font-black text-slate-900 font-display flex items-center gap-2">
            {icon}
            {title}
          </h3>
          {subtitle && <p className="text-3xs text-slate-400 mt-1 leading-relaxed">{subtitle}</p>}
        </div>
        {action}
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}

function LegendList({ items }: { items: ChartItem[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
      {items.map(item => (
        <div key={item.name} className="flex items-center justify-between gap-3 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2">
          <span className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
            <span className="text-xs font-semibold text-slate-700 truncate">{item.name}</span>
          </span>
          <span className="text-3xs font-mono font-bold text-slate-900 shrink-0">
            {item.value.toLocaleString('id-ID')} / {item.percentage}%
          </span>
        </div>
      ))}
    </div>
  );
}

function VerticalBarChart({ items, emptyText, valueSuffix = '' }: { items: ChartItem[]; emptyText: string; valueSuffix?: string }) {
  const visibleItems = items.filter(item => item.value > 0);
  const max = Math.max(...items.map(item => item.value), 1);

  if (!visibleItems.length) {
    return <div className="py-12 text-center text-xs text-slate-400">{emptyText}</div>;
  }

  return (
    <div className="h-72 flex items-end gap-3 border-l border-b border-slate-200 pl-4 pb-4">
      {items.map(item => (
        <div key={item.name} className="flex-1 min-w-0 h-full flex flex-col justify-end items-center gap-2">
          <div className="text-3xs font-mono font-bold text-slate-700">{item.value.toLocaleString('id-ID')}{valueSuffix}</div>
          <div className="w-full max-w-12 h-52 bg-slate-100 rounded-t-lg flex items-end overflow-hidden">
            <div
              className="w-full rounded-t-lg transition-all duration-500"
              style={{ height: `${Math.max((item.value / max) * 100, item.value ? 8 : 0)}%`, backgroundColor: item.color }}
            />
          </div>
          <span className="text-[10px] text-slate-500 font-semibold text-center leading-tight line-clamp-2 min-h-8">{item.name}</span>
        </div>
      ))}
    </div>
  );
}

function StackedComparison({ rows }: { rows: ReligionComparison[] }) {
  const activeRows = rows.filter(row => row.worships || row.schools || row.students || row.capacity);
  const maxTotal = Math.max(...rows.map(row => row.worships + row.schools), 1);

  if (!activeRows.length) {
    return <div className="py-12 text-center text-xs text-slate-400">Belum ada data untuk dibandingkan.</div>;
  }

  return (
    <div className="space-y-4">
      {rows.map(row => {
        const worshipWidth = (row.worships / maxTotal) * 100;
        const schoolWidth = (row.schools / maxTotal) * 100;
        return (
          <div key={row.religion} className="grid grid-cols-[88px_1fr] sm:grid-cols-[120px_1fr_120px] gap-3 items-center">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: row.color }} />
              <span className="text-xs font-bold text-slate-800 truncate">{row.religion}</span>
            </div>
            <div className="h-7 bg-slate-100 rounded-lg overflow-hidden flex">
              <div
                className="h-full flex items-center justify-center text-[10px] font-mono font-bold text-white"
                style={{ width: `${Math.max(worshipWidth, row.worships ? 8 : 0)}%`, backgroundColor: row.color }}
              >
                {row.worships || ''}
              </div>
              <div
                className="h-full bg-blue-600 flex items-center justify-center text-[10px] font-mono font-bold text-white"
                style={{ width: `${Math.max(schoolWidth, row.schools ? 8 : 0)}%` }}
              >
                {row.schools || ''}
              </div>
            </div>
            <div className="hidden sm:block text-right text-3xs text-slate-500 font-mono">
              {row.capacity.toLocaleString('id-ID')} kapasitas
            </div>
          </div>
        );
      })}
      <div className="flex items-center gap-4 text-3xs font-mono text-slate-500 pt-2">
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-sky-700" />Tempat ibadah</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-blue-600" />Sekolah</span>
      </div>
    </div>
  );
}

function CapacityTiles({ rows }: { rows: ReligionComparison[] }) {
  const maxCapacity = Math.max(...rows.map(row => row.capacity), 1);
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
      {rows.map(row => (
        <div key={row.religion} className="rounded-xl border border-slate-100 bg-slate-50 p-3 min-h-28 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-800">{row.religion}</span>
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: row.color }} />
          </div>
          <div>
            <strong className="text-lg font-black text-slate-900 font-display">{row.capacity.toLocaleString('id-ID')}</strong>
            <span className="text-4xs font-mono text-slate-400 block">kapasitas ibadah</span>
          </div>
          <div className="h-2 rounded-full bg-white overflow-hidden border border-slate-100">
            <div className="h-full rounded-full" style={{ width: `${Math.max((row.capacity / maxCapacity) * 100, row.capacity ? 5 : 0)}%`, backgroundColor: row.color }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function RegionHeatmap({ regions }: { regions: RegionStat[] }) {
  const rows = regions.map(region => {
    const worshipsTotal = region.mosques + region.christianChurches + region.catholicChurches + region.hinduTemples + region.buddhistTemples + region.confucianTemples;
    return {
      ...region,
      worshipsTotal,
      facilitiesTotal: worshipsTotal + region.schools,
      activeKinds: [region.mosques, region.christianChurches, region.catholicChurches, region.hinduTemples, region.buddhistTemples, region.confucianTemples].filter(Boolean).length,
    };
  }).sort((a, b) => b.facilitiesTotal - a.facilitiesTotal);
  const maxFacilities = Math.max(...rows.map(row => row.facilitiesTotal), 1);

  if (!rows.length) {
    return <div className="py-12 text-center text-xs text-slate-400">Belum ada data kecamatan untuk divisualisasikan.</div>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
      {rows.map(row => {
        const intensity = row.facilitiesTotal / maxFacilities;
        const bg = `rgba(5, 150, 105, ${0.08 + intensity * 0.28})`;
        return (
          <div key={row.id} className="rounded-xl border border-slate-200 p-4" style={{ backgroundColor: bg }}>
            <div className="flex items-start justify-between gap-3">
              <h4 className="font-bold text-slate-900 text-xs leading-tight">{row.region}</h4>
              <span className="text-3xs font-mono font-bold text-sky-800 bg-white/80 border border-white px-1.5 py-0.5 rounded-md">{row.harmonyIndex.toFixed(1)}</span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div>
                <strong className="block text-base font-black text-slate-900">{row.worshipsTotal}</strong>
                <span className="text-[9px] uppercase font-mono text-slate-600">Ibadah</span>
              </div>
              <div>
                <strong className="block text-base font-black text-slate-900">{row.schools}</strong>
                <span className="text-[9px] uppercase font-mono text-slate-600">Sekolah</span>
              </div>
              <div>
                <strong className="block text-base font-black text-slate-900">{row.activeKinds}</strong>
                <span className="text-[9px] uppercase font-mono text-slate-600">Ragam</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function DonutChart({ items, total, label }: { items: ChartItem[]; total: number; label: string }) {
  const radius = 58;
  const strokeWidth = 18;
  const center = 80;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="relative w-40 h-40 flex items-center justify-center shrink-0">
      <svg width="160" height="160" className="-rotate-90">
        <circle cx={center} cy={center} r={radius} fill="transparent" stroke="#e2e8f0" strokeWidth={strokeWidth} />
        {items.map(item => {
          const dash = total > 0 ? (item.value / total) * circumference : 0;
          const circle = (
            <circle
              key={item.name}
              cx={center}
              cy={center}
              r={radius}
              fill="transparent"
              stroke={item.color}
              strokeWidth={strokeWidth}
              strokeDasharray={`${dash} ${circumference - dash}`}
              strokeDashoffset={-offset}
              strokeLinecap="round"
            />
          );
          offset += dash;
          return circle;
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-xl font-black text-slate-900 font-display">{total.toLocaleString('id-ID')}</span>
        <span className="text-4xs text-slate-400 font-mono uppercase">{label}</span>
      </div>
    </div>
  );
}

function ReligionComparisonTable({ rows }: { rows: ReligionComparison[] }) {
  const maxWorships = Math.max(...rows.map(row => row.worships), 1);
  const maxSchools = Math.max(...rows.map(row => row.schools), 1);
  const maxCapacity = Math.max(...rows.map(row => row.capacity), 1);

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-xs text-left">
        <thead className="text-4xs uppercase font-mono text-slate-400 border-b border-slate-100">
          <tr>
            <th className="pb-3 pr-4">Agama</th>
            <th className="pb-3 px-4">Tempat Ibadah</th>
            <th className="pb-3 px-4">Kapasitas</th>
            <th className="pb-3 px-4">Sekolah</th>
            <th className="pb-3 px-4 text-right">Siswa/Guru</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map(row => (
            <tr key={row.religion} className="hover:bg-slate-50">
              <td className="py-3 pr-4 font-bold text-slate-900">
                <span className="inline-flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: row.color }} />
                  {row.religion}
                </span>
              </td>
              <td className="py-3 px-4 min-w-48">
                <div className="flex items-center gap-2">
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden flex-1">
                    <div className="h-full rounded-full" style={{ width: `${Math.max((row.worships / maxWorships) * 100, row.worships ? 6 : 0)}%`, backgroundColor: row.color }} />
                  </div>
                  <span className="font-mono font-bold text-slate-900 w-8 text-right">{row.worships}</span>
                </div>
              </td>
              <td className="py-3 px-4 min-w-48">
                <div className="flex items-center gap-2">
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden flex-1">
                    <div className="h-full rounded-full bg-slate-700" style={{ width: `${Math.max((row.capacity / maxCapacity) * 100, row.capacity ? 6 : 0)}%` }} />
                  </div>
                  <span className="font-mono font-bold text-slate-900 w-16 text-right">{row.capacity.toLocaleString('id-ID')}</span>
                </div>
              </td>
              <td className="py-3 px-4 min-w-44">
                <div className="flex items-center gap-2">
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden flex-1">
                    <div className="h-full rounded-full bg-blue-600" style={{ width: `${Math.max((row.schools / maxSchools) * 100, row.schools ? 6 : 0)}%` }} />
                  </div>
                  <span className="font-mono font-bold text-slate-900 w-8 text-right">{row.schools}</span>
                </div>
              </td>
              <td className="py-3 pl-4 text-right font-mono text-slate-600">
                <strong className="text-slate-900">{row.students.toLocaleString('id-ID')}</strong> / {row.teachers.toLocaleString('id-ID')}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function RegionFacilityTable({ regions }: { regions: RegionStat[] }) {
  const rows = regions.map(region => {
    const worshipsTotal = region.mosques + region.christianChurches + region.catholicChurches + region.hinduTemples + region.buddhistTemples + region.confucianTemples;
    return {
      ...region,
      worshipsTotal,
      facilitiesTotal: worshipsTotal + region.schools,
      activeKinds: [region.mosques, region.christianChurches, region.catholicChurches, region.hinduTemples, region.buddhistTemples, region.confucianTemples].filter(Boolean).length,
    };
  }).sort((a, b) => b.facilitiesTotal - a.facilitiesTotal);
  const maxFacilities = Math.max(...rows.map(row => row.facilitiesTotal), 1);

  if (!rows.length) {
    return <div className="py-10 text-center text-xs text-slate-400">Belum ada data statistik kecamatan.</div>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-xs text-left">
        <thead className="text-4xs uppercase font-mono text-slate-400 border-b border-slate-100">
          <tr>
            <th className="pb-3 pr-4">Kecamatan</th>
            <th className="pb-3 px-4">Sarana</th>
            <th className="pb-3 px-4">Rumah Ibadah</th>
            <th className="pb-3 px-4">Sekolah</th>
            <th className="pb-3 px-4">Ragam</th>
            <th className="pb-3 pl-4 text-right">Indeks</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map(row => (
            <tr key={row.id} className="hover:bg-slate-50">
              <td className="py-3 pr-4 font-bold text-slate-900 min-w-48">{row.region}</td>
              <td className="py-3 px-4 min-w-56">
                <div className="flex items-center gap-2">
                  <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden flex-1">
                    <div className="h-full rounded-full bg-sky-700" style={{ width: `${Math.max((row.facilitiesTotal / maxFacilities) * 100, 5)}%` }} />
                  </div>
                  <span className="font-mono font-bold text-slate-900 w-8 text-right">{row.facilitiesTotal}</span>
                </div>
              </td>
              <td className="py-3 px-4 font-mono">{row.worshipsTotal}</td>
              <td className="py-3 px-4 font-mono">{row.schools}</td>
              <td className="py-3 px-4 font-mono">{row.activeKinds}/6</td>
              <td className="py-3 pl-4 text-right">
                <span className="font-mono font-bold text-sky-700">{row.harmonyIndex.toFixed(1)}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function StatsTab({ worships, schools, regions = [] }: StatsTabProps) {
  const members = useMemo<WorshipMember[]>(() => worships.flatMap(worship => worship.members ?? []), [worships]);

  const worshipByReligion = useMemo<ChartItem[]>(() => {
    return RELIGIONS.map(religion => {
      const value = worships.filter(w => w.religion === religion).length;
      return {
        name: religion,
        value,
        percentage: getPercent(value, worships.length),
        color: RELIGION_COLORS[religion] || '#64748b',
      };
    });
  }, [worships]);

  const schoolsByReligion = useMemo<ChartItem[]>(() => {
    return RELIGIONS.map(religion => {
      const value = schools.filter(s => s.religion === religion).length;
      return {
        name: religion,
        value,
        percentage: getPercent(value, schools.length),
        color: RELIGION_COLORS[religion] || '#64748b',
      };
    });
  }, [schools]);

  const worshipByType = useMemo<ChartItem[]>(() => {
    const counts = worships.reduce<Record<string, number>>((acc, item) => {
      acc[item.type] = (acc[item.type] ?? 0) + 1;
      return acc;
    }, {});

    return (Object.entries(counts) as Array<[string, number]>)
      .sort((a, b) => b[1] - a[1])
      .map(([name, value], index) => ({
        name,
        value,
        percentage: getPercent(value, worships.length),
        color: ['#059669', '#2563eb', '#7c3aed', '#ea580c', '#d97706', '#dc2626'][index % 6],
      }));
  }, [worships]);

  const memberEducation = useMemo<ChartItem[]>(() => {
    const counts = members.reduce<Record<string, number>>((acc, member) => {
      const key = member.education || 'Belum diisi';
      acc[key] = (acc[key] ?? 0) + 1;
      return acc;
    }, {});

    return (Object.entries(counts) as Array<[string, number]>)
      .sort((a, b) => b[1] - a[1])
      .map(([name, value], index) => ({
        name,
        value,
        percentage: getPercent(value, members.length),
        color: ['#2563eb', '#0891b2', '#059669', '#ca8a04', '#9333ea', '#e11d48', '#475569'][index % 7],
      }));
  }, [members]);

  const educationLevels = useMemo<ChartItem[]>(() => {
    const order = ['Dasar', 'Menengah', 'Tinggi', 'Non-Formal', 'Belum diisi'];
    const counts = members.reduce<Record<string, number>>((acc, member) => {
      const key = getEducationLevel(member.education || '');
      acc[key] = (acc[key] ?? 0) + 1;
      return acc;
    }, {});

    const ordered = order.map((name, index) => ({
      name,
      value: counts[name] ?? 0,
      percentage: getPercent(counts[name] ?? 0, members.length),
      color: ['#003441', '#2c694e', '#735c00', '#cca730', '#64748b'][index],
    }));

    const custom = (Object.entries(counts) as Array<[string, number]>)
      .filter(([name]) => !order.includes(name))
      .map(([name, value], index) => ({
        name,
        value,
        percentage: getPercent(value, members.length),
        color: ['#2563eb', '#0891b2', '#9333ea'][index % 3],
      }));

    return [...ordered, ...custom];
  }, [members]);

  const memberOccupation = useMemo<ChartItem[]>(() => {
    const counts = members.reduce<Record<string, number>>((acc, member) => {
      const key = member.occupation || 'Belum diisi';
      acc[key] = (acc[key] ?? 0) + 1;
      return acc;
    }, {});

    return (Object.entries(counts) as Array<[string, number]>)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([name, value], index) => ({
        name,
        value,
        percentage: getPercent(value, members.length),
        color: ['#0f766e', '#0369a1', '#7c2d12', '#6d28d9', '#be123c', '#4d7c0f', '#334155', '#b45309'][index % 8],
      }));
  }, [members]);

  const memberAgeGroups = useMemo<ChartItem[]>(() => {
    const order = ['< 18', '18-30', '31-45', '46-60', '> 60', 'Belum diisi'];
    const counts = members.reduce<Record<string, number>>((acc, member) => {
      const key = getAgeGroup(member.birthDate);
      acc[key] = (acc[key] ?? 0) + 1;
      return acc;
    }, {});

    return order.map((name, index) => {
      const value = counts[name] ?? 0;
      return {
        name,
        value,
        percentage: getPercent(value, members.length),
        color: ['#16a34a', '#0284c7', '#4f46e5', '#c2410c', '#be123c', '#64748b'][index],
      };
    });
  }, [members]);

  const worshipStatus = useMemo<ChartItem[]>(() => {
    const verified = worships.filter(item => item.status === 'Terverifikasi').length;
    const validating = worships.length - verified;
    return [
      { name: 'Terverifikasi', value: verified, percentage: getPercent(verified, worships.length), color: '#059669' },
      { name: 'Proses Validasi', value: validating, percentage: getPercent(validating, worships.length), color: '#d97706' },
    ];
  }, [worships]);

  const schoolAccreditation = useMemo<ChartItem[]>(() => {
    const order = ['A', 'B', 'C', 'Belum Terakreditasi'];
    const counts = schools.reduce<Record<string, number>>((acc, school) => {
      acc[school.accreditation] = (acc[school.accreditation] ?? 0) + 1;
      return acc;
    }, {});

    return order.map((name, index) => ({
      name,
      value: counts[name] ?? 0,
      percentage: getPercent(counts[name] ?? 0, schools.length),
      color: ['#059669', '#2563eb', '#d97706', '#64748b'][index],
    }));
  }, [schools]);

  const capacityByReligion = useMemo<ChartItem[]>(() => {
    const totalCapacity = worships.reduce((acc, worship) => acc + worship.capacity, 0);
    return RELIGIONS.map(religion => {
      const value = worships.filter(w => w.religion === religion).reduce((acc, worship) => acc + worship.capacity, 0);
      return {
        name: religion,
        value,
        percentage: getPercent(value, totalCapacity),
        color: RELIGION_COLORS[religion] || '#64748b',
      };
    });
  }, [worships]);

  const religionComparison = useMemo<ReligionComparison[]>(() => {
    return RELIGIONS.map(religion => {
      const worshipGroup = worships.filter(worship => worship.religion === religion);
      const schoolGroup = schools.filter(school => school.religion === religion);
      return {
        religion,
        color: RELIGION_COLORS[religion] || '#64748b',
        worships: worshipGroup.length,
        capacity: worshipGroup.reduce((acc, worship) => acc + worship.capacity, 0),
        members: worshipGroup.reduce((acc, worship) => acc + (worship.members?.length ?? 0), 0),
        schools: schoolGroup.length,
        students: schoolGroup.reduce((acc, school) => acc + school.studentsCount, 0),
        teachers: schoolGroup.reduce((acc, school) => acc + school.teachersCount, 0),
      };
    });
  }, [worships, schools]);

  const regionRows = useMemo(() => {
    const map = new Map<string, { region: string; worships: number; schools: number; members: number; religions: Set<Religion> }>();

    worships.forEach(worship => {
      const region = extractRegion(worship.address);
      const current = map.get(region) ?? { region, worships: 0, schools: 0, members: 0, religions: new Set<Religion>() };
      current.worships += 1;
      current.members += worship.members?.length ?? 0;
      current.religions.add(worship.religion);
      map.set(region, current);
    });

    schools.forEach(school => {
      const region = extractRegion(school.address);
      const current = map.get(region) ?? { region, worships: 0, schools: 0, members: 0, religions: new Set<Religion>() };
      current.schools += 1;
      current.religions.add(school.religion);
      map.set(region, current);
    });

    return Array.from(map.values())
      .map(row => ({
        ...row,
        diversityScore: Math.round((row.religions.size / RELIGIONS.length) * 100),
      }))
      .sort((a, b) => b.diversityScore - a.diversityScore || b.worships - a.worships);
  }, [worships, schools]);

  const totalStudents = schools.reduce((acc, school) => acc + school.studentsCount, 0);
  const totalTeachers = schools.reduce((acc, school) => acc + school.teachersCount, 0);
  const totalCapacity = worships.reduce((acc, w) => acc + w.capacity, 0);
  const verifiedWorships = worships.filter(w => w.status === 'Terverifikasi').length;
  const avgMembersPerWorship = worships.length ? Math.round(members.length / worships.length) : 0;
  const diversityScore = Math.round((worshipByReligion.filter(item => item.value > 0).length / RELIGIONS.length) * 100);
  const avgHarmonyIndex = regions.length ? regions.reduce((acc, region) => acc + region.harmonyIndex, 0) / regions.length : 0;
  const topCapacityReligion = [...capacityByReligion].sort((a, b) => b.value - a.value)[0];

  return (
    <div id="stats-tab" className="space-y-6 font-sans">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3">
          <div>
            <span className="text-4xs uppercase tracking-widest font-mono font-bold text-sky-700">Dashboard Statistik</span>
            <h2 className="text-xl md:text-2xl font-black text-slate-950 font-display mt-1">Analitik Keagamaan & Pendidikan Sangihe</h2>
            <p className="text-xs text-slate-500 mt-1 max-w-3xl">
              Semua visual di bawah dihitung dari data rumah ibadah, anggota/jemaat, sekolah keagamaan, dan statistik kecamatan yang tersedia di sistem.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-3xs">
            <div className="rounded-lg bg-slate-50 border border-slate-100 px-3 py-2">
              <span className="block text-slate-400 font-mono uppercase">Kapasitas</span>
              <strong className="text-slate-900 text-sm font-black">{totalCapacity.toLocaleString('id-ID')}</strong>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-100 px-3 py-2">
              <span className="block text-slate-400 font-mono uppercase">Wilayah</span>
              <strong className="text-slate-900 text-sm font-black">{regions.length || regionRows.length}</strong>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-100 px-3 py-2">
              <span className="block text-slate-400 font-mono uppercase">Indeks</span>
              <strong className="text-slate-900 text-sm font-black">{avgHarmonyIndex ? avgHarmonyIndex.toFixed(1) : '-'}</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard icon={<Building2 className="w-5 h-5" />} label="Rumah Ibadah" value={`${worships.length} Unit`} note={`${verifiedWorships} terverifikasi`} tone="bg-sky-50 text-sky-700" />
        <MetricCard icon={<Users className="w-5 h-5" />} label="Jemaat/Umat" value={`${members.length.toLocaleString('id-ID')} Orang`} note={`${avgMembersPerWorship} rata-rata per rumah ibadah`} tone="bg-cyan-50 text-cyan-700" />
        <MetricCard icon={<School className="w-5 h-5" />} label="Sekolah" value={`${schools.length} Lembaga`} note={`${totalStudents.toLocaleString('id-ID')} siswa, ${totalTeachers} guru`} tone="bg-blue-50 text-blue-700" />
        <MetricCard icon={<TrendingUp className="w-5 h-5" />} label="Keragaman" value={`${diversityScore}/100`} note={topCapacityReligion ? `kapasitas terbesar: ${topCapacityReligion.name}` : 'berdasarkan agama aktif'} tone="bg-amber-50 text-amber-700" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1.15fr_0.85fr] gap-6">
        <VisualCard
          icon={<PieChart className="w-4 h-4 text-sky-700" />}
          title="Komposisi Rumah Ibadah"
          subtitle="Donut chart proporsi sarana ibadah per agama, dihitung langsung dari data yang aktif."
          action={<span className="text-4xs font-mono font-bold uppercase bg-slate-100 text-slate-500 px-2 py-1 rounded-md">Donut</span>}
        >
          <div className="grid grid-cols-1 md:grid-cols-[210px_1fr] gap-7 items-center">
            <div className="mx-auto">
              <DonutChart items={worshipByReligion} total={worships.length} label="Rumah Ibadah" />
            </div>
            <LegendList items={worshipByReligion} />
          </div>
        </VisualCard>

        <VisualCard
          icon={<GraduationCap className="w-4 h-4 text-blue-700" />}
          title="Level Pendidikan Jemaat"
          subtitle="Distribusi pendidikan dikelompokkan menjadi dasar, menengah, tinggi, dan non-formal."
          action={<span className="text-4xs font-mono font-bold uppercase bg-blue-50 text-blue-700 px-2 py-1 rounded-md">Level</span>}
        >
          <div className="grid grid-cols-1 sm:grid-cols-[170px_1fr] gap-5 items-center">
            <DonutChart items={educationLevels} total={members.length} label="Jemaat" />
            <div className="space-y-2">
              {educationLevels.map(item => (
                <div key={item.name} className="flex items-center justify-between gap-3 text-xs">
                  <span className="flex items-center gap-2 min-w-0">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                    <span className="font-semibold text-slate-700 truncate">{item.name}</span>
                  </span>
                  <span className="font-mono font-bold text-slate-900 shrink-0">{item.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </VisualCard>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1.15fr_0.85fr] gap-6">
        <VisualCard
          icon={<BarChart3 className="w-4 h-4 text-sky-700" />}
          title="Perbandingan Tempat Ibadah dan Sekolah"
          subtitle="Stacked bar memperlihatkan komposisi jumlah rumah ibadah dan lembaga pendidikan pada setiap agama."
          action={<span className="text-4xs font-mono font-bold uppercase bg-sky-50 text-sky-700 px-2 py-1 rounded-md">Compare</span>}
        >
          <StackedComparison rows={religionComparison} />
        </VisualCard>

        <VisualCard
          icon={<Users className="w-4 h-4 text-rose-700" />}
          title="Distribusi Usia Jemaat"
          subtitle="Vertical bar chart untuk melihat struktur umur anggota atau jemaat yang telah terdata."
        >
          <VerticalBarChart items={memberAgeGroups} emptyText="Belum ada tanggal lahir jemaat." />
        </VisualCard>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[0.9fr_1.1fr] gap-6">
        <VisualCard
          icon={<Users className="w-4 h-4 text-slate-700" />}
          title="Kapasitas Tempat Ibadah"
          subtitle="Tile chart kapasitas total per agama, supaya perbandingan skala sarana lebih mudah dibaca."
        >
          <CapacityTiles rows={religionComparison} />
        </VisualCard>

        <VisualCard
          icon={<MapPin className="w-4 h-4 text-sky-700" />}
          title="Heatmap Statistik Kecamatan"
          subtitle="Warna yang lebih pekat menunjukkan jumlah sarana keagamaan dan pendidikan yang lebih tinggi."
          action={<span className="text-4xs font-mono font-bold uppercase bg-slate-100 text-slate-500 px-2 py-1 rounded-md">Region</span>}
        >
          <RegionHeatmap regions={regions} />
        </VisualCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <VisualCard
          icon={<Layers className="w-4 h-4 text-slate-700" />}
          title="Kategori Sarana"
          subtitle="Rincian tipe rumah ibadah."
        >
          <HorizontalBars items={worshipByType} emptyText="Belum ada kategori sarana." />
        </VisualCard>

        <VisualCard
          icon={<BriefcaseBusiness className="w-4 h-4 text-orange-700" />}
          title="Pekerjaan Jemaat"
          subtitle="Pekerjaan dominan dari data anggota."
        >
          <HorizontalBars items={memberOccupation} emptyText="Belum ada data pekerjaan jemaat." />
        </VisualCard>

        <VisualCard
          icon={<Award className="w-4 h-4 text-amber-700" />}
          title="Akreditasi Sekolah"
          subtitle="Mutu administrasi lembaga pendidikan."
        >
          <HorizontalBars items={schoolAccreditation} emptyText="Belum ada data akreditasi sekolah." />
        </VisualCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <VisualCard
          icon={<BarChart3 className="w-4 h-4 text-blue-700" />}
          title="Sekolah Keagamaan Per Agama"
          subtitle="Perbandingan lembaga pendidikan agama yang terdata."
        >
          <HorizontalBars items={schoolsByReligion} emptyText="Belum ada data sekolah." />
        </VisualCard>

        <VisualCard
          icon={<ShieldCheck className="w-4 h-4 text-sky-700" />}
          title="Legalitas Rumah Ibadah"
          subtitle="Status verifikasi administrasi rumah ibadah."
        >
          <HorizontalBars items={worshipStatus} emptyText="Belum ada data status legalitas." />
        </VisualCard>
      </div>

      <VisualCard
        icon={<BarChart3 className="w-4 h-4 text-sky-700" />}
        title="Matriks Data Per Agama"
        subtitle="Tabel pembanding rinci untuk membaca jumlah, kapasitas, siswa, dan guru dalam satu tempat."
        action={<span className="text-4xs font-mono font-bold uppercase bg-sky-50 text-sky-700 px-2 py-1 rounded-md">Detail</span>}
      >
        <ReligionComparisonTable rows={religionComparison} />
      </VisualCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <VisualCard
          icon={<CheckCircle className="w-4 h-4 text-slate-700" />}
          title="Ringkasan Mutu Data"
          subtitle="Kualitas kelengkapan data input dan kapasitas sistem."
        >
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <span className="text-4xs text-slate-400 font-mono uppercase block">Tingkat Verifikasi</span>
              <strong className="text-xl font-black text-slate-900 font-display">{getPercent(verifiedWorships, worships.length)}%</strong>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <span className="text-4xs text-slate-400 font-mono uppercase block">Wilayah Aktif</span>
              <strong className="text-xl font-black text-slate-900 font-display">{regionRows.length}</strong>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <span className="text-4xs text-slate-400 font-mono uppercase block">Data Jemaat Lengkap</span>
              <strong className="text-xl font-black text-slate-900 font-display">{members.filter(m => m.name && m.birthDate && m.education && m.occupation).length}</strong>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <span className="text-4xs text-slate-400 font-mono uppercase block">Kapasitas Total</span>
              <strong className="text-xl font-black text-slate-900 font-display">{totalCapacity.toLocaleString('id-ID')}</strong>
            </div>
          </div>
        </VisualCard>

        <VisualCard
          icon={<MapPin className="w-4 h-4 text-sky-700" />}
          title="Statistik Resmi Kecamatan"
          subtitle="Mengolah tabel region_stats: rumah ibadah, sekolah, ragam agama, dan indeks kerukunan."
          action={<span className="text-4xs font-mono font-bold uppercase bg-slate-100 text-slate-500 px-2 py-1 rounded-md">Table</span>}
        >
          <RegionFacilityTable regions={regions} />
        </VisualCard>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="p-5 bg-slate-50 border-b border-slate-200">
          <h3 className="text-sm font-black text-slate-900 font-display flex items-center gap-2">
            <MapPin className="w-4 h-4 text-sky-700" />
            Sebaran Wilayah Berdasarkan Input Sistem
          </h3>
          <p className="text-3xs text-slate-400 mt-1">Wilayah diekstrak dari alamat rumah ibadah dan sekolah yang dimasukkan operator.</p>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-xs text-left">
            <thead className="bg-white border-b border-slate-100 text-4xs uppercase font-mono text-slate-400">
              <tr>
                <th className="p-3.5">Wilayah</th>
                <th className="p-3.5">Rumah Ibadah</th>
                <th className="p-3.5">Sekolah</th>
                <th className="p-3.5">Jemaat</th>
                <th className="p-3.5">Agama Aktif</th>
                <th className="p-3.5">Skor Keragaman</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {regionRows.map(row => (
                <tr key={row.region} className="hover:bg-slate-50">
                  <td className="p-3.5 font-bold text-slate-900">{row.region}</td>
                  <td className="p-3.5 font-mono">{row.worships}</td>
                  <td className="p-3.5 font-mono">{row.schools}</td>
                  <td className="p-3.5 font-mono">{row.members}</td>
                  <td className="p-3.5 font-mono">{row.religions.size}</td>
                  <td className="p-3.5">
                    <div className="flex items-center gap-2 min-w-32">
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden flex-1">
                        <div className="h-full bg-sky-600 rounded-full" style={{ width: `${row.diversityScore}%` }} />
                      </div>
                      <span className="font-mono font-bold text-slate-900">{row.diversityScore}</span>
                    </div>
                  </td>
                </tr>
              ))}
              {regionRows.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">Belum ada data wilayah dari input sistem.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
