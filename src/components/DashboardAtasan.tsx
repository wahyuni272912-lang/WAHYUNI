/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Pegawai, CutiForm, LeaveStatus } from '../types';
import { formatIndoDate, formatIndoTimestamp } from '../utils';
import { Clock, Check, X, ShieldCheck, AlertTriangle, Users, MessageSquare, Info, Award } from 'lucide-react';

interface DashboardAtasanProps {
  currentSupervisor: Pegawai;
  leaves: CutiForm[];
  onApproveByAtasan: (leaveId: string, comment: string) => void;
  onRejectByAtasan: (leaveId: string, comment: string) => void;
}

export default function DashboardAtasan({
  currentSupervisor,
  leaves,
  onApproveByAtasan,
  onRejectByAtasan,
}: DashboardAtasanProps) {
  const [selectedLeaveId, setSelectedLeaveId] = useState<string | null>(null);
  const [catatanAtasan, setCatatanAtasan] = useState('');
  const [digitalParaf, setDigitalParaf] = useState(false);

  // Filter leaves that are:
  // 1. Targetting this supervisor (atasanNip === currentSupervisor.nip)
  // 2. Currently waiting for supervisor's action (status === LeaveStatus.PENDING_ATASAN)
  const incomingLeaves = leaves.filter(
    (l) => l.atasanNip === currentSupervisor.nip && l.status === LeaveStatus.PENDING_ATASAN
  );

  // Calculate personnel on leave today in this supervisor's seksi
  const mySeksi = currentSupervisor.seksi;
  const staffOnLeaveToday = leaves.filter(
    (l) => l.seksi === mySeksi && l.status === LeaveStatus.DISETUJUI
  );

  const activeLeaveSelected = leaves.find((l) => l.id === selectedLeaveId);

  // Check if there is a conflict (other people on leaves within the same range)
  const getConflictWarning = (targetLeave: CutiForm) => {
    const overlapping = leaves.filter((l) => {
      if (l.id === targetLeave.id) return false; // skip self
      if (l.seksi !== targetLeave.seksi) return false; // skip other sections
      if (l.status !== LeaveStatus.DISETUJUI && l.status !== LeaveStatus.PENDING_ATASAN) return false;

      // Check simple date overlap
      const startA = new Date(targetLeave.tanggalMulai).getTime();
      const endA = new Date(targetLeave.tanggalSelesai).getTime();
      const startB = new Date(l.tanggalMulai).getTime();
      const endB = new Date(l.tanggalSelesai).getTime();

      return startA <= endB && startB <= endA;
    });

    return overlapping;
  };

  const handleApprove = (id: string) => {
    if (!digitalParaf) {
      alert('Anda wajib mencentang persetujuan paraf digital untuk melakukan pengesahan.');
      return;
    }
    onApproveByAtasan(id, catatanAtasan || 'Disetujui, koordinasi tugas seksi terjaga baik.');
    setSelectedLeaveId(null);
    setCatatanAtasan('');
    setDigitalParaf(false);
  };

  const handleReject = (id: string) => {
    if (!catatanAtasan.trim()) {
      alert('Mohon tuliskan alasan penolakan pada kolom catatan.');
      return;
    }
    onRejectByAtasan(id, catatanAtasan);
    setSelectedLeaveId(null);
    setCatatanAtasan('');
    setDigitalParaf(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left animate-fade-in" id="atasan-dashboard">
      
      {/* Left 2 Columns: Approval Queues */}
      <div className="lg:col-span-2 space-y-6">
        {/* Welcome Section */}
        <div className="bg-[#1E293B] text-white p-4 rounded-lg flex items-center justify-between shadow-sm">
          <div>
            <span className="px-2 py-0.5 bg-[#105D38] rounded text-[9px] font-bold uppercase tracking-wider text-white">
              Hak Akses: {currentSupervisor.roleDetail || 'Atasan'}
            </span>
            <h4 className="font-bold text-sm mt-1">{currentSupervisor.nama}</h4>
            <p className="text-[11px] text-slate-300">
              Unit: {currentSupervisor.seksi}
            </p>
          </div>
          <Award className="w-8 h-8 text-emerald-400 shrink-0 hidden sm:block" />
        </div>

        {/* Pending Leave Requests */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm p-4">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-tight mb-3 flex items-center gap-2">
            <Clock className="text-[#105D38] w-4 h-4" />
            Antrean Telaah Cuti Pegawai ({incomingLeaves.length})
          </h3>

          {incomingLeaves.length === 0 ? (
            <div className="p-6 text-center text-slate-500 bg-slate-50/50 rounded-lg border border-[#E2E8F0]">
              <ShieldCheck className="w-10 h-10 text-slate-300 mx-auto mb-2" />
              <p className="font-semibold text-xs text-slate-600">Seluruh Pengajuan Telah Ditelaah</p>
              <p className="text-[11px] text-slate-400 mt-1">Antrean kosong. Pegawai seksi Anda belum mengirimkan form baru.</p>
            </div>
          ) : (
            <div className="space-y-2">
              {incomingLeaves.map((leave) => {
                const isSelected = selectedLeaveId === leave.id;
                const conflicts = getConflictWarning(leave);

                return (
                  <div
                    key={leave.id}
                    onClick={() => {
                       setSelectedLeaveId(leave.id);
                       setCatatanAtasan('');
                    }}
                    className={`p-3 rounded-lg border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#105D38] bg-[#F0FDF4]/50'
                        : 'border-[#E2E8F0] hover:border-slate-300'
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <span className="font-bold text-slate-800 text-xs block">
                          {leave.nama}
                        </span>
                        <span className="text-[9px] text-slate-500 font-mono">
                          NIP: {leave.nip} | {leave.golongan}
                        </span>
                      </div>
                      <span className="px-2 py-0.5 bg-amber-50 rounded text-[9px] font-bold text-amber-800 border border-amber-200 uppercase">
                        {leave.jenisCuti.split(' ')[0]}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-600 mt-1 line-clamp-1 italic">
                      Alasan: "{leave.alasanCuti}"
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-1 mt-2 pt-2 border-t border-slate-100 text-[10px] text-slate-500">
                      <span>Rencana: <strong className="text-slate-700">{formatIndoDate(leave.tanggalMulai)}</strong> s.d. <strong className="text-slate-700">{formatIndoDate(leave.tanggalSelesai)}</strong></span>
                      <span className="font-bold text-[#105D38] bg-[#F0FDF4] px-1.5 py-0.5 rounded border border-emerald-100">
                        {leave.totalHari} Hari
                      </span>
                    </div>

                    {/* Conflicts Alerts overlay warning */}
                    {conflicts.length > 0 && (
                      <div className="mt-2 p-1.5 bg-amber-50 border border-amber-100 rounded text-[9px] text-amber-900 flex items-center gap-1 font-medium">
                        <AlertTriangle className="w-3 h-3 text-amber-700 shrink-0" />
                        <span>Bentrokan Jadwal: {conflicts.length} Pegawai seksi yang sama cuti bersamaan!</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Right Column: Detailed Review Box */}
      <div className="space-y-4">
        {activeLeaveSelected ? (
          <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm p-4 space-y-3">
            <h4 className="font-bold text-xs text-slate-800 border-b border-slate-100 pb-1.5 uppercase tracking-wider">
              Formulir Telaah Jabatan
            </h4>

            {/* Demographics */}
            <div className="space-y-2 text-xs">
              <div>
                <span className="text-slate-500 block text-[10px]">Nama Pemohon:</span>
                <span className="font-bold text-slate-800">{activeLeaveSelected.nama}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Jenis Cuti BKN:</span>
                <span className="type-tag-density">{activeLeaveSelected.jenisCuti}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Waktu Pengajuan:</span>
                <p className="font-semibold text-slate-800">
                  {formatIndoDate(activeLeaveSelected.tanggalMulai)} s.d. {formatIndoDate(activeLeaveSelected.tanggalSelesai)} ({activeLeaveSelected.totalHari} Hari Kerja)
                </p>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Alamat Selama Cuti:</span>
                <p className="text-slate-800 bg-slate-50 p-2 rounded border border-[#E2E8F0] leading-normal italic text-[11px]">
                  "{activeLeaveSelected.alamatCuti}"
                </p>
              </div>
            </div>

            {/* Verification criteria check by kepegawaian read only */}
            {activeLeaveSelected.catatanKepegawaian && (
              <div className="p-2.5 bg-[#F0FDF4] border border-emerald-100 rounded text-[11px] text-[#105D38]">
                <span className="font-bold block text-[10px] text-[#105D38] uppercase">Catatan Verifikasi Kepegawaian:</span>
                <p className="mt-0.5 leading-normal italic font-medium">"{activeLeaveSelected.catatanKepegawaian}"</p>
              </div>
            )}

            {/* Warning if overload */}
            {getConflictWarning(activeLeaveSelected).length > 0 && (
              <div className="p-2.5 bg-amber-50 border border-amber-200 rounded text-[11px] text-amber-900">
                <strong className="font-bold block mb-1">Peringatan Bentrokan Seksi!</strong>
                <p className="leading-normal">
                  Pegawai berikut mengajukan cuti tumpang tindih:
                </p>
                <ul className="list-disc list-inside mt-0.5 font-semibold">
                  {getConflictWarning(activeLeaveSelected).map(c => (
                    <li key={c.id}>{c.nama} ({c.totalHari} hari)</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Approve / Reject Controls */}
            <div className="pt-2 border-t border-slate-100 space-y-2 text-xs">
              <div>
                <label className="block text-[10px] font-bold text-slate-700 uppercase mb-1">
                  Catatan Atasan / Lembar Disposisi
                </label>
                <textarea
                  value={catatanAtasan}
                  onChange={(e) => setCatatanAtasan(e.target.value)}
                  placeholder="Contoh: Disetujui, koordinasi tugas seksi didelegasikan ke Sdr. Budi..."
                  rows={2}
                  className="w-full text-xs p-2 rounded border border-[#E2E8F0] focus:outline-none focus:ring-1 focus:ring-[#105D38]"
                />
              </div>

              {/* Digital signature check */}
              <label className="flex items-start gap-2 p-1.5 bg-slate-50 rounded border border-slate-200 cursor-pointer hover:bg-slate-100/50">
                <input
                  type="checkbox"
                  checked={digitalParaf}
                  onChange={(e) => setDigitalParaf(e.target.checked)}
                  className="mt-0.5 accent-[#105D38]"
                />
                <span className="leading-tight text-[10px] text-slate-600">
                  Saya memberikan <strong>Paraf Koordinasi Digital</strong> selaku Atasan Langsung dan memvalidasi kecocokan kedinasan.
                </span>
              </label>

              {/* Action buttons */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => handleReject(activeLeaveSelected.id)}
                  className="bg-red-50 text-[#991B1B] border border-red-200 hover:bg-red-100 font-bold py-2 rounded text-xs cursor-pointer text-center"
                >
                  Tolak Pengajuan
                </button>
                <button
                  onClick={() => handleApprove(activeLeaveSelected.id)}
                  className="bg-[#105D38] hover:bg-[#064E3B] text-white font-bold py-2 rounded text-xs cursor-pointer text-center"
                >
                  Paraf & Teruskan
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm p-4 text-center text-slate-400">
            <MessageSquare className="w-8 h-8 mx-auto text-slate-300 mb-2" />
            <p className="text-xs font-semibold text-slate-600">Detail Telaah Cuti</p>
            <p className="text-[11px] mt-1 text-slate-400">
              Silakan klik salah satu berkas di antrean sebelah kiri untuk melakukan pemeriksaan BKN & penandatanganan paraf.
            </p>
          </div>
        )}

        {/* Staff Availability Tracker */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm p-3.5 text-left">
          <h4 className="font-bold text-slate-800 text-[11px] mb-2 flex items-center gap-1.5 uppercase tracking-wider">
            <Users className="w-3.5 h-3.5 text-[#105D38]" /> Kehadiran Seksi Hari Ini
          </h4>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-650 font-semibold">{currentSupervisor.seksi}:</span>
              <span className="font-bold text-slate-800 text-[11px]">
                {staffOnLeaveToday.length} Pegawai Cuti
              </span>
            </div>
            
            {staffOnLeaveToday.length > 0 ? (
              <div className="bg-rose-50 border border-rose-100 rounded text-[10px] p-2 text-rose-900 space-y-1">
                {staffOnLeaveToday.map(s => (
                  <div key={s.id} className="flex justify-between font-semibold">
                    <span>{s.nama}</span>
                    <span>s.d. {formatIndoDate(s.tanggalSelesai)}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[10px] text-emerald-800 bg-[#F0FDF4] p-2 rounded border border-emerald-100 leading-normal">
                ● Seluruh personel seksi dilaporkan hadir dinas hari ini. Layanan operasional berjalan lancar.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
