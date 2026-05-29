/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Pegawai, JenisCuti, CutiForm as ICutiForm, LeaveStatus } from '../types';
import { SEED_PEGAWAI } from '../data/mockData';
import { calculateWorkingDays } from '../utils';
import { FileText, Calendar, UploadCloud, Check, UserCheck, AlertTriangle, FileUp, Info } from 'lucide-react';

interface CutiFormProps {
  currentAsn: Pegawai;
  cutiBersamaList: any[];
  onSubmit: (newLeave: Partial<ICutiForm>) => void;
}

export default function CutiForm({ currentAsn, cutiBersamaList, onSubmit }: CutiFormProps) {
  // Find supervisors
  const supervisors = SEED_PEGAWAI.filter(p => p.role === 'Atasan Langsung');

  // Input States
  const [jenisCuti, setJenisCuti] = useState<JenisCuti>(JenisCuti.CT_1);
  const [alasanCuti, setAlasanCuti] = useState('');
  const [tanggalMulai, setTanggalMulai] = useState('');
  const [tanggalSelesai, setTanggalSelesai] = useState('');
  const [alamatCuti, setAlamatCuti] = useState('');
  const [nomorKontak, setNomorKontak] = useState('');
  const [atasanNip, setAtasanNip] = useState(supervisors[0]?.nip || '');
  
  // File upload simulation
  const [dragActive, setDragActive] = useState(false);
  const [fileAttached, setFileAttached] = useState<{ name: string; size: string } | null>(null);

  // Computed state
  const [workingDays, setWorkingDays] = useState(0);

  useEffect(() => {
    if (tanggalMulai && tanggalSelesai) {
      const days = calculateWorkingDays(tanggalMulai, tanggalSelesai, cutiBersamaList);
      setWorkingDays(days);
    } else {
      setWorkingDays(0);
    }
  }, [tanggalMulai, tanggalSelesai, cutiBersamaList]);

  // Guidelines depending on cuti type
  const getBknGuide = () => {
    switch (jenisCuti) {
      case JenisCuti.CT_1:
        return {
          title: 'Ketentuan Cuti Tahunan (CT-1):',
          max: 'Maksimum 12 hari kerja per tahun.',
          note: 'Dapat ditangguhkan maksimal s/d tahun berikutnya (akumulasi maks 18 hari kerja). Memotong kuota utama tahun berjalan.',
          warning: workingDays > currentAsn.kuota2026 && 'Perhatian: Durasi pengajuan melebihi sisa kuota tahun berjalan Anda!'
        };
      case JenisCuti.CT_2:
        return {
          title: 'Ketentuan Cuti Besar (CT-2):',
          max: 'Maksimum 3 bulan berturut-turut.',
          note: 'Diberikan kepada PNS yang telah bekerja paling kurang 5 tahun secara terus-menerus. Selama cuti besar tidak berhak atas tunjangan jabatan.',
          warning: workingDays > 90 && 'Perhatian: Cuti besar umumnya maksimal 3 bulan kerja.'
        };
      case JenisCuti.CT_3:
        return {
          title: 'Ketentuan Cuti Sakit (CT-3):',
          max: 'Maksimum 1 s/d 14 hari biasa (Sakit Ringan), > 14 hari wajib Surat Dokter Spesialis Pemerintah.',
          note: ' PNS yang sakit lebih dari 1 (satu) hari kerja wajib mengajukan permintaan cuti sakit tertulis dengan melampirkan surat keterangan dokter.',
          warning: workingDays > 14 && 'Wajib Mengunggah: Surat Keterangan Dokter dari Rumah Sakit Pemerintah jika cuti sakit melebihi 14 hari kerja.'
        };
      case JenisCuti.CT_4:
        return {
          title: 'Ketentuan Cuti Melahirkan (CT-4):',
          max: 'Maksimum 3 bulan.',
          note: 'Berhak diambil untuk persalinan anak pertama, kedua, dan ketiga. Untuk melahirkan anak keempat dst, dikategorikan ke cuti besar/cuti di luar tanggungan.',
          warning: workingDays > 90 && 'Perhatian: Waktu melahirkan standar nasional adalah 3 bulan.'
        };
      case JenisCuti.CT_5:
        return {
          title: 'Ketentuan Cuti Karena Alasan Penting (CT-5):',
          max: 'Maksimum 1 bulan.',
          note: 'Ibu/bapak/isteri/anak/saudara kandung sakit keras/meninggal dunia, melangsungkan pernikahan pertama, atau terkena bencana alam.',
          warning: workingDays > 30 && 'Perhatian: Cuti Alasan Penting diizinkan maksimal 1 bulan.'
        };
      case JenisCuti.CT_6:
        return {
          title: 'Ketentuan Cuti Di Luar Tanggungan Negara (CT-6):',
          max: 'Maksimum 3 tahun (dapat diperpanjang 1 tahun).',
          note: 'Telah bekerja minimal 5 tahun secara terus-menerus. Mengakibatkan diberhentikan sementara dari jabatan dan tidak menerima penghasilan negara.',
          warning: 'Ini adalah jenis cuti dengan konsekuensi administratif tinggi. Memerlukan persetujuan ketat Kepala BKN.'
        };
    }
  };

  const guide = getBknGuide();

  // Handling file selections
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setFileAttached({
        name: file.name,
        size: (file.size / (1024 * 1024)).toFixed(2) + ' MB'
      });
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFileAttached({
        name: file.name,
        size: (file.size / (1024 * 1024)).toFixed(2) + ' MB'
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!alasanCuti.trim() || !tanggalMulai || !tanggalSelesai || !alamatCuti.trim() || !nomorKontak.trim()) {
      alert('Mohon lengkapi seluruh isian formulir cuti digital.');
      return;
    }

    if (workingDays <= 0) {
      alert('Tanggal tidak valid atau total hari kerja bernilai 0.');
      return;
    }

    // Submit leave
    onSubmit({
      jenisCuti,
      alasanCuti,
      tanggalMulai,
      tanggalSelesai,
      alamatCuti,
      nomorKontak,
      atasanNip,
      totalHari: workingDays,
      lampiranName: fileAttached ? fileAttached.name : undefined,
    });

    // Reset Form
    setAlasanCuti('');
    setTanggalMulai('');
    setTanggalSelesai('');
    setAlamatCuti('');
    setNomorKontak('');
    setFileAttached(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 animate-fade-in text-left" id="digital-leave-form">
      {/* Left 2 Cols: Form Content */}
      <div className="lg:col-span-2 bg-white rounded-lg border border-[#E2E8F0] shadow-sm p-4 text-left">
        <h3 className="text-sm font-bold text-slate-800 mb-1 flex items-center gap-2">
          <FileText className="w-4 h-4 text-[#105D38]" />
          Formulir Pengajuan Cuti Digital (BKN No. 24/2017)
        </h3>
        <p className="text-[11px] text-slate-500 mb-4 font-normal">
          Isi formulir pengisian cuti digital secara langsung tanpa perlu cetak manual terlebih dahulu. Hubungi staf kepegawaian bila terdapat kendala.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Automatically Pre-filled ASN Info Read-Only */}
          <div className="bg-slate-50 p-3.5 rounded border border-[#E2E8F0]">
            <h4 className="text-[10px] font-bold text-slate-700 mb-2 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-100 pb-1.5">
              <UserCheck className="w-3.5 h-3.5 text-[#105D38]" /> Identitas Pemohon (Otomatis Pegawai Login)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] md:text-xs">
              <div>
                <span className="block text-[10px] text-slate-500 font-semibold">Nama Lengkap:</span>
                <span className="font-bold text-slate-800">{currentAsn.nama}</span>
              </div>
              <div>
                <span className="block text-[10px] text-slate-500 font-semibold">Nomor Induk Pegawai (NIP):</span>
                <span className="font-mono text-slate-700 font-medium">{currentAsn.nip}</span>
              </div>
              <div>
                <span className="block text-[10px] text-slate-500 font-semibold">Jabatan / Golongan:</span>
                <span className="text-slate-800">{currentAsn.jabatan} ({currentAsn.golongan})</span>
              </div>
              <div>
                <span className="block text-[10px] text-slate-500 font-semibold">Seksi / Unit Kerja:</span>
                <span className="text-slate-800">{currentAsn.seksi}</span>
              </div>
            </div>
          </div>

          {/* Form Fields Inputs */}
          <div className="space-y-3.5">
            {/* Input 1: Jenis Cuti */}
            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                Pilih Jenis Cuti (CT-1 s/d CT-6)
              </label>
              <select
                value={jenisCuti}
                onChange={(e) => setJenisCuti(e.target.value as JenisCuti)}
                className="w-full text-xs px-2.5 py-1.5 rounded border border-[#E2E8F0] focus:outline-none focus:ring-1 focus:ring-[#105D38] bg-white cursor-pointer font-medium"
              >
                {Object.values(JenisCuti).map((jc) => (
                  <option key={jc} value={jc}>
                    {jc}
                  </option>
                ))}
              </select>
            </div>

            {/* Input 2: Alasan Cuti */}
            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                Alasan Pengajuan Cuti secara Detail
              </label>
              <textarea
                value={alasanCuti}
                onChange={(e) => setAlasanCuti(e.target.value)}
                rows={2}
                placeholder="Tuliskan dengan rasional alasan permohonan izin cuti Anda..."
                className="w-full text-xs px-2.5 py-1.5 rounded border border-[#E2E8F0] focus:outline-none focus:ring-1 focus:ring-[#105D38] placeholder:text-slate-400"
                required
              />
            </div>

            {/* Input 3: Atasan Langsung */}
            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                Pilih Atasan Langsung untuk Telaah Pertama
              </label>
              <select
                value={atasanNip}
                onChange={(e) => setAtasanNip(e.target.value)}
                className="w-full text-xs px-2.5 py-1.5 rounded border border-[#E2E8F0] focus:outline-none focus:ring-1 focus:ring-[#105D38] bg-white cursor-pointer"
              >
                {supervisors.map((sp) => (
                  <option key={sp.nip} value={sp.nip}>
                    {sp.nama} ({sp.roleDetail})
                  </option>
                ))}
              </select>
              <span className="block text-[9px] text-[#105D38] mt-1 font-medium">
                *) Sesuai SOP, koordinasi tugas pertama dinilai oleh Kepala Seksi / Kasubbag yang membawahi bidang kerja Anda.
              </span>
            </div>

            {/* Input 4: Dates Range & Total Hari */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                  Tanggal Mulai Cuti
                </label>
                <div className="relative">
                  <input
                    type="date"
                    value={tanggalMulai}
                    onChange={(e) => setTanggalMulai(e.target.value)}
                    className="w-full text-xs px-2.5 py-1.5 rounded border border-[#E2E8F0] focus:outline-none focus:ring-1 focus:ring-[#105D38] cursor-pointer"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                  Tanggal Selesai Cuti
                </label>
                <div className="relative">
                  <input
                    type="date"
                    value={tanggalSelesai}
                    onChange={(e) => setTanggalSelesai(e.target.value)}
                    className="w-full text-xs px-2.5 py-1.5 rounded border border-[#E2E8F0] focus:outline-none focus:ring-1 focus:ring-[#105D38] cursor-pointer"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Live calculated days indicator */}
            {tanggalMulai && tanggalSelesai && (
              <div className="p-2.5 bg-[#F0FDF4] border border-emerald-100 rounded text-xs flex items-center justify-between">
                <span className="font-semibold text-[#105D38] flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> Durasi Bersih Cuti Kerja:
                </span>
                <span className="font-bold text-slate-800 text-[11px]">
                  {workingDays} Hari Kerja
                  <span className="text-[10px] ml-1 text-slate-500 font-normal">
                    (Mengecualikan Weekend & Cuti Bersama)
                  </span>
                </span>
              </div>
            )}

            {/* Input 5: Alamat + Kontak */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                  Alamat Selama Cuti
                </label>
                <textarea
                  value={alamatCuti}
                  onChange={(e) => setAlamatCuti(e.target.value)}
                  rows={2}
                  placeholder="Kelurahan, Kecamatan, Kabupaten/Kota domisili selama cuti..."
                  className="w-full text-xs px-2.5 py-1.5 rounded border border-[#E2E8F0] focus:outline-none focus:ring-1 focus:ring-[#105D38] placeholder:text-slate-400"
                  required
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                  Nomor Telepon / Kontak Darurat
                </label>
                <input
                  type="tel"
                  value={nomorKontak}
                  onChange={(e) => setNomorKontak(e.target.value)}
                  placeholder="Contoh: 0812XXXXXXXX"
                  className="w-full text-xs px-2.5 py-1.5 rounded border border-[#E2E8F0] focus:outline-none focus:ring-1 focus:ring-[#105D38] placeholder:text-slate-400"
                  required
                />
              </div>
            </div>

            {/* Input 6: Lampiran / Attachment Simulation */}
            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1 flex items-center gap-1.5">
                Berkas Lampiran Pendukung (Optional / Wajib untuk Sakit &gt; 14 Hari)
              </label>
              
              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded p-4 text-center transition-all ${
                  dragActive ? 'border-[#105D38] bg-[#F0FDF4]' : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
                }`}
              >
                <input
                  type="file"
                  id="file-upload-input"
                  onChange={handleFileSelect}
                  className="hidden"
                  accept=".pdf,.png,.jpg,.jpeg"
                />
                
                {!fileAttached ? (
                  <label htmlFor="file-upload-input" className="cursor-pointer block">
                    <UploadCloud className="w-8 h-8 text-slate-400 mx-auto mb-1.5" />
                    <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                      Tarik & Letakkan Berkas Anda atau Klik untuk Mencari
                    </span>
                    <span className="text-[10px] text-slate-500 block">
                      Menerima file PDF, Gambar JPG/PNG maksimal 5MB
                    </span>
                  </label>
                ) : (
                  <div className="flex items-center justify-between bg-white border border-emerald-100 p-2 rounded text-xs">
                    <div className="flex items-center gap-2">
                      <FileUp className="w-4 h-4 text-[#105D38]" />
                      <div className="text-left">
                        <span className="font-semibold text-slate-800 block truncate max-w-[180px]">
                          {fileAttached.name}
                        </span>
                        <span className="text-[10px] text-slate-505">{fileAttached.size}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFileAttached(null)}
                      className="px-2 py-0.5 text-[10px] text-red-650 hover:bg-red-50 rounded"
                    >
                      Hapus
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#105D38] hover:bg-[#064E3B] text-white font-bold text-xs uppercase tracking-wider py-2.5 rounded transition-colors duration-150 cursor-pointer text-center"
          >
            Kirim Pengajuan Cuti (Masuk Alur Verifikasi)
          </button>
        </form>
      </div>

      {/* Right Column: Regulations Info Sidebar */}
      <div className="space-y-4 text-left">
        {/* Quick Balance summary */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm p-4 text-left">
          <h4 className="font-bold text-slate-800 text-xs mb-2.5 border-b border-slate-100 pb-1.5 uppercase tracking-wider">
            Rangkuman Cuti Anda (Pratinjau)
          </h4>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600">Hak Cuti Berjalan (2026):</span>
              <span className="font-bold text-[#105D38]">{currentAsn.kuota2026} hari</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600">Sisa Tangguhan (2025):</span>
              <span className="font-semibold text-slate-700">{currentAsn.kuota2025} hari</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600">Sisa Tangguhan (2024):</span>
              <span className="text-slate-500">{currentAsn.kuota2024} hari</span>
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-800">
              <span>Akumulasi Maksimal:</span>
              <span className="text-[#105D38] bg-[#F0FDF4] px-1 rounded-sm border border-emerald-100">{currentAsn.kuota2026 + currentAsn.kuota2025} Hari Kerja</span>
            </div>
          </div>
        </div>

        {/* BKN SMART GUIDE INFOPANEL */}
        <div className="bg-[#F0FDF4] rounded-lg border border-emerald-150 shadow-sm p-4 text-left">
          <div className="flex items-center gap-1.5 mb-2 border-b border-emerald-100 pb-1.5">
            <Info className="w-4 h-4 text-[#105D38]" />
            <h4 className="font-bold text-[#105D38] text-xs uppercase tracking-wider">
              BKN Smart Guide No. 24/2017
            </h4>
          </div>

          <div className="space-y-2 text-xs text-emerald-950 font-medium">
            <div>
              <span className="font-bold block text-[#105D38] text-[11px] uppercase">
                {guide?.title}
              </span>
              <p className="mt-1 leading-normal text-emerald-900 text-[11px]">
                {guide?.note}
              </p>
            </div>
            
            <div className="flex justify-between items-center bg-white border border-emerald-100 p-1.5 rounded text-[10px] font-bold text-[#105D38]">
              <span>Batas Maksimum:</span>
              <span>{guide?.max}</span>
            </div>

            {/* Smart warning inside guide */}
            {guide?.warning && (
              <div className="p-2 bg-amber-50 rounded border border-amber-200 text-amber-900 text-[10px] flex items-start gap-1 justify-start">
                <AlertTriangle className="w-3 h-3 text-amber-700 mt-0.5 shrink-0" />
                <span>{guide.warning}</span>
              </div>
            )}
          </div>
        </div>

        {/* Visual SOP Pathway Infographic */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-4 text-left shadow-sm">
          <h4 className="font-bold text-slate-800 text-xs mb-2.5 uppercase tracking-wider">
            Alur Jalur SOP Kemenag Gowa:
          </h4>
          <ol className="relative border-l border-slate-100 pl-4 space-y-3 text-[11px] text-slate-600">
            <li className="relative">
              <span className="absolute -left-[21px] top-0.5 bg-[#105D38] w-2.5 h-2.5 rounded-full ring-4 ring-emerald-50 text-[8px] font-bold text-white flex items-center justify-center"></span>
              <strong className="font-bold text-[#105D38] block text-[11px] leading-tight">1. Pengajuan PNS</strong>
              Mengisi form digital & simpan berkas.
            </li>
            <li className="relative">
              <span className="absolute -left-[21px] top-0.5 bg-slate-300 w-2.5 h-2.5 rounded-full ring-4 ring-slate-50 text-[8px] font-bold text-white flex items-center justify-center"></span>
              <strong className="font-semibold text-slate-700 block">2. Verifikasi Kuota</strong>
              Kepegawaian audit kecukupan kuota.
            </li>
            <li className="relative">
              <span className="absolute -left-[21px] top-0.5 bg-slate-300 w-2.5 h-2.5 rounded-full ring-4 ring-slate-50 text-[8px] font-bold text-white flex items-center justify-center"></span>
              <strong className="font-semibold text-slate-700 block">3. Atasan Langsung</strong>
              Kepala Seksi paraf ketersediaan seksi.
            </li>
            <li className="relative">
              <span className="absolute -left-[21px] top-0.5 bg-slate-300 w-2.5 h-2.5 rounded-full ring-4 ring-slate-50 text-[8px] font-bold text-white flex items-center justify-center"></span>
              <strong className="font-semibold text-slate-700 block">4. Drafting Dokumen</strong>
              Kepegawaian plot draf MORA.11.06.
            </li>
            <li className="relative">
              <span className="absolute -left-[21px] top-0.5 bg-slate-300 w-2.5 h-2.5 rounded-full ring-4 ring-slate-50 text-[8px] font-bold text-white flex items-center justify-center"></span>
              <strong className="font-semibold text-slate-700 block">5. Paraf Kasubbag TU</strong>
              Kasubbag TU memberikan paraf koordinatif.
            </li>
            <li className="relative">
              <span className="absolute -left-[21px] top-0.5 bg-slate-300 w-2.5 h-2.5 rounded-full ring-4 ring-slate-50 text-[8px] font-bold text-white flex items-center justify-center"></span>
              <strong className="font-semibold text-slate-700 block">6. TTE Kepala Kantor</strong>
              Pengesahan akhir TTE Kemenag Gowa.
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}
