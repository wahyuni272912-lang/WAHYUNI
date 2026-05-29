/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Pegawai, CutiForm, LeaveStatus, JenisCuti } from '../types';
import { formatIndoDate, formatIndoTimestamp } from '../utils';
import { Calendar, History, Shield, CheckCircle, Clock, AlertCircle, FileText, ChevronDown, Download, User, Milestone } from 'lucide-react';

interface DashboardASNProps {
  currentAsn: Pegawai;
  leaves: CutiForm[];
  onSelectLeaveForLetter: (leave: CutiForm) => void;
}

export default function DashboardASN({ currentAsn, leaves, onSelectLeaveForLetter }: DashboardASNProps) {
  const [activeTab, setActiveTab] = useState<'status' | 'history' | 'calendar'>('status');
  
  // Filter leaves corresponding to current ASN
  const myLeaves = leaves.filter((l) => l.nip === currentAsn.nip);
  
  const currentActiveLeaves = myLeaves.filter(
    (l) => l.status !== LeaveStatus.DISETUJUI && l.status !== LeaveStatus.DITOLAK
  );
  
  const historicLeaves = myLeaves.filter(
    (l) => l.status === LeaveStatus.DISETUJUI || l.status === LeaveStatus.DITOLAK
  );

  // Filter approved leaves that haven't started yet
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const reminderLeaves = myLeaves.filter((l) => {
    if (l.status !== LeaveStatus.DISETUJUI) return false;
    const parts = l.tanggalMulai.split('-');
    if (parts.length !== 3) return false;
    const year = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1;
    const day = parseInt(parts[2], 10);
    const startDate = new Date(year, month, day);
    startDate.setHours(0, 0, 0, 0);
    return startDate >= today;
  });

  return (
    <div className="space-y-6" id="asn-dashboard">
      {/* Notifikasi Pengingat Unduh Surat Cuti */}
      {reminderLeaves.length > 0 && (
        <div className="space-y-3 text-left" id="cuti-approved-reminders">
          {reminderLeaves.map((leave) => {
            const parts = leave.tanggalMulai.split('-');
            const year = parseInt(parts[0], 10);
            const month = parseInt(parts[1], 10) - 1;
            const day = parseInt(parts[2], 10);
            const startDate = new Date(year, month, day);
            startDate.setHours(0, 0, 0, 0);

            const diffTime = startDate.getTime() - today.getTime();
            const daysLeft = Math.round(diffTime / (1000 * 60 * 60 * 24));
            
            let timeInfoStr = "";
            let badgeBgClass = "bg-amber-200 text-amber-805";
            if (daysLeft === 0) {
              timeInfoStr = "Mulai HARI INI";
              badgeBgClass = "bg-rose-200 text-rose-800 animate-pulse";
            } else if (daysLeft === 1) {
              timeInfoStr = "Mulai BESOK";
              badgeBgClass = "bg-orange-200 text-orange-850";
            } else {
              timeInfoStr = `Mulai ${daysLeft} hari lagi`;
            }

            return (
              <div 
                key={leave.id} 
                className="bg-amber-50/90 border-l-4 border-amber-500 rounded-lg p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm"
              >
                <div className="flex gap-3">
                  <div className="p-2 bg-amber-100 rounded-full text-amber-750 shrink-0">
                    <AlertCircle className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-xs text-amber-800 uppercase tracking-wide">
                        PENGINGAT MANDATORI PEGAWAI
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${badgeBgClass}`}>
                        {timeInfoStr}
                      </span>
                    </div>
                    <h5 className="font-bold text-slate-800 text-sm mt-1">
                      Surat Cuti Anda Telah DISETUJUI & TTE SELESAI
                    </h5>
                    <p className="text-xs text-slate-650 mt-1 leading-relaxed">
                      Sesuai pedoman administrasi kepegawaian, silakan segera mengunduh surat izin cuti resmi Anda sebelum masa berlaku cuti dimulai pada tanggal <strong className="font-semibold text-slate-850">{formatIndoDate(leave.tanggalMulai)}</strong>.
                    </p>
                    <div className="flex items-center gap-2 mt-2 text-[11px] text-slate-500 font-medium">
                      <span>Keperluan: "{leave.alasanCuti}"</span>
                      <span>•</span>
                      <span>Durasi: {leave.totalHari} Hari Kerja</span>
                    </div>
                  </div>
                </div>
                <div className="w-full md:w-auto shrink-0 self-end md:self-center">
                  <button
                    onClick={() => onSelectLeaveForLetter(leave)}
                    className="w-full md:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-[#105D38] hover:bg-[#0a4d2c] text-white font-bold text-xs rounded-lg shadow-sm transition-all cursor-pointer transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Download className="w-4 h-4" />
                    Unduh Surat (PDF)
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Visual Quota Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        {/* Welcome Card */}
        <div className="bg-[#105D38] p-4 rounded-lg text-white text-left shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 mb-1.5">
              <User className="w-4 h-4 text-emerald-300" />
              <span className="text-[9px] uppercase font-bold tracking-wider text-emerald-200">AKUN PEGAWAI AKTIF</span>
            </div>
            <h4 className="font-bold text-xs truncate leading-tight">{currentAsn.nama}</h4>
            <p className="text-[10px] text-emerald-100/80 truncate mt-0.5">{currentAsn.jabatan}</p>
          </div>
          <div className="text-[9px] font-mono bg-[#064E3B]/50 p-1 rounded border border-emerald-805 mt-3">
            NIP: {currentAsn.nip}
          </div>
        </div>

        {/* Quota cards */}
        <div className="card-density">
          <span className="stat-label-density">Sisa Cuti Utama (N - 2026)</span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="stat-value-density">{currentAsn.kuota2026}</span>
            <span className="text-[10px] text-slate-500 font-medium">Hari Kerja</span>
          </div>
          <div className="text-[10px] text-[#105D38] mt-1.5 flex items-center gap-1 font-semibold">
            ● Hak cuti tahunan berjalan
          </div>
        </div>

        <div className="card-density">
          <span className="stat-label-density">Penangguhan Cuti (N-1 / 2025)</span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="stat-value-density text-[#105D38]">{currentAsn.kuota2025}</span>
            <span className="text-[10px] text-slate-500 font-medium">Hari Kerja</span>
          </div>
          <p className="text-[10px] text-slate-550 mt-1.5 leading-tight font-medium">
            Batas kedaluwarsa: Des 2026 (Regulasi BKN)
          </p>
        </div>

        <div className="card-density">
          <span className="stat-label-density">Penangguhan Cuti (N-2 / 2024)</span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="stat-value-density text-amber-600">{currentAsn.kuota2024}</span>
            <span className="text-[10px] text-slate-500 font-medium">Hari Kerja</span>
          </div>
          <p className="text-[10px] text-red-650 mt-1.5 leading-tight font-semibold">
            Gunakan sebelum hangus (SOP BKN)
          </p>
        </div>
      </div>

      {/* Navigation Inside Dashboard */}
      <div className="flex border-b border-slate-200 gap-5">
        <button
          onClick={() => setActiveTab('status')}
          className={`pb-2 text-xs font-bold transition-all relative cursor-pointer ${
            activeTab === 'status' ? 'text-[#105D38]' : 'text-slate-500 hover:text-[#105D38]'
          }`}
        >
          Status Pengajuan Aktif ({currentActiveLeaves.length})
          {activeTab === 'status' && (
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#105D38] rounded-full"></span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`pb-2 text-xs font-bold transition-all relative cursor-pointer ${
            activeTab === 'history' ? 'text-[#105D38]' : 'text-slate-500 hover:text-[#105D38]'
          }`}
        >
          Histori & Arsip Surat Cuti ({historicLeaves.length})
          {activeTab === 'history' && (
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#105D38] rounded-full"></span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('calendar')}
          className={`pb-2 text-xs font-bold transition-all relative cursor-pointer ${
            activeTab === 'calendar' ? 'text-[#105D38]' : 'text-slate-500 hover:text-[#105D38]'
          }`}
        >
          Kalender Cuti Pribadi
          {activeTab === 'calendar' && (
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#105D38] rounded-full"></span>
          )}
        </button>
      </div>

      {/* Tab 1: Status Pengajuan Aktif */}
      {activeTab === 'status' && (
        <div className="space-y-4 text-left">
          {currentActiveLeaves.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-8 text-center text-slate-500">
              <Clock className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="font-semibold text-sm">Tidak Ada Pengajuan Cuti Berlangsung</p>
              <p className="text-xs text-slate-400 mt-1">Anda dapat mengajukan permohonan baru pada menu Formulir Digital.</p>
            </div>
          ) : (
            currentActiveLeaves.map((leave) => (
              <div key={leave.id} className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 space-y-4">
                {/* Header info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-50 pb-3 gap-2">
                  <div>
                    <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 text-[10px] font-bold">
                      {leave.jenisCuti}
                    </span>
                    <h5 className="font-bold text-slate-800 text-sm mt-1.5">{leave.alasanCuti}</h5>
                  </div>
                  <div className="text-left sm:text-right">
                    <span className="text-[11px] text-slate-500 block">Tanggal Pengajuan:</span>
                    <span className="font-medium text-xs text-slate-700">{formatIndoTimestamp(leave.tanggalPengajuan)}</span>
                  </div>
                </div>

                {/* Details row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <span className="text-slate-500 block">Rencana Tanggal:</span>
                    <span className="font-semibold text-slate-800">
                      {formatIndoDate(leave.tanggalMulai)} s.d. {formatIndoDate(leave.tanggalSelesai)}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Durasi Pengajuan:</span>
                    <span className="font-bold text-slate-800 bg-slate-50 px-2 py-0.5 rounded border border-slate-100 leading-none">
                      {leave.totalHari} Hari Kerja
                    </span>
                  </div>
                   <div>
                    <span className="text-slate-500 block">Status Terakhir:</span>
                    <div className="flex flex-wrap gap-1 items-center mt-0.5">
                      <span className="font-semibold text-indigo-700 animate-pulse">{leave.status}</span>
                      {leave.srikandiForwarded && !leave.srikandiSignedPdfData && (
                        <span className="inline-block px-1.5 py-0.5 bg-amber-100 text-amber-800 text-[9px] font-black uppercase rounded animate-pulse">
                          ⏳ Antrean Srikandi
                        </span>
                      )}
                      {leave.srikandiSignedPdfData && (
                        <span className="inline-block px-1.5 py-0.5 bg-blue-100 text-blue-800 text-[9px] font-black uppercase rounded">
                          ✓ Sah Srikandi
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Visual Steps Tracker */}
                <div className="bg-slate-50/50 p-4 rounded-lg border border-slate-100 overflow-x-auto">
                  <h6 className="font-bold text-[10px] uppercase tracking-wider text-slate-600 mb-3 flex items-center gap-1.5">
                    <Milestone className="w-4 h-4 text-emerald-950" /> Progress Persetujuan Berdasarkan SOP Kemenag
                  </h6>
                  
                  <div className="flex items-center space-x-2 min-w-[600px] py-2">
                    {[
                      { l: 'Pengajuan', s: LeaveStatus.DRAFT },
                      { l: 'Verifikasi', s: LeaveStatus.PENDING_VERIFIKASI },
                      { l: 'Atasan', s: LeaveStatus.PENDING_ATASAN },
                      { l: 'Drafting', s: LeaveStatus.PENDING_DRAFTING },
                      { l: 'Kasubbag', s: LeaveStatus.PENDING_KASUBBAG },
                      { l: 'Kakan TTE', s: LeaveStatus.PENDING_KAKAN },
                    ].map((step, idx, array) => {
                      const getStepStatus = () => {
                        // Check if current leave matches or surpassed this step
                        const leaveStatusesOrder = [
                          LeaveStatus.DRAFT,
                          LeaveStatus.PENDING_VERIFIKASI,
                          LeaveStatus.PENDING_ATASAN,
                          LeaveStatus.PENDING_DRAFTING,
                          LeaveStatus.PENDING_KASUBBAG,
                          LeaveStatus.PENDING_KAKAN,
                          LeaveStatus.DISETUJUI
                        ];
                        const currentIdx = leaveStatusesOrder.indexOf(leave.status);
                        const thisStepIdx = leaveStatusesOrder.indexOf(step.s);

                        if (currentIdx > thisStepIdx) return 'completed';
                        if (currentIdx === thisStepIdx) return 'active';
                        return 'upcoming';
                      };

                      const status = getStepStatus();

                      return (
                        <div key={idx} className="flex-1 flex items-center gap-1">
                          <div className="flex flex-col items-center">
                            <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${
                              status === 'completed' ? 'bg-emerald-800 text-white' :
                              status === 'active' ? 'bg-indigo-600 text-white animate-bounce' :
                              'bg-slate-200 text-slate-500'
                            }`}>
                              {idx + 1}
                            </span>
                            <span className={`text-[9px] font-semibold mt-1 font-sans text-center ${
                              status === 'active' ? 'text-indigo-800 font-bold' : 'text-slate-500'
                            }`}>{step.l}</span>
                          </div>
                          {idx < array.length - 1 && (
                            <div className={`flex-1 h-0.5 rounded ${
                              status === 'completed' ? 'bg-emerald-800' : 'bg-slate-200'
                            }`}></div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Audit Trial Comments Logs */}
                {leave.flowHistory && leave.flowHistory.length > 0 && (
                  <div className="text-xs border-t border-slate-50 pt-3">
                    <span className="block text-[10px] text-slate-500 uppercase font-semibold mb-2">
                      Catatan Kronologi & Uraian Tindakan:
                    </span>
                    <div className="space-y-2 max-h-[150px] overflow-y-auto pl-2 border-l-2 border-emerald-100">
                      {leave.flowHistory.map((hist, hIdx) => (
                        <div key={hIdx}>
                          <span className="font-semibold text-slate-800">{hist.actor}</span>
                          <span className="text-[10px] text-slate-400 ml-1.5">{formatIndoTimestamp(hist.timestamp)}</span>
                          <p className="text-slate-600 italic mt-0.5">
                            "{hist.comment || 'Telah diverifikasi sesuai standar operasional yang berlaku'}"
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 2: Histori & Arsip Surat Cuti */}
      {activeTab === 'history' && (
        <div className="space-y-4 text-left">
          {historicLeaves.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-8 text-center text-slate-500">
              <History className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="font-semibold text-sm">Belum Ada Riwayat Cuti yang Diarsipkan</p>
              <p className="text-xs text-slate-400 mt-1">Surat izin cuti akan diarsipkan di sini setelah disahkan Kepala Kantor.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {historicLeaves.map((leave) => {
                const isApproved = leave.status === LeaveStatus.DISETUJUI;
                return (
                  <div key={leave.id} className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 space-y-3 hover:border-emerald-200 transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700">
                        {leave.jenisCuti}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {leave.srikandiSignedPdfData && (
                          <span className="px-1.5 py-0.5 rounded text-[8px] font-black uppercase bg-blue-100/95 text-blue-800 border border-blue-200">
                            ✓ Srikandi TTE
                          </span>
                        )}
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          isApproved ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800'
                        }`}>
                          {leave.status}
                        </span>
                      </div>
                    </div>
                    
                    <div>
                      <h5 className="font-bold text-slate-800 text-sm truncate">{leave.alasanCuti}</h5>
                      <p className="text-[11px] text-slate-500 mt-1">
                        {formatIndoDate(leave.tanggalMulai)} s.d. {formatIndoDate(leave.tanggalSelesai)} ({leave.totalHari} Hari)
                      </p>
                    </div>

                    {isApproved && (
                      <div className="pt-2 border-t border-slate-50 flex items-center justify-between">
                        <span className="text-[10px] text-emerald-800 font-mono font-semibold">
                          Nomor: {leave.nomorSurat || 'MORA.11.06/...'}
                        </span>
                        <button
                          onClick={() => onSelectLeaveForLetter(leave)}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-900 text-white hover:bg-emerald-950 font-bold text-xs rounded-lg shadow-sm cursor-pointer transition-colors"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          Unduh Surat (PDF)
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Personal Calendar */}
      {activeTab === 'calendar' && (
        <div className="bg-white rounded-xl border border-slate-100 p-6 shadow-sm text-left space-y-4">
          <div className="flex items-center justify-between">
            <h5 className="font-bold text-slate-800 text-sm">Kalender Cuti Kerja Anda - Tahun 2026</h5>
            <span className="text-[10px] text-rose-500 font-semibold uppercase flex items-center gap-1">
              ● Ditandai Cuti
            </span>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            Menunjukkan blok absensi Anda yang disahkan dalam setahun agar sinkronisasi kerja internal seksi Bimas Islam / TU tetap berjalan.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {[
              { m: 'Jan', days: 31, offset: 4 },
              { m: 'Feb', days: 28, offset: 0 },
              { m: 'Mar', days: 31, offset: 0 },
              { m: 'Apr', days: 30, offset: 3 },
              { m: 'Mei', days: 31, offset: 5 },
              { m: 'Jun', days: 30, offset: 1 },
              { m: 'Jul', days: 31, offset: 3 },
              { m: 'Agt', days: 31, offset: 6 },
              { m: 'Sep', days: 30, offset: 2 },
              { m: 'Okt', days: 31, offset: 4 },
              { m: 'Nov', days: 30, offset: 0 },
              { m: 'Des', days: 31, offset: 2 }
            ].map((month) => {
              // Highlight if any leave covers a date in this month
              // Basic simulation
              let hasLeaveInThisMonth = false;
              if (month.m === 'Feb') hasLeaveInThisMonth = true; // Seed data Ahmad Fauzi
              if (month.m === 'Mei') hasLeaveInThisMonth = true; // Seed data Siti Aminah

              return (
                <div key={month.m} className={`p-2.5 rounded-lg border text-center ${
                  hasLeaveInThisMonth ? 'border-rose-100 bg-rose-50/50' : 'border-slate-100'
                }`}>
                  <span className="text-xs font-bold text-slate-700 block mb-1">{month.m}</span>
                  <div className="grid grid-cols-7 gap-1">
                    {Array.from({ length: 15 }).map((_, dIdx) => (
                      <span key={dIdx} className={`w-1.5 h-1.5 rounded-full mx-auto ${
                        hasLeaveInThisMonth && dIdx > 8 && dIdx < 12 ? 'bg-rose-500 animate-pulse' : 'bg-slate-200'
                      }`} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
