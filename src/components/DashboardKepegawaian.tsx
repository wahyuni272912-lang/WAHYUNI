/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Pegawai, CutiForm, LeaveStatus, CutiBersama } from '../types';
import { formatIndoDate } from '../utils';
import { exportToCSV } from '../utils';
import { 
  ClipboardCheck, Sparkles, FileSpreadsheet, Plus, Trash2, 
  ShieldAlert, Award, Calendar, CheckSquare, RefreshCw, 
  TrendingUp, Users 
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';

interface DashboardKepegawaianProps {
  currentStaff: Pegawai;
  leaves: CutiForm[];
  allPegawai: Pegawai[];
  cutiBersamaList: CutiBersama[];
  onVerifyQuota: (leaveId: string, catatan: string) => void;
  onDraftLetter: (leaveId: string, docNumber: string, catatan: string) => void;
  onAddCutiBersama: (description: string, date: string) => void;
  onDeleteCutiBersama: (id: string) => void;
}

export default function DashboardKepegawaian({
  currentStaff,
  leaves,
  allPegawai,
  cutiBersamaList,
  onVerifyQuota,
  onDraftLetter,
  onAddCutiBersama,
  onDeleteCutiBersama
}: DashboardKepegawaianProps) {
  // Action state
  const [selectedVerifyId, setSelectedVerifyId] = useState<string | null>(null);
  const [catatanVerif, setCatatanVerif] = useState('');

  const [selectedDraftId, setSelectedDraftId] = useState<string | null>(null);
  const [catatanDraft, setCatatanDraft] = useState('');
  const [manualDocNum, setManualDocNum] = useState('');

  // Add cuti bersama form states
  const [cbDesc, setCbDesc] = useState('');
  const [cbDate, setCbDate] = useState('');

  // --- Calculate Employee Statistics for Visual Charts (PNS vs PPPK & Golongan) ---
  const totalPegawaiCount = allPegawai.length;
  
  let pnsCount = 0;
  let pppkCount = 0;
  const gCounts = {
    'Golongan IV': 0,
    'Golongan III': 0,
    'Golongan II': 0,
    'Golongan I': 0,
    'PPPK': 0
  };

  allPegawai.forEach((p) => {
    const rawGol = (p.golongan || '').trim();
    const cleanGol = rawGol.toUpperCase();
    const cleanJab = (p.jabatan || '').toUpperCase();

    // 1. Determine PNS vs PPPK status
    const isPppk = cleanGol.includes('P3K') || 
                   cleanGol.includes('PPPK') || 
                   cleanJab.includes('PPPK') || 
                   cleanJab.includes('P3K') ||
                   ['V', 'IX', 'X', 'XI', 'XII', 'LAIN-LAIN'].includes(cleanGol);

    if (isPppk) {
      pppkCount++;
      gCounts['PPPK']++;
    } else {
      pnsCount++;
      // Determine Broad Golongan Group
      if (cleanGol.includes('IV') || cleanGol.includes('PEMBINA')) {
        gCounts['Golongan IV']++;
      } else if (cleanGol.includes('III') || cleanGol.includes('PENATA')) {
        gCounts['Golongan III']++;
      } else if (cleanGol.includes('II') || cleanGol.includes('PENGATUR')) {
        gCounts['Golongan II']++;
      } else if (cleanGol.includes('I') || cleanGol.includes('JURU')) {
        gCounts['Golongan I']++;
      } else {
        // Fallback for unclassified PNS
        gCounts['Golongan III']++; 
      }
    }
  });

  // Data format for Recharts PieChart (Status Kepegawaian)
  const statusData = [
    { name: 'Pegawai Negeri Sipil (PNS)', value: pnsCount, color: '#105D38' },
    { name: 'Pegawai Pemerintah (PPPK)', value: pppkCount, color: '#4F46E5' }
  ].filter(d => d.value > 0);

  // Data format for Recharts BarChart (Broad Golongan Group)
  const golonganData = [
    { name: 'Golongan IV', value: gCounts['Golongan IV'], color: '#105D38' },
    { name: 'Golongan III', value: gCounts['Golongan III'], color: '#059669' },
    { name: 'Golongan II', value: gCounts['Golongan II'], color: '#34D399' },
    { name: 'Golongan I', value: gCounts['Golongan I'], color: '#A7F3D0' },
    { name: 'PPPK', value: gCounts['PPPK'], color: '#4F46E5' }
  ].filter(d => d.value > 0);

  // Custom tooltips
  const CustomStatusTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      const pct = totalPegawaiCount > 0 ? ((data.value / totalPegawaiCount) * 105).toFixed(1) : 0;
      // Adjust factor for 100% total coverage
      const realPct = totalPegawaiCount > 0 ? ((data.value / totalPegawaiCount) * 100).toFixed(1) : 0;
      return (
        <div className="bg-slate-900 border border-slate-800 text-white p-2.5 text-[11px] rounded shadow-lg font-sans">
          <p className="font-bold text-slate-200">{data.name}</p>
          <p className="text-[#34D399] font-mono mt-0.5 font-bold">
            {data.value} Pegawai ({realPct}%)
          </p>
        </div>
      );
    }
    return null;
  };

  const CustomGolonganTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      const realPct = totalPegawaiCount > 0 ? ((data.value / totalPegawaiCount) * 100).toFixed(1) : 0;
      return (
        <div className="bg-slate-900 border border-slate-800 text-white p-2.5 text-[11px] rounded shadow-lg font-sans">
          <p className="font-bold text-slate-200">{data.name}</p>
          <p className="text-[#34D399] font-mono mt-0.5 font-bold">
            {data.value} Pegawai ({realPct}%)
          </p>
        </div>
      );
    }
    return null;
  };

  // Leaves divided by task queues
  const verificationQueue = leaves.filter((l) => l.status === LeaveStatus.PENDING_VERIFIKASI);
  const draftingQueue = leaves.filter((l) => l.status === LeaveStatus.PENDING_DRAFTING);

  const activeVerifyLeave = leaves.find(l => l.id === selectedVerifyId);
  const activeDraftLeave = leaves.find(l => l.id === selectedDraftId);

  // Trigger Excel Export for everything
  const handleExportData = () => {
    exportToCSV(leaves, `rekapitulasi_cuti_kemenag_gowa_${new Date().getFullYear()}.csv`);
  };

  const handleVerifySubmit = (id: string) => {
    onVerifyQuota(id, catatanVerif || 'Kuota cuti tahunan terverifikasi dan memenuhi standar regulasi.');
    setSelectedVerifyId(null);
    setCatatanVerif('');
  };

  const handleDraftSubmit = (id: string, requesterNip: string) => {
    // Generate standard MORA code if empty
    const seq = Math.floor(Math.random() * 200) + 50;
    const finalNum = manualDocNum.trim() || `B-${seq}/Kk.21.06/KP.01.1/05/2026`;
    
    onDraftLetter(id, finalNum, catatanDraft || 'Draf dicocokkan dengan Buku Register Cuti digital.');
    setSelectedDraftId(null);
    setCatatanDraft('');
    setManualDocNum('');
  };

  const handleAddCb = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cbDesc.trim() || !cbDate) {
      alert('Mohon lengkapi penjelasan dan tanggal Cuti Bersama.');
      return;
    }
    onAddCutiBersama(cbDesc, cbDate);
    setCbDesc('');
    setCbDate('');
  };

  return (
    <div className="space-y-6 text-left animate-fade-in" id="kepegawaian-dashboard">
      
      {/* Banner & Export Panel */}
      <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="px-2 py-0.5 bg-[#F0FDF4] text-[#105D38] text-[9px] uppercase font-bold tracking-wider rounded border border-emerald-100">
            Hak Akses: Administrator Kepegawaian
          </span>
          <h3 className="font-bold text-slate-800 text-sm mt-1.5 flex items-center gap-1.5 leading-none">
            <ClipboardCheck className="w-4 h-4 text-[#105D38]" />
            Layanan Pengendalian & Verifikasi Cuti Kemenag Gowa
          </h3>
          <p className="text-[11px] text-slate-500 mt-1">
            Gunakan portal ini untuk meregistrasi hak, menyalurkan verifikasi, mencetak draf, dan mengelola kalender dinas.
          </p>
        </div>
        <button
          onClick={handleExportData}
          className="flex items-center gap-1.5 px-3.5 py-2 bg-[#105D38] hover:bg-[#064E3B] text-white font-bold text-[11px] rounded transition-colors shrink-0 cursor-pointer"
        >
          <FileSpreadsheet className="w-3.5 h-3.5" />
          Ekspor Rekapitulasi (Excel / CSV)
        </button>
      </div>

      {/* NEW SECTION: VISUAL SUMMARY CARD (RECHARTS) */}
      <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm p-5 space-y-4" id="stats-summary-card">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-emerald-50 rounded text-[#105D38]">
              <TrendingUp className="w-4.5 h-4.5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-800 leading-tight">
                Ringkasan Visual Statistik Kepegawaian (Daftar Aktif)
              </h4>
              <p className="text-[10px] text-slate-500 mt-0.5">
                Pemantauan komposisi kualifikasi pegawai secara real-time berdasarkan data urut kepangkatan.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 font-mono text-[10px] text-slate-500 px-2.5 py-1 bg-slate-50 rounded border border-slate-150">
            <Users className="w-3.5 h-3.5 text-emerald-800" />
            <span>Total: <strong className="text-[#105D38] font-black">{totalPegawaiCount}</strong> Pegawai</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Chart 1: Status Kepegawaian (PNS vs PPPK) */}
          <div className="lg:col-span-5 border border-slate-100 p-4 rounded-lg bg-slate-50/20 text-center flex flex-col justify-between h-[280px]">
            <div>
              <h5 className="font-bold text-[11px] text-slate-700 uppercase tracking-wider text-left pl-1">
                Status Kepegawaian (PNS vs PPPK)
              </h5>
              <p className="text-[10px] text-slate-400 text-left pl-1 mt-0.5">
                Perbandingan porsi PNS reguler dengan PPPK.
              </p>
            </div>
            <div className="w-full h-[160px] flex items-center justify-center relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={65}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomStatusTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute flex flex-col items-center justify-center leading-tight">
                <span className="text-xl font-black text-slate-800">{totalPegawaiCount}</span>
                <span className="text-[8px] text-slate-400 uppercase font-extrabold tracking-wide">Pegawai</span>
              </div>
            </div>
            {/* Legend Indicators */}
            <div className="flex justify-center gap-4 text-[10px] font-bold">
              <span className="flex items-center gap-1.5 text-slate-700">
                <span className="w-2.5 h-2.5 rounded-full bg-[#105D38]"></span>
                PNS ({pnsCount})
              </span>
              <span className="flex items-center gap-1.5 text-slate-700">
                <span className="w-2.5 h-2.5 rounded-full bg-[#4F46E5]"></span>
                PPPK ({pppkCount})
              </span>
            </div>
          </div>

          {/* Chart 2: Distribusi Golongan (Bar Chart) */}
          <div className="lg:col-span-7 border border-slate-100 p-4 rounded-lg bg-slate-50/20 text-center flex flex-col justify-between h-[280px]">
            <div>
              <h5 className="font-bold text-[11px] text-slate-700 uppercase tracking-wider text-left pl-1">
                Distribusi Berdasarkan Golongan & Pangkat
              </h5>
              <p className="text-[10px] text-slate-400 text-left pl-1 mt-0.5">
                Jumlah ASN pada masing-masing tingkatan pangkat/golongan.
              </p>
            </div>
            <div className="w-full h-[180px] mt-1 pr-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={golonganData} layout="vertical" margin={{ left: -10, right: 15, top: 5, bottom: 5 }}>
                  <XAxis type="number" hide />
                  <YAxis 
                    type="category" 
                    dataKey="name" 
                    tick={{ fontSize: 9, fontWeight: 700, fill: '#475569' }} 
                    axisLine={false} 
                    tickLine={false} 
                    width={90} 
                  />
                  <Tooltip content={<CustomGolonganTooltip />} cursor={{ fill: 'rgba(241, 245, 249, 0.5)' }} />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={12}>
                    {golonganData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="text-[9px] text-left text-slate-400 pl-1">
              *) Menampilkan pembagian kelompok pangkat serta status pengangkatan pegawai aktif.
            </div>
          </div>
        </div>
      </div>

      {/* Main Queues Work Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Column A: Verifikasi Kuota Queue (SOP Step 2) */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
            <h4 className="font-bold text-xs text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
              1. Antrean Verifikasi Kuota ({verificationQueue.length})
            </h4>
            <span className="text-[10px] text-slate-500 font-semibold uppercase font-mono">Step 2 SOP</span>
          </div>

          {verificationQueue.length === 0 ? (
            <div className="p-6 text-center bg-slate-50/50 border border-dashed border-slate-200 rounded-lg text-slate-400">
              <CheckSquare className="w-8 h-8 mx-auto mb-2 text-slate-300" />
              <p className="text-xs font-semibold">Seluruh Kuota Telah Diverifikasi</p>
            </div>
          ) : (
            <div className="space-y-1.5">
              {verificationQueue.map((leave) => {
                const leaveUser = allPegawai.find(p => p.nip === leave.nip);
                
                return (
                  <div key={leave.id} className="p-3 border rounded border-[#E2E8F0] hover:border-slate-350 bg-slate-50/50 text-left">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="font-bold text-xs text-slate-800 block">{leave.nama}</span>
                        <span className="text-[9px] text-slate-500 font-mono">NIP: {leave.nip} ({leave.seksi})</span>
                      </div>
                      <span className="px-2 py-0.5 bg-emerald-50 text-[#105D38] border border-emerald-100 text-[9px] font-bold rounded uppercase">
                        {leave.jenisCuti.split(' ')[0]}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-600 italic mt-1 leading-tight truncate">
                      Alasan: "{leave.alasanCuti}"
                    </p>

                    <div className="mt-1.5 text-[10px] text-slate-600 bg-white p-2 border border-slate-100 rounded flex justify-between items-center">
                      <span>Rencana: <strong className="font-bold text-[#105D38]">{leave.totalHari} hari</strong> ({leave.tanggalMulai} s.d. {leave.tanggalSelesai})</span>
                      {leaveUser && (
                        <span className="font-semibold text-emerald-800 bg-[#F0FDF4] px-1 rounded-sm border border-emerald-50 text-[10px]">
                          Sisa: {leaveUser.kuota2026} hr
                        </span>
                      )}
                    </div>

                    {selectedVerifyId === leave.id ? (
                      <div className="mt-2 bg-white p-2.5 border border-emerald-100 rounded text-xs space-y-2">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-700 uppercase mb-0.5">Catatan Audit Kuota</label>
                          <input
                            type="text"
                            value={catatanVerif}
                            onChange={(e) => setCatatanVerif(e.target.value)}
                            placeholder="Contoh: Hak sisa cuti mencukupi. Berkas lengkap..."
                            className="w-full text-xs p-1.5 border border-[#E2E8F0] rounded focus:outline-none focus:ring-1 focus:ring-[#105D38]"
                          />
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => setSelectedVerifyId(null)}
                            className="flex-1 py-1 bg-slate-100 hover:bg-slate-200 text-xs font-bold rounded cursor-pointer"
                          >
                            Batal
                          </button>
                          <button
                            onClick={() => handleVerifySubmit(leave.id)}
                            className="flex-1 py-1 bg-[#105D38] hover:bg-[#064E3B] text-white text-xs font-bold rounded cursor-pointer"
                          >
                            Setujui Kuota
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => {
                          setSelectedVerifyId(leave.id);
                          setCatatanVerif('Hak sisa cuti mencukupi. Terverifikasi aman.');
                        }}
                        className="w-full mt-2 py-1 text-center bg-[#F0FDF4] hover:bg-emerald-100 text-[#105D38] font-bold text-[10px] rounded border border-emerald-100 cursor-pointer"
                      >
                        Mulai Audit Kecocokan Kuota
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Column B: Drafting Surat Izin Cuti (SOP Step 4) */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
            <h4 className="font-bold text-xs text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-700 animate-pulse"></span>
              2. Kertas Kerja Drafting Surat ({draftingQueue.length})
            </h4>
            <span className="text-[10px] text-emerald-650 font-semibold uppercase font-mono">Step 4 SOP</span>
          </div>

          {draftingQueue.length === 0 ? (
            <div className="p-6 text-center bg-slate-50/50 border border-dashed border-slate-200 rounded-lg text-slate-400">
              <ClipboardCheck className="w-8 h-8 mx-auto mb-2 text-slate-300" />
              <p className="text-xs font-semibold">Seluruh Draft Telah Diproses</p>
            </div>
          ) : (
            <div className="space-y-1.5">
              {draftingQueue.map((leave) => {
                const seq = Math.floor(Math.random() * 200) + 50;
                return (
                  <div key={leave.id} className="p-3 border rounded border-[#E2E8F0] hover:border-slate-350 bg-slate-50/50 text-left">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="font-bold text-xs text-slate-800 block text-left">{leave.nama}</span>
                        <span className="text-[9px] text-slate-500 font-mono">Telah Disetujui Atasan Langsung</span>
                      </div>
                      <span className="text-[9px] font-semibold text-emerald-800 bg-[#F0FDF4] px-1.5 py-0.5 rounded border border-emerald-100">
                        Ok Atasan
                      </span>
                    </div>

                    <div className="bg-white p-2 mt-1.5 leading-relaxed text-[11px] rounded border border-slate-100 text-slate-600 text-left">
                      <strong>Disposisi Atasan:</strong> "{leave.catatanAtasan || 'Diberikan izin.'}"
                    </div>

                    {selectedDraftId === leave.id ? (
                      <div className="mt-2 bg-white p-2.5 border border-emerald-100 rounded text-xs space-y-2">
                        <div>
                          <label className="block font-bold text-slate-750 uppercase mb-0.5 text-[9px]">Nomor Surat Kemenag Gowa (MORA)</label>
                          <input
                            type="text"
                            value={manualDocNum}
                            onChange={(e) => setManualDocNum(e.target.value)}
                            placeholder={`Contoh: B-${seq}/Kk.21.06/KP.01.1/05/2026`}
                            className="w-full text-xs p-1.5 border border-[#E2E8F0] rounded focus:outline-none focus:ring-1 focus:ring-[#105D38]"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-slate-750 uppercase mb-0.5 text-[9px]">Catatan Pengarsip</label>
                          <input
                            type="text"
                            value={catatanDraft}
                            onChange={(e) => setCatatanDraft(e.target.value)}
                            placeholder="Draft dicocokkan dengan Buku Register Cuti digital..."
                            className="w-full text-xs p-1.5 border border-[#E2E8F0] rounded focus:outline-none focus:ring-1 focus:ring-[#105D38]"
                          />
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => setSelectedDraftId(null)}
                            className="flex-1 py-1 bg-slate-100 hover:bg-slate-200 font-bold rounded text-xs cursor-pointer"
                          >
                            Batal
                          </button>
                          <button
                            onClick={() => handleDraftSubmit(leave.id, leave.nip)}
                            className="flex-1 py-1 bg-[#105D38] hover:bg-[#064E3B] text-white font-bold rounded text-xs cursor-pointer"
                          >
                            Kirim ke Kasubbag
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => {
                          setSelectedDraftId(leave.id);
                          setManualDocNum(`B-${seq}/Kk.21.06/KP.01.1/05/2026`);
                          setCatatanDraft('Draft lolos uji standar tata draf surat Kemenag Gowa.');
                        }}
                        className="w-full mt-2 py-1 text-center bg-[#F0FDF4] hover:bg-emerald-100 text-[#105D38] font-bold text-[10px] rounded border border-emerald-100 cursor-pointer"
                      >
                        Mulai Drafting Dokumen Resmi
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>

      {/* SECTION: AUTOMATED LEAVE DEDUCTOR & CUTI BERSAMA SETTINGS */}
      <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm p-4 space-y-3 pb-5">
        <h4 className="font-bold text-xs text-slate-800 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-100 pb-1.5">
          <Calendar className="w-4 h-4 text-[#105D38]" />
          Sinkronisasi Agenda Cuti Bersama Nasional
        </h4>
        <p className="text-[11px] text-[#105D38] bg-[#F0FDF4] border border-emerald-100 p-2.5 rounded leading-relaxed font-semibold">
          <strong>Aturan Regulasi Terbaru (Sesuai Perka BKN) :</strong> Setiap kali libur kolektif Cuti Bersama dirilis, sistem mencatatnya sebagai jadwal libur bersama nasional yang <strong>TIDAK mengurangi sisa kuota jatah cuti tahunan</strong> ASN Kementerian Agama Kabupaten Gowa.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Form to declare Cuti Bersama */}
          <div className="bg-slate-50/50 p-3.5 rounded border border-[#E2E8F0]">
            <h5 className="font-bold text-xs text-slate-800 uppercase mb-2 flex items-center gap-1">
              <Plus className="w-3.5 h-3.5 text-[#105D38]" /> Input Libur Kolektif
            </h5>
            <form onSubmit={handleAddCb} className="space-y-2.5 text-xs">
              <div>
                <label className="block text-[9px] font-bold text-slate-600 uppercase mb-0.5">
                  Deskripsi Kegiatan
                </label>
                <input
                  type="text"
                  value={cbDesc}
                  onChange={(e) => setCbDesc(e.target.value)}
                  placeholder="Contoh: Cuti Bersama Idul Fitri"
                  className="w-full text-xs p-1.5 rounded border border-[#E2E8F0] bg-white"
                />
              </div>

              <div>
                <label className="block text-[9px] font-bold text-slate-600 uppercase mb-0.5">
                  Tanggal Pelaksanaan
                </label>
                <input
                  type="date"
                  value={cbDate}
                  onChange={(e) => setCbDate(e.target.value)}
                  className="w-full text-xs p-1.5 rounded border border-[#E2E8F0] bg-white"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#105D38] hover:bg-[#064E3B] text-white font-bold text-xs py-1.5 rounded cursor-pointer transition-colors"
              >
                Simpan & Potong Kuota ASN
              </button>
            </form>
          </div>

          {/* List of current Cuti Bersama */}
          <div className="md:col-span-2 space-y-2.5">
            <h5 className="font-bold text-xs text-slate-800 uppercase flex items-center gap-1">
              <RefreshCw className="w-3 h-3 text-[#105D38]" /> Daftar Hari Libur Nasional Pemotong Hak Cuti (setahun berjalan):
            </h5>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[140px] overflow-y-auto pl-0.5 pr-0.5">
              {cutiBersamaList.map((cb) => (
                <div key={cb.id} className="p-2 rounded border border-[#E2E8F0] bg-white flex items-center justify-between shadow-xs">
                  <div>
                    <span className="font-bold text-[11px] text-slate-800 block truncate max-w-[150px]">
                      {cb.deskripsi}
                    </span>
                    <span className="text-[10px] text-emerald-800 font-semibold font-mono">
                      {formatIndoDate(cb.tanggal)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] font-bold px-1 py-0.5 rounded bg-rose-50 text-rose-800">
                      -1 Hari
                    </span>
                    <button
                      onClick={() => onDeleteCutiBersama(cb.id)}
                      className="p-1 rounded text-slate-405 hover:text-red-600 hover:bg-rose-50 transition-colors cursor-pointer"
                      title="Kembalikan kuota & Hapus"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
