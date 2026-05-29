/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Pegawai, CutiForm, LeaveStatus } from '../types';
import { formatIndoDate, formatIndoTimestamp } from '../utils';
import { ShieldCheck, Calendar, Sparkles, Check, CheckCircle, FileText, Award, Layers, Users, TrendingUp } from 'lucide-react';

interface DashboardKepalaKantorProps {
  currentKakan: Pegawai;
  leaves: CutiForm[];
  allPegawai: Pegawai[];
  onSignByKakan: (leaveId: string, comment: string) => void;
  onRejectByKakan: (leaveId: string, comment: string) => void;
}

export default function DashboardKepalaKantor({
  currentKakan,
  leaves,
  allPegawai,
  onSignByKakan,
  onRejectByKakan,
}: DashboardKepalaKantorProps) {
  const [selectedLeaveId, setSelectedLeaveId] = useState<string | null>(null);
  const [comment, setComment] = useState('');
  const [isSealed, setIsSealed] = useState(false);

  // Filter leaves that are:
  // 1. Pending sign from Kepala Kantor (status === LeaveStatus.PENDING_KAKAN)
  const incomingLeaves = leaves.filter((l) => l.status === LeaveStatus.PENDING_KAKAN);

  const activeLeaveSelected = leaves.find((l) => l.id === selectedLeaveId);

  // Overall Statistics for executive digest
  const activeLeavesCount = leaves.filter(l => l.status === LeaveStatus.DISETUJUI).length;
  const pendingOveralls = leaves.filter(l => l.status !== LeaveStatus.DISETUJUI && l.status !== LeaveStatus.DITOLAK).length;

  const handleSign = (id: string) => {
    if (!isSealed) {
      alert('Mohon nyalakan persetujuan segel sertifikat TTE pimpinan.');
      return;
    }
    onSignByKakan(id, comment || 'Telah ditandatangani secara elektronik (TTE) demi kelancaran pengabdian.');
    setSelectedLeaveId(null);
    setComment('');
    setIsSealed(false);
  };

  const handleReject = (id: string) => {
    if (!comment.trim()) {
      alert('Wajib menuliskan ulasan jika mengambil keputusan menolak.');
      return;
    }
    onRejectByKakan(id, comment);
    setSelectedLeaveId(null);
    setComment('');
    setIsSealed(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-left animate-fade-in" id="kepala-kantor-dashboard">
      
      {/* Left 2 Columns: Executive signing tray */}
      <div className="lg:col-span-2 space-y-4">
        
        {/* Profile Card */}
        <div className="bg-[#105D38] p-4 rounded-lg text-white flex justify-between items-center shadow-xs">
          <div className="space-y-1">
            <span className="px-2 py-0.5 bg-emerald-900 border border-emerald-800 text-white rounded text-[8px] font-bold uppercase tracking-wider">
              Approver Utama (Kepala Kantor)
            </span>
            <h3 className="font-extrabold text-sm mt-1">{currentKakan.nama}</h3>
            <p className="text-[11px] text-emerald-100/90 font-medium font-mono">
              Pembina Tingkat I (IV/b) | NIP: 197310112002121002
            </p>
          </div>
          <Award className="w-8 h-8 text-emerald-300 shrink-0 hidden sm:block animate-pulse" />
        </div>

        {/* Executive Tray queue */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm p-4 space-y-3">
          <h4 className="font-bold text-xs text-slate-800 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-105 pb-1.5">
            <ShieldCheck className="w-4 h-4 text-[#105D38]" />
            Antrean Penandatanganan TTE Kemenag Gowa ({incomingLeaves.length})
          </h4>

          {incomingLeaves.length === 0 ? (
            <div className="p-6 text-center bg-slate-50/50 rounded-lg text-slate-400 border border-dashed border-slate-200">
              <CheckCircle className="w-10 h-10 text-slate-300 mx-auto mb-2" />
              <p className="text-xs font-semibold">Tugas Selesai! Antrean Penandatanganan Masih Kosong</p>
              <p className="text-[10px] text-slate-500 mt-1">
                Semua draf surat cuti pegawai yang disalurkan Kasubbag TU telah disahkan TTE.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {incomingLeaves.map((leave) => {
                const isSelected = selectedLeaveId === leave.id;

                return (
                  <div
                    key={leave.id}
                    onClick={() => {
                        setSelectedLeaveId(leave.id);
                        setComment('');
                    }}
                    className={`p-3 rounded border transition-all cursor-pointer text-left ${
                      isSelected
                        ? 'border-[#105D38] bg-[#F0FDF4]'
                        : 'border-[#E2E8F0] hover:border-[#CBD5E1] hover:bg-slate-50/50'
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <span className="font-bold text-slate-800 text-xs block truncate max-w-[280px]">
                          {leave.nama}
                        </span>
                        <span className="text-[10px] text-slate-600 font-mono block mt-0.5">
                          Jabatan: {leave.jabatan} ({leave.seksi})
                        </span>
                      </div>
                      <span className="px-1.5 py-0.5 bg-[#F0FDF4] text-[#105D38] rounded border border-emerald-100 text-[9px] font-bold uppercase font-mono">
                        {leave.jenisCuti.split(' ')[0]}
                      </span>
                    </div>

                    <div className="mt-2 grid grid-cols-2 text-[10px] text-slate-500 border-t border-slate-100 pt-1.5">
                      <span>Rencana: <strong className="font-semibold text-slate-705">{formatIndoDate(leave.tanggalMulai)}</strong></span>
                      <span className="text-right">Durasi Bersih: <strong className="font-bold text-[#105D38]">{leave.totalHari} Hari Kerja</strong></span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>

      {/* Right Column: Sign Box controls */}
      <div className="space-y-4">
        {activeLeaveSelected ? (
          <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm p-4 space-y-3.5 text-left">
            <h4 className="font-bold text-xs text-slate-800 border-b border-slate-100 pb-1.5 flex items-center gap-1.5 uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#105D38]" />
              Dokumen Siap Sah (TTE)
            </h4>

            {/* Quick Summary list */}
            <div className="space-y-2 text-xs">
              <div>
                <span className="text-slate-500 block text-[10px] font-semibold uppercase">Unit Seksi Asal:</span>
                <span className="font-bold text-slate-800">{activeLeaveSelected.seksi}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 bg-slate-50 p-2 rounded border border-[#E2E8F0] text-[11px]">
                <div>
                  <span className="text-[9px] text-slate-500 block font-semibold">TGL MULAI</span>
                  <span className="font-bold text-slate-800">{activeLeaveSelected.tanggalMulai}</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-500 block font-semibold">TGL SELESAI</span>
                  <span className="font-bold text-slate-800">{activeLeaveSelected.tanggalSelesai}</span>
                </div>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px] font-semibold uppercase">Alasan yang Diajukan:</span>
                <p className="text-slate-700 italic font-medium leading-normal bg-slate-50/50 p-2 rounded border border-[#E2E8F0]/40">
                  "{activeLeaveSelected.alasanCuti}"
                </p>
              </div>
            </div>

            {/* Display Coordinate Checkmarks */}
            <div className="p-2.5 bg-[#F0FDF4] rounded text-[10px] border border-emerald-100 space-y-1 font-medium">
              <span className="font-bold text-[#105D38] block uppercase tracking-wide">Paraf Koordinasi Valid:</span>
              <div className="flex items-center gap-1 text-emerald-800">
                <Check className="w-3 h-3 text-[#105D38]" />
                <span>Atasan Langsung ({activeLeaveSelected.seksi})</span>
              </div>
              <div className="flex items-center gap-1 text-emerald-800">
                <Check className="w-3 h-3 text-[#105D38]" />
                <span>Kepala Subbagian TU (Paraf Koordinasi)</span>
              </div>
              <div className="flex items-center gap-1 text-emerald-800">
                <Check className="w-3 h-3 text-[#105D38]" />
                <span>Analis Kepegawaian (Terkunci Registrasi)</span>
              </div>
            </div>

            {/* Verification text */}
            <div className="space-y-2.5 pt-2 border-t border-slate-100">
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-0.5 text-[9px]">
                  Catatan pimpinan (opsional)
                </label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Gunakan kolom ini untuk pesan kepemimpinan khusus..."
                  rows={2}
                  className="w-full text-xs p-1.5 rounded border border-[#E2E8F0] focus:outline-none focus:ring-1 focus:ring-[#105D38]"
                />
              </div>

              {/* Legal confirmation */}
              <label className="flex items-start gap-1.5 p-2 bg-[#F0FDF4]/50 rounded border border-emerald-100 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isSealed}
                  onChange={(e) => setIsSealed(e.target.checked)}
                  className="mt-0.5 accent-[#105D38] cursor-pointer"
                />
                <span className="text-[10px] text-[#105D38] leading-tight font-medium">
                  Saya setuju menyematkan <strong>Sertifikat Digital (TTE) BSrE Kepala Kantor</strong> pada Surat Izin Cuti ASN ini.
                </span>
              </label>

              {/* Actions submit */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => handleReject(activeLeaveSelected.id)}
                  className="bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-150 font-bold py-1.5 rounded text-xs text-center cursor-pointer transition-colors"
                >
                  Tolak Berkas
                </button>
                <button
                  onClick={() => handleSign(activeLeaveSelected.id)}
                  className="bg-[#105D38] hover:bg-[#064E3B] text-white font-bold py-1.5 rounded text-xs text-center cursor-pointer transition-colors"
                >
                  Sahkan & TTE
                </button>
              </div>
            </div>

          </div>
        ) : (
          <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm p-4 text-center text-slate-400">
            <FileText className="w-8 h-8 mx-auto text-slate-300 mb-1.5" />
            <p className="text-xs font-semibold">Tanda Tangan Elektronik</p>
            <p className="text-[10px] mt-1 text-slate-500 leading-normal">
              Pilih pendaftar cuti di sebelah kiri untuk me-review draft fisik berformat MORA.11.06 dan mem-paraf secara langsung.
            </p>
          </div>
        )}

        {/* Executive Digest Widgets */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm p-3.5 text-left">
          <h4 className="font-bold text-slate-800 text-[10px] mb-2 flex items-center gap-1 uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5 text-[#105D38]" /> Ringkasan Instansi Hari ini
          </h4>
          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="bg-slate-50 p-2 rounded border border-[#E2E8F0]">
              <span className="block text-lg font-black text-slate-800 font-mono leading-none">{activeLeavesCount}</span>
              <span className="text-[9px] text-[#105D38] font-bold uppercase block mt-1">Cuti Disetujui</span>
            </div>
            <div className="bg-slate-50 p-2 rounded border border-[#E2E8F0]">
              <span className="block text-lg font-black text-[#105D38] font-mono leading-none">{pendingOveralls}</span>
              <span className="text-[9px] text-slate-500 font-bold uppercase block mt-1">SOP Pending</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
