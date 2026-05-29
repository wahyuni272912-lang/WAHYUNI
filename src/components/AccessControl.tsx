import React, { useState } from 'react';
import { Pegawai, Role, Seksi } from '../types';
import { Key, Users, ShieldAlert, Check, RefreshCw, Layers, Sliders, ToggleLeft, ToggleRight, HelpCircle, Save, UserCheck, AlertTriangle } from 'lucide-react';

interface AccessControlProps {
  pegawaiList: Pegawai[];
  setPegawaiList: React.Dispatch<React.SetStateAction<Pegawai[]>>;
  flowSettings: {
    bypassKepegawaianVerify: boolean;
    autoApproveShortLeave: boolean;
    requireKasubbagParaf: boolean;
    requireKakanForSakit: boolean;
  };
  setFlowSettings: React.Dispatch<React.SetStateAction<{
    bypassKepegawaianVerify: boolean;
    autoApproveShortLeave: boolean;
    requireKasubbagParaf: boolean;
    requireKakanForSakit: boolean;
  }>>;
  onLogAction: (action: string, detail: string) => void;
}

export default function AccessControl({
  pegawaiList,
  setPegawaiList,
  flowSettings,
  setFlowSettings,
  onLogAction
}: AccessControlProps) {
  const [subTab, setSubTab] = useState<'roles' | 'policies' | 'mapping'>('roles');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingPegawai, setEditingPegawai] = useState<string | null>(null);
  const [editingRole, setEditingRole] = useState<Role>(Role.ASN);
  const [editingSeksi, setEditingSeksi] = useState<Seksi | 'Kepegawaian' | 'Kepala Kantor'>(Seksi.TATA_USAHA);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Search filter for personnel role administration
  const filteredPegawai = pegawaiList.filter(p => 
    p.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.nip.includes(searchTerm) ||
    p.jabatan.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleUpdateRole = (nip: string) => {
    setPegawaiList(prev => 
      prev.map(p => {
        if (p.nip !== nip) return p;
        
        // Determine clean role details
        let details: string | undefined = undefined;
        if (editingRole === Role.ATASAN) {
          if (editingSeksi === Seksi.BIMAS_ISLAM) details = 'Kasi Bimas Islam';
          else if (editingSeksi === Seksi.PAIS) details = 'Kasi PAIS';
          else if (editingSeksi === Seksi.PENMAD) details = 'Kasi Penmad';
          else if (editingSeksi === Seksi.PD_PONTREN) details = 'Kasi PD Pontren';
          else if (editingSeksi === Seksi.ZAKAT_WAKAF) details = 'Penyelenggara Zakat Wakaf';
          else details = 'Kasubbag TU';
        }

        return {
          ...p,
          role: editingRole,
          seksi: editingSeksi,
          roleDetail: details
        };
      })
    );

    const target = pegawaiList.find(p => p.nip === nip);
    if (target) {
      onLogAction('Perubahan Hak Akses', `Mengubah peran ${target.nama} (NIP: ${nip}) menjadi ${editingRole} (${editingSeksi})`);
    }

    setEditingPegawai(null);
    showFeedback('Hak akses pegawai berhasil dikonfigurasi!');
  };

  const showFeedback = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3000);
  };

  return (
    <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm text-left animate-fade-in" id="rbac-module-view">
      
      {/* Premium Header */}
      <div className="bg-emerald-950 p-4 text-white">
        <div className="flex items-center space-x-2">
          <Key className="w-5 h-5 text-emerald-400" />
          <h2 className="text-base font-bold tracking-tight">Kemenag RBAC (Role-Based Access Control) Engine</h2>
        </div>
        <p className="text-emerald-100/80 text-[11px] leading-relaxed mt-0.5 max-w-3xl">
          Modul regulasi hak akses dan alur otentikasi. Mengatur relasi antara peran kedinasan dengan tahapan approval digital pada sistem verifikasi dokumen cuti Kemenag Gowa.
        </p>
      </div>

      {/* Sub Tabs Navigation */}
      <div className="border-b border-slate-250 flex bg-slate-50 text-xs font-semibold">
        <button
          onClick={() => setSubTab('roles')}
          className={`px-4 py-2.5 flex items-center gap-1.5 border-b-2 transition-colors ${
            subTab === 'roles' ? 'border-[#105D38] text-[#105D38] bg-white' : 'border-transparent text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          Manajemen Hak Akses Pegawai
        </button>
        <button
          onClick={() => setSubTab('policies')}
          className={`px-4 py-2.5 flex items-center gap-1.5 border-b-2 transition-colors ${
            subTab === 'policies' ? 'border-[#105D38] text-[#105D38] bg-white' : 'border-transparent text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Sliders className="w-3.5 h-3.5" />
          Kebijakan SOP Alur Verifikasi
        </button>
        <button
          onClick={() => setSubTab('mapping')}
          className={`px-4 py-2.5 flex items-center gap-1.5 border-b-2 transition-colors ${
            subTab === 'mapping' ? 'border-[#105D38] text-[#105D38] bg-white' : 'border-transparent text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          Pemetaan Pejabat Penandatangan
        </button>
      </div>

      {/* Notification Banner */}
      {feedback && (
        <div className="bg-emerald-50 border-b border-emerald-150 p-2 text-center text-xs text-emerald-800 font-bold animate-fade-in">
          ✓ {feedback}
        </div>
      )}

      {/* Tab 1: Roles Assignment Table */}
      {subTab === 'roles' && (
        <div className="p-4 space-y-4">
          <div className="flex flex-col sm:flex-row shadow-xs justify-between gap-3 bg-slate-50 p-3 rounded border border-slate-150 text-xs items-center">
            <div className="space-y-0.5">
              <strong className="text-slate-800 block">Sistem Otentikasi Multi-Level Cuti</strong>
              <span className="text-slate-500 text-[11px]">Ubah tingkat otorisasi setiap personil di bawah untuk mengelola peran administratif dan sinkronisasi tugas secara dinamis.</span>
            </div>
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder="Cari Pegawai..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-3 pr-3 py-1.5 border border-slate-200 rounded text-xs bg-white focus:outline-none focus:ring-1 focus:ring-[#105D38]"
              />
            </div>
          </div>

          {/* Directory table grid */}
          <div className="overflow-x-auto rounded border border-slate-200">
            <table className="w-full text-xs text-slate-800">
              <thead className="bg-slate-50 text-slate-600 font-extrabold uppercase border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-3 text-left">Pegawai ASN</th>
                  <th className="py-2.5 px-3 text-left">Seksi / Unit</th>
                  <th className="py-2.5 px-3 text-left">Level Akses (RBAC)</th>
                  <th className="py-2.5 px-3 text-center">Tindakan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredPegawai.slice(0, 10).map((p) => {
                  const isEditing = editingPegawai === p.nip;
                  return (
                    <tr key={p.nip} className={`hover:bg-slate-50/50 ${isEditing ? 'bg-amber-50/40' : ''}`}>
                      <td className="py-3 px-3">
                        <div className="font-extrabold text-[#111827]">{p.nama}</div>
                        <div className="text-[10px] text-slate-500 font-mono">NIP: {p.nip}</div>
                        <div className="text-[10px] text-slate-400">{p.jabatan}</div>
                      </td>
                      <td className="py-3 px-3">
                        <span className="font-medium text-slate-700 capitalize">
                          {p.seksi}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        {isEditing ? (
                          <div className="space-y-1.5 max-w-[200px]">
                            <select
                              value={editingRole}
                              onChange={(e) => setEditingRole(e.target.value as Role)}
                              className="w-full border border-slate-300 rounded p-1 text-[11px] bg-white focus:outline-none focus:ring-1 focus:ring-[#105D38]"
                            >
                              {Object.values(Role).map(role => (
                                <option key={role} value={role}>{role}</option>
                              ))}
                            </select>

                            <select
                              value={editingSeksi}
                              onChange={(e) => setEditingSeksi(e.target.value as any)}
                              className="w-full border border-slate-300 rounded p-1 text-[11px] bg-white focus:outline-none focus:ring-1 focus:ring-[#105D38]"
                            >
                              <option value="Kepegawaian">Kepegawaian</option>
                              <option value="Kepala Kantor">Kepala Kantor</option>
                              {Object.values(Seksi).map(se => (
                                <option key={se} value={se}>{se}</option>
                              ))}
                            </select>
                          </div>
                        ) : (
                          <div className="space-y-0.5">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide inline-block ${
                              p.role === Role.KANTOR_HEAD ? 'bg-amber-100 text-amber-900 border border-amber-200' :
                              p.role === Role.KEPEGAWAIAN ? 'bg-indigo-100 text-indigo-900 border border-indigo-200' :
                              p.role === Role.ATASAN ? 'bg-emerald-100 text-emerald-900 border border-emerald-200' :
                              'bg-slate-100 text-slate-800'
                            }`}>
                              {p.role}
                            </span>
                            {p.roleDetail && (
                              <div className="text-[10px] text-emerald-700 font-bold">({p.roleDetail})</div>
                            )}
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-3 text-center">
                        {isEditing ? (
                          <div className="flex justify-center gap-1">
                            <button
                              onClick={() => handleUpdateRole(p.nip)}
                              className="px-2.5 py-1 bg-[#105D38] hover:bg-[#064E3B] text-white rounded font-bold text-[10px] uppercase cursor-pointer"
                            >
                              Simpan
                            </button>
                            <button
                              onClick={() => setEditingPegawai(null)}
                              className="px-2.5 py-1 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded font-bold text-[10px] uppercase cursor-pointer"
                            >
                              Batal
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => {
                              setEditingPegawai(p.nip);
                              setEditingRole(p.role);
                              setEditingSeksi(p.seksi as any);
                            }}
                            className="px-2.5 py-1.5 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded text-[10px] font-semibold flex items-center gap-1 mx-auto cursor-pointer"
                          >
                            Ubah Peran / Seksi
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-slate-500 font-medium">
            * Menampilkan 10 teratas pegawai kantor Gowa. Gunakan bilah pencarian jika nama pegawai tidak tercantum.
          </p>
        </div>
      )}

      {/* Tab 2: Workflow Config Policies */}
      {subTab === 'policies' && (
        <div className="p-4 space-y-4">
          <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-3 text-xs text-indigo-950 text-justify">
            <strong className="block mb-1 font-bold text-indigo-900">⚙️ Aturan Mesin Alur Surat (Workflow Policy Configuration):</strong>
            Atur bagaimana sistem memicu verifikasi lembar disposisi cuti. Mengubah setelan di bawah akan langsung memangkas atau mendinamisasi rangkaian paraf kedinasan.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Rule 1 */}
            <div className="p-4 border border-slate-200 rounded-lg bg-slate-50 hover:bg-slate-100/55 transition-all text-left flex items-start gap-3">
              <div className="pt-0.5">
                {flowSettings.bypassKepegawaianVerify ? (
                  <ToggleRight className="w-10 h-10 text-[#105D38] cursor-pointer" onClick={() => {
                    setFlowSettings(p => ({ ...p, bypassKepegawaianVerify: false }));
                    onLogAction('Aturan SOP Diubah', 'Menonaktifkan bypass verifikasi kuota kepegawaian.');
                  }} />
                ) : (
                  <ToggleLeft className="w-10 h-10 text-slate-400 cursor-pointer" onClick={() => {
                    setFlowSettings(p => ({ ...p, bypassKepegawaianVerify: true }));
                    onLogAction('Aturan SOP Diubah', 'Mengaktifkan bypass verifikasi kuota kepegawaian.');
                  }} />
                )}
              </div>
              <div className="space-y-0.5">
                <h4 className="font-extrabold text-slate-900 text-xs">Bypass Verifikasi Kuota Kepegawaian</h4>
                <p className="text-[11px] text-slate-600 leading-normal">
                  Jika aktif, surat baru langsung dikirim ke antrean Atasan Langsung tanpa melewati pemeriksaan kuota oleh staf kepegawaian (Tahap 2).
                </p>
              </div>
            </div>

            {/* Rule 2 */}
            <div className="p-4 border border-slate-200 rounded-lg bg-slate-50 hover:bg-slate-100/55 transition-all text-left flex items-start gap-3">
              <div className="pt-0.5">
                {flowSettings.autoApproveShortLeave ? (
                  <ToggleRight className="w-10 h-10 text-[#105D38] cursor-pointer" onClick={() => {
                    setFlowSettings(p => ({ ...p, autoApproveShortLeave: false }));
                    onLogAction('Aturan SOP Diubah', 'Menonaktifkan auto-approve cuti tahunan jangka pendek.');
                  }} />
                ) : (
                  <ToggleLeft className="w-10 h-10 text-slate-400 cursor-pointer" onClick={() => {
                    setFlowSettings(p => ({ ...p, autoApproveShortLeave: true }));
                    onLogAction('Aturan SOP Diubah', 'Mengaktifkan auto-approve cuti tahunan jangka pendek.');
                  }} />
                )}
              </div>
              <div className="space-y-0.5">
                <h4 className="font-extrabold text-slate-900 text-xs">Persetujuan Mandiri Cuti Pendek (≤ 3 Hari)</h4>
                <p className="text-[11px] text-slate-600 leading-normal">
                  Cuti Tahunan (CT-1) berdurasi kurang dari atau sama dengan 3 hari langsung diterbitkan status "Disetujui" setelah diparaf Atasan Langsung (SOP Cuti Cepat).
                </p>
              </div>
            </div>

            {/* Rule 3 */}
            <div className="p-4 border border-slate-200 rounded-lg bg-slate-50 hover:bg-slate-100/55 transition-all text-left flex items-start gap-3">
              <div className="pt-0.5">
                {flowSettings.requireKasubbagParaf ? (
                  <ToggleRight className="w-10 h-10 text-[#105D38] cursor-pointer" onClick={() => {
                    setFlowSettings(p => ({ ...p, requireKasubbagParaf: false }));
                    onLogAction('Aturan SOP Diubah', 'Bypass paraf koordinasi Kasubbag TU.');
                  }} />
                ) : (
                  <ToggleLeft className="w-10 h-10 text-slate-400 cursor-pointer" onClick={() => {
                    setFlowSettings(p => ({ ...p, requireKasubbagParaf: true }));
                    onLogAction('Aturan SOP Diubah', 'Wajib melampirkan paraf Kasubbag TU sebelum Kepala Kantor.');
                  }} />
                )}
              </div>
              <div className="space-y-0.5">
                <h4 className="font-extrabold text-slate-900 text-xs">Wajib Paraf Koordinasi Kasubbag TU</h4>
                <p className="text-[11px] text-slate-600 leading-normal">
                  Apabila dinonaktifkan, dokumen draf yang selesai dari kepegawaian dapat langsung ditandatangani oleh Kepala Kantor secara TTE (skip Tahap 5).
                </p>
              </div>
            </div>

            {/* Rule 4 */}
            <div className="p-4 border border-slate-200 rounded-lg bg-slate-50 hover:bg-slate-100/55 transition-all text-left flex items-start gap-3">
              <div className="pt-0.5">
                {flowSettings.requireKakanForSakit ? (
                  <ToggleRight className="w-10 h-10 text-[#105D38] cursor-pointer" onClick={() => {
                    setFlowSettings(p => ({ ...p, requireKakanForSakit: false }));
                    onLogAction('Aturan SOP Diubah', 'Bypass Kepala Kantor untuk Cuti Sakit.');
                  }} />
                ) : (
                  <ToggleLeft className="w-10 h-10 text-slate-400 cursor-pointer" onClick={() => {
                    setFlowSettings(p => ({ ...p, requireKakanForSakit: true }));
                    onLogAction('Aturan SOP Diubah', 'Melibatkan Kepala Kantor untuk verifikasi Cuti Sakit.');
                  }} />
                )}
              </div>
              <div className="space-y-0.5">
                <h4 className="font-extrabold text-slate-900 text-xs">TTE Kakan untuk Cuti Sakit (CT-3)</h4>
                <p className="text-[11px] text-slate-600 leading-normal">
                  Jika dinonaktifkan, dokumen Cuti Sakit yang diajukan dengan bukti keterangan dokter valid dapat disahkan langsung oleh Staf Kepegawaian tanpa TTE Kepala Kantor.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Signatures Mapping */}
      {subTab === 'mapping' && (
        <div className="p-4 space-y-4">
          <div className="bg-[#FFFBEB] border border-amber-200 rounded-lg p-3 text-xs text-amber-900 flex gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong className="block mb-0.5">Pemetaan Penandatangan Utama:</strong>
              Data di bawah mendefinisikan pejabat definitif yang memvalidasi surat cuti berdasarkan strukur dinas di Kantor Urusan Agama Gowa.
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans text-slate-800">
            {/* Kakan Gowa */}
            <div className="border border-slate-200 rounded p-3 bg-slate-50 space-y-2">
              <h4 className="font-extrabold text-[#111827] border-b pb-1.5">1. Kepala Kantor Definitif</h4>
              <div className="space-y-1">
                <div>
                  <span className="text-slate-500 block text-[10px]">Nama Lengkap:</span>
                  <span className="font-bold">H. Jamaris, S. Ag., MH</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">Golongan / Rank NIP:</span>
                  <span className="font-semibold">Pembina Tingkat I (IV/b) - 197310112002121002</span>
                </div>
              </div>
            </div>

            {/* Kasubbag TU */}
            <div className="border border-slate-200 rounded p-3 bg-slate-50 space-y-2">
              <h4 className="font-extrabold text-[#111827] border-b pb-1.5">2. Kepala Sub Bagian Tata Usaha (Kasubbag TU)</h4>
              <div className="space-y-1">
                <div>
                  <span className="text-slate-500 block text-[10px]">Nama Lengkap:</span>
                  <span className="font-bold">H. Muhammad Jamil, S.Ag.</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">Golongan / Rank NIP:</span>
                  <span className="font-semibold">Pembina (IV/a) - 197805122002121001</span>
                </div>
              </div>
            </div>

            {/* Section Heads */}
            <div className="border border-slate-200 rounded p-3 bg-slate-50 space-y-2 sm:col-span-2">
              <h4 className="font-extrabold text-[#111827] border-b pb-1.5">3. Pejabat Penandatangan Seksi Struktural / Unit Kerja</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                <div className="bg-white p-2 rounded border border-slate-150">
                  <span className="text-[10px] text-slate-500 font-bold block uppercase">Kasi Bimas Islam</span>
                  <span className="font-bold">H. Tajuddin, S.Ag.</span>
                  <span className="text-[10px] text-slate-400 block font-mono">NIP: 198004142006041002</span>
                </div>
                <div className="bg-white p-2 rounded border border-slate-150">
                  <span className="text-[10px] text-slate-500 font-bold block uppercase">Kasi Pendidikan Madrasah</span>
                  <span className="font-bold">Ishak Ibrahim, SE., MM</span>
                  <span className="text-[10px] text-slate-400 block font-mono">NIP: 198104102007011002</span>
                </div>
                <div className="bg-white p-2 rounded border border-slate-150">
                  <span className="text-[10px] text-slate-500 font-bold block uppercase">Kasi PAIS</span>
                  <span className="font-bold">Nur Alam, S.Ag.</span>
                  <span className="text-[10px] text-slate-400 block font-mono">NIP: 198207102008012004</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
