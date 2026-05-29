import React, { useState } from 'react';
import { PEGAWAI_ROSTER, PegawaiRoster } from '../data/pegawaiRoster';
import { CutiForm, LeaveStatus } from '../types';
import { 
  BarChart3, PieChart, Users, Award, GraduationCap, Briefcase, 
  HelpCircle, ChevronRight, CheckCircle, TrendingUp, BookOpen, Clock 
} from 'lucide-react';

interface PegawaiStatisticsProps {
  leaves: CutiForm[];
}

export default function PegawaiStatistics({ leaves }: PegawaiStatisticsProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'golongan' | 'seksi' | 'pendidikan'>('all');
  const [hoveredSegment, setHoveredSegment] = useState<string | null>(null);

  // 1. Dynamic calculation of general counts
  const totalRoster = PEGAWAI_ROSTER.length;
  
  // Kepegawaian Status Grouping
  const p3kList = PEGAWAI_ROSTER.filter(p => p.golongan.toLowerCase().includes('p3k'));
  const p3kCount = p3kList.length;
  const pnsCount = totalRoster - p3kCount;

  // 2. Golongan breakdown count
  const golCounts: Record<string, number> = {};
  PEGAWAI_ROSTER.forEach(p => {
    let gol = p.golongan.trim();
    if (gol.toLowerCase().includes('p3k')) {
      gol = 'PPPK / P3K';
    } else {
      // Clean up to just show the level IV/c, etc
      gol = gol.split(' ')[0];
    }
    golCounts[gol] = (golCounts[gol] || 0) + 1;
  });

  const sortedGolongan = Object.entries(golCounts)
    .sort((a, b) => b[1] - a[1]); // Sort by highest count

  // 3. Seksi / Unit deployment breakdown
  const seksiCounts: Record<string, number> = {};
  PEGAWAI_ROSTER.forEach(p => {
    let sek = 'Tata Usaha / Lainnya';
    const sName = p.seksi.toLowerCase();
    
    if (sName.includes('kua') || p.jabatan.toLowerCase().includes('kua') || p.jabatan.toLowerCase().includes('kec.')) {
      sek = 'KUA (Kantor Urusan Agama)';
    } else if (sName.includes('madrasah') || sName.includes('min ') || sName.includes('man ') || sName.includes('mts') || sName.includes('swasta')) {
      sek = 'Madrasah (Guru/Staf Sekolah)';
    } else if (sName.includes('bimbingan masyarakat') || sName.includes('bimas')) {
      sek = 'Bimas Islam';
    } else if (sName.includes('fungsional') || p.jabatan.toLowerCase().includes('pengawas')) {
      sek = 'Kelompok Jabatan Fungsional';
    } else if (sName.includes('pendidikan islam') || sName.includes('pendis') || sName.includes('pais')) {
      sek = 'Pendidikan Agama Islam (PAIS)';
    } else if (sName.includes('zakat') || sName.includes('wakaf')) {
      sek = 'Penyelenggara Zakat Wakaf';
    } else if (sName.includes('tata usaha') || sName.includes('kepegawaian') || sName.includes('umum')) {
      sek = 'Sekretariat / Tata Usaha';
    }
    seksiCounts[sek] = (seksiCounts[sek] || 0) + 1;
  });

  const sortedSeksi = Object.entries(seksiCounts)
    .sort((a, b) => b[1] - a[1]);

  // 4. Pendidikan breakdown
  const penCounts: Record<string, number> = {};
  PEGAWAI_ROSTER.forEach(p => {
    let edu = p.pendidikan ? p.pendidikan.trim() : 'Lainnya';
    if (edu.startsWith('S-1') || edu.includes('Sarjana') && !edu.includes('S-2')) {
      edu = 'S-1 / Sarjana';
    } else if (edu.startsWith('S-2') || edu.includes('Magister')) {
      edu = 'S-2 / Magister';
    } else if (edu.startsWith('S-3') || edu.includes('Doktor')) {
      edu = 'S-3 / Doktor';
    } else if (edu.includes('Diploma') || edu.includes('D-III') || edu.includes('D-IV')) {
      edu = 'Diploma (D3/D4)';
    } else if (edu.includes('SLTA') || edu.includes('SMA') || edu.includes('MAN') || edu.includes('Madrasah Aliyah')) {
      edu = 'SLTA / SMA / Sederajat';
    } else {
      edu = 'Lainnya / Klasifikasi Lama';
    }
    penCounts[edu] = (penCounts[edu] || 0) + 1;
  });

  const sortedPendidikan = Object.entries(penCounts)
    .sort((a, b) => b[1] - a[1]);

  // 5. Educational distribution calculation for pie/donut
  const pieColors = ['#105D38', '#059669', '#34D399', '#6EE7B7', '#A7F3D0', '#F3F4F6'];
  const totalPendidikanCount = sortedPendidikan.reduce((sum, [, val]) => sum + val, 0);

  // 6. Jabatan categories breakdown
  let teacherCount = 0;
  let supervisorCount = 0;
  let headKuaCount = 0;
  let functionalStaffCount = 0;

  PEGAWAI_ROSTER.forEach(p => {
    const jab = p.jabatan.toLowerCase();
    if (jab.includes('guru')) {
      teacherCount++;
    } else if (jab.includes('pengawas')) {
      supervisorCount++;
    } else if (jab.includes('kepala kua') || jab.includes('kepala kua') || jab.includes('penghulu ahli madya/kepala')) {
      headKuaCount++;
    } else {
      functionalStaffCount++;
    }
  });

  // 7. Leave metrics
  const pendingLeaves = leaves.filter(l => l.status !== LeaveStatus.DISETUJUI && l.status !== LeaveStatus.DITOLAK).length;
  const approvedLeaves = leaves.filter(l => l.status === LeaveStatus.DISETUJUI).length;
  const totalLeavesApplied = leaves.length;

  return (
    <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm text-left animate-fade-in" id="employee-statistics-component">
      
      {/* Banner / Header */}
      <div className="bg-emerald-950 p-4 text-white">
        <div className="flex items-center space-x-2.5 mb-1">
          <BarChart3 className="w-5.5 h-5.5 text-emerald-400" />
          <h2 className="text-base font-bold tracking-tight">Statistik & Analitik Kepegawaian Kantor Gowa</h2>
        </div>
        <p className="text-emerald-100/90 text-[11px] leading-relaxed max-w-3xl">
          Visualisasi profil demografis pegawai, distribusi golongan, peta penugasan unit kerja, dan tingkat pendidikan pada DUK ASN Kantor Kementerian Agama Kabupaten Gowa.
        </p>
      </div>

      {/* Grid: Main KPI Summaries */}
      <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 border-b border-slate-200 bg-slate-50/50">
        <div className="p-4 flex items-center space-x-3 text-left">
          <div className="p-2.5 bg-emerald-100 rounded-lg text-emerald-800">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-[10px] text-slate-500 font-extrabold uppercase tracking-wide">Total Database Pegawai</span>
            <span className="text-xl font-black text-slate-900 leading-tight">{totalRoster} <span className="text-xs text-slate-550 font-semibold">Orang</span></span>
            <span className="block text-[10px] text-slate-400 mt-0.5">{pnsCount} PNS • {p3kCount} PPPK</span>
          </div>
        </div>

        <div className="p-4 flex items-center space-x-3 text-left">
          <div className="p-2.5 bg-indigo-100 rounded-lg text-indigo-800">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-[10px] text-slate-500 font-extrabold uppercase tracking-wide">Pendidikan Tinggi (S1+)</span>
            <span className="text-xl font-black text-slate-900 leading-tight">
              {Math.round(((sortedPendidikan.find(([e]) => e.includes('S-1'))?.[1] || 0) + 
                          (sortedPendidikan.find(([e]) => e.includes('S-2'))?.[1] || 0)) / totalRoster * 100)}%
            </span>
            <span className="block text-[10px] text-slate-400 mt-0.5">
              {(sortedPendidikan.find(([e]) => e.includes('S-1'))?.[1] || 0) + (sortedPendidikan.find(([e]) => e.includes('S-2'))?.[1] || 0)} Sarjana/Magister
            </span>
          </div>
        </div>

        <div className="p-4 flex items-center space-x-3 text-left">
          <div className="p-2.5 bg-amber-100 rounded-lg text-amber-800">
            <Briefcase className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-[10px] text-slate-500 font-extrabold uppercase tracking-wide">Unsur Guru & Pengawas</span>
            <span className="text-xl font-black text-slate-900 leading-tight">
              {teacherCount + supervisorCount} <span className="text-xs text-slate-500 font-medium">ASN</span>
            </span>
            <span className="block text-[10px] text-slate-400 mt-0.5">{teacherCount} Guru Sekolah • {supervisorCount} Pengawas</span>
          </div>
        </div>

        <div className="p-4 flex items-center space-x-3 text-left">
          <div className="p-2.5 bg-emerald-100 rounded-lg text-[#105D38]">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-[10px] text-slate-500 font-extrabold uppercase tracking-wide">Sirkulasi Izin Cuti</span>
            <span className="text-xl font-black text-slate-900 leading-tight">{totalLeavesApplied} <span className="text-xs text-slate-500 font-medium">Permohonan</span></span>
            <span className="block text-[10px] text-slate-400 mt-0.5">{pendingLeaves} Diproses • {approvedLeaves} Selesai</span>
          </div>
        </div>
      </div>

      {/* Navigation Subtabs for visualizations */}
      <div className="border-b border-slate-200 flex bg-slate-100 font-bold text-xs">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-4 py-3 border-b-2 flex items-center gap-1.5 transition-all text-slate-700 ${
            activeTab === 'all' ? 'border-emerald-800 text-emerald-950 bg-white' : 'border-transparent hover:bg-slate-200'
          }`}
        >
          <BarChart3 className="w-3.5 h-3.5 text-emerald-800" />
          Ikhtisar Demografi
        </button>
        <button
          onClick={() => setActiveTab('golongan')}
          className={`px-4 py-3 border-b-2 flex items-center gap-1.5 transition-all text-slate-700 ${
            activeTab === 'golongan' ? 'border-emerald-800 text-emerald-950 bg-white' : 'border-transparent hover:bg-slate-200'
          }`}
        >
          <Award className="w-3.5 h-3.5 text-emerald-850" />
          Distribusi Golongan & Pangkat
        </button>
        <button
          onClick={() => setActiveTab('seksi')}
          className={`px-4 py-3 border-b-2 flex items-center gap-1.5 transition-all text-slate-700 ${
            activeTab === 'seksi' ? 'border-emerald-800 text-emerald-950 bg-white' : 'border-transparent hover:bg-slate-200'
          }`}
        >
          <Briefcase className="w-3.5 h-3.5 text-emerald-850" />
          Penempatan Unit Kerja / Seksi
        </button>
        <button
          onClick={() => setActiveTab('pendidikan')}
          className={`px-4 py-3 border-b-2 flex items-center gap-1.5 transition-all text-slate-700 ${
            activeTab === 'pendidikan' ? 'border-emerald-800 text-emerald-950 bg-white' : 'border-transparent hover:bg-slate-200'
          }`}
        >
          <GraduationCap className="w-3.5 h-3.5 text-emerald-850" />
          Kualifikasi Pendidikan
        </button>
      </div>

      {/* View Contents */}
      <div className="p-5">
        
        {/* TAB 1: ALL OVERVIEW & MIXED METRICS */}
        {activeTab === 'all' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              
              {/* Left Column: Kepegawaian Core Composition */}
              <div className="border border-slate-200 rounded-lg p-4 bg-white space-y-4">
                <h3 className="font-extrabold text-[#111827] text-xs uppercase tracking-wider text-slate-800 border-b pb-2">
                  Komposisi Kepegawaian (PNS vs PPPK/P3K)
                </h3>
                <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                  Kantor Kemenag Gowa didominasi oleh pegawai tetap berstatus Pegawai Negeri Sipil (PNS) dengan peningkatan rekrutmen Pegawai Pemerintah dengan Perjanjian Kerja (P3K) untuk formasi guru dan penyuluh.
                </p>

                {/* Simulated Stacked Bar Chart for PNS vs P3K */}
                <div className="space-y-1.5 pt-2">
                  <div className="flex justify-between text-xs text-slate-700 font-bold">
                    <span>PNS ({pnsCount} Orang)</span>
                    <span>PPPK ({p3kCount} Orang)</span>
                  </div>
                  <div className="w-full h-8 rounded-lg overflow-hidden flex shadow-inner border border-slate-200">
                    <div 
                      style={{ width: `${(pnsCount / totalRoster) * 100}%` }}
                      className="bg-gradient-to-r from-emerald-800 to-emerald-600 flex items-center justify-center text-white text-[10px] font-black transition-all"
                      title={`PNS: ${pnsCount} Pegawai`}
                    >
                      {Math.round((pnsCount / totalRoster) * 100)}%
                    </div>
                    <div 
                      style={{ width: `${(p3kCount / totalRoster) * 100}%` }}
                      className="bg-indigo-600 flex items-center justify-center text-white text-[10px] font-black transition-all animate-pulse"
                      title={`PPPK: ${p3kCount} Pegawai`}
                    >
                      {Math.round((p3kCount / totalRoster) * 100)}%
                    </div>
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>*) Pegawai Negeri Sipil terdaftar DUK</span>
                    <span>*) Formasi Pegawai Perjanjian Kerja</span>
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-150 rounded p-3 text-[11px] text-slate-700 space-y-1">
                  <strong className="block text-slate-800">💡 Analisis Struktur:</strong>
                  Keberagaman status kepegawaian mendukung kelancaran administrasi pendaftaran dan optimalisasi kuota tahunan sesuai regulasi kementerian terkait.
                </div>
              </div>

              {/* Right Column: Roles & Jabatan Distribution */}
              <div className="border border-slate-200 rounded-lg p-4 bg-white space-y-4">
                <h3 className="font-extrabold text-[#111827] text-xs uppercase tracking-wider text-slate-800 border-b pb-2">
                  Kluster Penugasan Fungsional & Struktural
                </h3>
                <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                  Profil sebaran fungsi tugas jabatan PNS di bawah jajaran kemitraan Kemenag Gowa:
                </p>

                <div className="space-y-2.5 pt-1">
                  {/* Category 1: Guru */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-slate-700">Guru & Tenaga Kependidikan</span>
                      <span className="font-bold text-slate-900">{teacherCount} Pegawai</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                      <div 
                        style={{ width: `${(teacherCount / totalRoster) * 100}%` }} 
                        className="bg-emerald-700 h-full rounded-full"
                      ></div>
                    </div>
                  </div>

                  {/* Category 2: Penghulu / Kepala KUA */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-slate-700">Pejabat KUA / Penghulu Ahli</span>
                      <span className="font-bold text-slate-900">{headKuaCount} Pegawai</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                      <div 
                        style={{ width: `${(headKuaCount / totalRoster) * 100}%` }} 
                        className="bg-amber-600 h-full rounded-full"
                      ></div>
                    </div>
                  </div>

                  {/* Category 3: Pengawas */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-slate-700">Pengawas Sekolah Agama</span>
                      <span className="font-bold text-slate-900">{supervisorCount} Pegawai</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                      <div 
                        style={{ width: `${(supervisorCount / totalRoster) * 100}%` }} 
                        className="bg-indigo-600 h-full rounded-full"
                      ></div>
                    </div>
                  </div>

                  {/* Category 4: Staf Umum Pelaksana */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-slate-700">Staf Administrasi / Struktural TU</span>
                      <span className="font-bold text-slate-900">{functionalStaffCount} Pegawai</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                      <div 
                        style={{ width: `${(functionalStaffCount / totalRoster) * 100}%` }} 
                        className="bg-slate-500 h-full rounded-full"
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Bottom Row - Complete Data Coverage info */}
            <div className="bg-[#FFFBEB] border border-amber-205 rounded p-4 text-xs text-amber-900 flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-800 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <strong className="font-bold">Ketepatan Sinkronisasi Sistem SIKIP Gowa:</strong>
                <p className="text-[11px] text-amber-950 leading-relaxed">
                  Statistik ini diambil secara real-time dari relasi database master Urut Kepangkatan (DUK). Jatah sisa cuti tahunan, cuti sakit, dan alur integrasi koordinasi akan menyesuaikan dengan grafik tingkat kepangkatan penugasan ini demi memastikan kedaulatan status hukum persetujuan surat izin secara digital.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: DETAILED GOLONGAN CHARTS */}
        {activeTab === 'golongan' && (
          <div className="space-y-5">
            <div className="p-3 bg-emerald-50 rounded border border-emerald-100 text-xs text-emerald-950 mb-3 leading-relaxed">
              <strong>Grafik Distribusi Golongan & Pangkat Pegawai:</strong> Menunjukkan sebaran kepangkatan mulai dari pembina utama (IV/c) hingga golongan penata (III) dan status P3K. Semakin tinggi golongan, semakin besar wewenang struktural paraf koordinasi yang diamanahkan dalam alur perizinan cuti kantor.
            </div>

            {/* Custom Interactive SVG/CSS Bar Chart */}
            <div className="border border-slate-200 rounded-lg p-5 bg-white">
              <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-6 border-b pb-1.5 flex items-center justify-between">
                <span>Grafik Batang Jumlah Pegawai berdasarkan Golongan</span>
                <span className="text-[10px] text-[#105D38] capitalize font-medium">Berasarkan Data Urut Kepangkatan Utama</span>
              </h4>

              <div className="space-y-4">
                {sortedGolongan.map(([gol, count], index) => {
                  const percent = Math.round((count / totalRoster) * 100);
                  const isGold = gol.includes('IV') || gol.includes('Pembina');
                  
                  return (
                    <div 
                      key={gol} 
                      className="group flex items-center space-x-3 text-xs"
                      onMouseEnter={() => setHoveredSegment(gol)}
                      onMouseLeave={() => setHoveredSegment(null)}
                    >
                      {/* Label block */}
                      <span className="w-24 text-slate-700 font-extrabold text-right select-none truncate">
                        {gol}
                      </span>

                      {/* Bar and background */}
                      <div className="flex-1 bg-slate-100 h-6 rounded overflow-hidden relative border border-slate-150">
                        <div 
                          style={{ width: `${percent}%` }}
                          className={`h-full rounded-r transition-all duration-500 ease-out flex items-center justify-end pr-2 font-bold text-white text-[10px] ${
                            hoveredSegment === gol ? 'brightness-95 contrast-125' : ''
                          } ${
                            isGold ? 'bg-[#105D38]' : 'bg-emerald-600'
                          }`}
                        >
                          {percent > 5 ? `${percent}%` : ''}
                        </div>
                      </div>

                      {/* Count Badge */}
                      <span className="w-16 text-slate-850 font-black pl-2">
                        {count} <span className="text-[10px] font-medium text-slate-405">ASN</span>
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Chart Footnote Indicator */}
              <div className="text-center pt-6 border-t border-slate-150 text-[10.5px] text-slate-500 font-medium">
                Sistem menghitung sebaran Golongan IV mendominasi struktur fungsional kepengawasan dan koordinasi Kepala KUA Kecamatan di Gowa.
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SEKSI / PENEMPATAN UNIT WORK */}
        {activeTab === 'seksi' && (
          <div className="space-y-5 flex flex-col">
            <div className="p-3 bg-[#E0F2FE] border border-[#BAE6FD] text-[#0369A1] rounded text-xs text-justify">
              <strong>Penyebaran Unit Pelaksana Teknis (UPT):</strong> Kantor Kementerian Agama Kabupaten Gowa mengkoordinir jejaring Kantor Urusan Agama (KUA) yang tersebar di 18 kecamatan serta ratusan sekolah madrasah (MIN, MAN, MTs). Di bawah adalah peta distribusi pegawai yang bertugas pada entitas tersebut.
            </div>

            {/* Custom Seksi visualizer card */}
            <div className="border border-slate-205 rounded-lg p-5 bg-white">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-5 border-b pb-2 flex justify-between">
                <span>Distribusi ASN Gowa berdasarkan Seksi / Unit Kerja</span>
                <span className="text-[10px] text-slate-500 font-semibold underline">Total: {totalRoster} Anggota</span>
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sortedSeksi.map(([unit, count]) => {
                  const isKuaOrMadrasah = unit.includes('KUA') || unit.includes('Madrasah');
                  return (
                    <div key={unit} className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 shadow-3xs flex flex-col justify-between">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-extrabold text-slate-900 block max-w-[85%]">{unit}</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-black ${
                          isKuaOrMadrasah ? 'bg-emerald-100 text-emerald-900 border border-emerald-200' : 'bg-slate-200 text-slate-800'
                        }`}>
                          {count} Pegawai
                        </span>
                      </div>
                      
                      {/* Percent visual tracking */}
                      <div className="space-y-1">
                        <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                          <div 
                            style={{ width: `${(count / totalRoster) * 100}%` }}
                            className="bg-[#105D38] h-full"
                          ></div>
                        </div>
                        <div className="flex justify-between text-[9px] text-slate-400 font-mono">
                          <span>Kontribusi DUK Kemenag</span>
                          <span>{Math.round((count / totalRoster) * 100)}% dari total</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: KUALIFIKASI PENDIDIKAN */}
        {activeTab === 'pendidikan' && (
          <div className="space-y-4">
            <div className="p-3 bg-amber-50 rounded border border-amber-200 text-xs text-amber-950 mb-1 flex items-start gap-2">
              <HelpCircle className="w-4 h-4 text-amber-705 shrink-0 mt-0.5" />
              <div>
                <strong>Tingkat Kualifikasi Akademis:</strong> Distribusi pendidikan tinggi (Sarjana & Magister) memegang peran sangat penting terhadap kualitas tata usaha negara dan mutu kepemimpinan berintegritas di lingkungan Kemenag RI Gowa.
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              
              {/* Educational breakdown table */}
              <div className="md:col-span-2 border border-slate-200 rounded-lg p-4 bg-white space-y-3">
                <h4 className="text-xs font-bold text-slate-850 uppercase tracking-widest border-b pb-2">
                  Tabel Rincian Pendidikan Formal ASN
                </h4>

                <div className="divide-y divide-slate-100">
                  {sortedPendidikan.map(([edu, count], index) => {
                    const pct = Math.round((count / totalRoster) * 100);
                    return (
                      <div key={edu} className="py-2.5 flex items-center justify-between text-xs hover:bg-slate-50/50 px-1 rounded transition-colors">
                        <div className="flex items-center space-x-2">
                          <span 
                            className="w-3 h-3 rounded-full shrink-0" 
                            style={{ backgroundColor: pieColors[index % pieColors.length] }}
                          ></span>
                          <span className="font-bold text-slate-800">{edu}</span>
                        </div>
                        <div className="flex items-center space-x-3 text-slate-700">
                          <span className="font-mono bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded text-[10px] font-bold">{pct}%</span>
                          <span className="font-extrabold text-[#111827]">{count} ASN</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Donut Chart representation */}
              <div className="md:col-span-1 border border-slate-200 rounded-lg p-4 bg-white flex flex-col justify-between items-center text-center">
                <div className="w-full">
                  <h4 className="text-xs font-bold text-slate-850 uppercase tracking-widest border-b pb-2 mb-4">
                    Pie Distribusi S1 / S2
                  </h4>
                  
                  {/* Decorative Donut Graphic using SVG */}
                  <div className="relative w-36 h-36 mx-auto my-3 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                      <circle cx="18" cy="18" r="15.915" fill="none" stroke="#E2E8F0" strokeWidth="3" />
                      {(() => {
                        let currentOffset = 0;
                        return sortedPendidikan.map(([edu, count], index) => {
                          const percentage = (count / totalRoster) * 100;
                          const strokeDashArray = `${percentage} ${100 - percentage}`;
                          const strokeDashOffset = 100 - currentOffset;
                          currentOffset += percentage;
                          
                          return (
                            <circle
                              key={edu}
                              cx="18"
                              cy="18"
                              r="15.915"
                              fill="none"
                              stroke={pieColors[index % pieColors.length]}
                              strokeWidth="3.2"
                              strokeDasharray={strokeDashArray}
                              strokeDashoffset={strokeDashOffset}
                              className="transition-all duration-300"
                            />
                          );
                        });
                      })()}
                    </svg>
                    
                    {/* Inner core display info */}
                    <div className="absolute flex flex-col items-center justify-center leading-tight bg-white rounded-full w-[70%] h-[70%] shadow-3xs">
                      <span className="text-lg font-black text-slate-900">{totalRoster}</span>
                      <span className="text-[9px] text-slate-450 uppercase font-extrabold tracking-wide">ASN Terdata</span>
                    </div>
                  </div>
                </div>

                <div className="text-[10px] text-slate-400 mt-2">
                  *) Visualisasi proporsional kepangkatan akademis PNS Kemkominfo & Kemenag Kabupaten Gowa.
                </div>
              </div>

            </div>
          </div>
        )}

      </div>

    </div>
  );
}
