/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CutiForm, LeaveStatus } from '../types';
import { formatIndoDate } from '../utils';
import { Printer, CheckCircle, ShieldAlert, Award, FileText, Upload, Eye, RefreshCw, ExternalLink, Clock } from 'lucide-react';

interface OfficialLetterProps {
  cuti: CutiForm;
  onClose?: () => void;
  onUpdateCuti?: (updated: CutiForm) => void;
}

export default function OfficialLetter({ cuti, onClose, onUpdateCuti }: OfficialLetterProps) {
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  // Generate a mock official number if not present
  const docNumber = cuti.nomorSurat || `B-${Math.floor(Math.random() * 300) + 120}/Kk.21.06/KP.01.1/05/2026`;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const base64Data = reader.result as string;
      const updated: CutiForm = {
        ...cuti,
        srikandiForwarded: true,
        srikandiSignedPdfName: file.name,
        srikandiSignedPdfData: base64Data,
        srikandiSignedAt: new Date().toISOString(),
        status: LeaveStatus.DISETUJUI, // Srikandi signature signifies final approval
      };
      if (onUpdateCuti) {
        onUpdateCuti(updated);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDownloadSigned = () => {
    if (!cuti.srikandiSignedPdfData) return;
    const link = document.createElement('a');
    link.href = cuti.srikandiSignedPdfData;
    link.download = cuti.srikandiSignedPdfName || 'surat_cuti_signed_srikandi.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 shadow-sm text-left max-w-4xl mx-auto">
      {/* Top Banner Toolbar */}
      <div className="flex flex-col sm:flex-row shadow-xs justify-between items-start sm:items-center bg-[#105D38] text-white p-3 rounded-lg mb-4 gap-3 print:hidden">
        <div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-emerald-400" />
            <h4 className="font-semibold text-xs">Surat Izin Cuti Digital Terbit</h4>
          </div>
          <p className="text-[10px] text-emerald-100/90 font-mono mt-0.5">
            Dokumen Resmi Berkode: MORA.11.06 / {docNumber}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowConfirmModal(true)}
            className="flex items-center gap-1.5 px-3 py-1 bg-white text-[#105D38] hover:bg-emerald-50 rounded text-xs font-semibold shadow transition-all duration-150 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Cetak Dokumen
          </button>
          {onClose && (
            <button
              onClick={onClose}
              className="px-3 py-1 bg-[#064E3B] border border-emerald-700 text-emerald-200 hover:text-white rounded text-xs font-semibold transition-all duration-150 cursor-pointer"
            >
              Tutup Preview
            </button>
          )}
        </div>
      </div>

      {/* SRIKANDI INTEGRATION MODULE */}
      <div className="bg-white rounded-xl border border-blue-200 shadow-sm p-5 mb-5 text-left print:hidden">
        <div className="flex items-start gap-3.5">
          <div className="p-2.5 bg-blue-50 text-blue-800 rounded-lg shrink-0 border border-blue-100 flex items-center justify-center">
            <Award className="w-5 h-5 text-blue-750" />
          </div>
          <div className="flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="font-extrabold text-xs text-blue-900 uppercase tracking-wider">
                MODUL INTEGRASI TTE SRIKANDI NASIONAL
              </h4>
              <span className="bg-blue-100/80 text-blue-800 text-[8px] font-black uppercase px-2 py-0.5 rounded tracking-wider">
                SOP Perpres 95/2018 (E-Office)
              </span>
            </div>
            <p className="text-[11px] text-slate-650 leading-relaxed font-sans mt-0.5">
              Sesuai Regulasi Tata Kelola Kearsipan Dinamis, semua persuratan dinas Kementerian Agama Kabupaten Gowa wajib dikoordinasikan melalui aplikasi <strong className="font-bold text-slate-800">SRIKANDI</strong> untuk penerbitan Sertifikat Tanda Tangan Elektronik (TTE) BSrE Kepala Kantor.
            </p>
          </div>
        </div>

        <hr className="border-slate-100 my-4" />

        {/* Srikandi State Logic */}
        {!cuti.srikandiForwarded ? (
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-sans">
            <div className="space-y-0.5">
              <span className="text-[10px] uppercase font-bold text-slate-500 block">Langkah 1:</span>
              <span className="text-xs font-bold text-slate-800">Terbitkan & Teruskan draf ke SRIKANDI TTE</span>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Kirim draf surat izin cuti ini ke antrean penandatanganan elektronik Kepala Kantor di aplikasi Srikandi.
              </p>
            </div>
            <button
              onClick={() => {
                const updated: CutiForm = {
                  ...cuti,
                  srikandiForwarded: true
                };
                if (onUpdateCuti) onUpdateCuti(updated);
              }}
              className="shrink-0 px-4 py-2 bg-blue-800 hover:bg-blue-900 text-white text-xs font-extrabold uppercase rounded-lg transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Srikandi TTE Kirim
            </button>
          </div>
        ) : !cuti.srikandiSignedPdfData ? (
          <div className="space-y-4 font-sans">
            <div className="bg-amber-50/70 border border-amber-200/80 rounded-lg p-3.5 text-xs text-amber-900 leading-relaxed">
              <div className="flex items-center gap-1.5 text-amber-850 font-bold mb-1">
                <Clock className="w-4 h-4 animate-spin text-amber-600 shrink-0" />
                <span>STATUS: Menunggu Proses TTE di Srikandi Nasional</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                Dokumen draf surat cuti dengan kode nomor dinamis <strong className="font-mono bg-amber-100 px-1 rounded">{docNumber}</strong> telah diteruskan ke SRIKANDI. Silakan lakukan validasi di Srikandi, kemudian unduh surat hasil TTE asli dan <strong className="font-bold">unggah kembali file tersebut di bawah ini</strong> untuk melengkapi register log.
              </p>
            </div>

            <div className="border border-dashed border-blue-200 rounded-xl p-6 bg-blue-50/10 text-center relative hover:bg-blue-50/20 transition-all">
              <input
                type="file"
                accept=".pdf,image/*"
                id="srikandi-upload"
                onChange={handleFileUpload}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
              />
              <div className="flex flex-col items-center justify-center space-y-2 pointer-events-none">
                <Upload className="w-8 h-8 text-blue-600 animate-pulse" />
                <p className="text-xs font-bold text-slate-800">
                  Pilih atau Tarik Berkas Hasil TTE Srikandi di Sini
                </p>
                <p className="text-[10px] text-slate-500 font-mono">
                  Menerima berkas surat bertanda-tangan digital resmi BSrE (PDF/Image)
                </p>
              </div>
            </div>
            
            <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded text-[10.5px] border border-slate-150">
              <span className="text-slate-500">Batalkan antrean jika terjadi kesalahan?</span>
              <button
                onClick={() => {
                  const updated: CutiForm = {
                    ...cuti,
                    srikandiForwarded: false
                  };
                  if (onUpdateCuti) onUpdateCuti(updated);
                }}
                className="text-blue-800 hover:underline font-bold text-[10px]"
              >
                ← Tarik dari Srikandi
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4 font-sans">
            <div className="bg-emerald-50 border border-emerald-250 rounded-lg p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5 text-emerald-800 font-bold mb-0.5 text-xs">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  <span>ARSIP TTE SRIKANDI BERHASIL DIAKTIFKAN</span>
                </div>
                <p className="text-[11.5px] text-slate-650 leading-relaxed">
                  Surat cuti resmi nomor <strong className="font-semibold text-slate-850">{docNumber}</strong> telah sukses ditandatangani secara elektronik via aplikasi sistem SRIKANDI.
                </p>
                <div className="text-[10px] font-mono text-emerald-700 pt-1 flex items-center gap-1.5">
                  <span className="font-semibold">Nama File:</span> {cuti.srikandiSignedPdfName}
                  <span>•</span>
                  <span className="font-semibold">Waktu Unggah:</span> {formatIndoDate(cuti.srikandiSignedAt?.split('T')[0] || '')}
                </div>
              </div>
              <div className="flex flex-row gap-2 shrink-0 w-full sm:w-auto">
                <button
                  onClick={handleDownloadSigned}
                  className="flex-1 sm:flex-initial px-3 py-1.5 bg-[#105D38] hover:bg-[#0a4d2c] text-white text-xs font-bold rounded-lg flex items-center justify-center gap-1 transition-all cursor-pointer shadow-xs"
                >
                  <Eye className="w-3.5 h-3.5 mr-1" />
                  Buka Berkas
                </button>
                
                <div className="relative flex-1 sm:flex-initial">
                  <input
                    type="file"
                    accept=".pdf,image/*"
                    id="srikandi-reupload"
                    onChange={handleFileUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
                  />
                  <button
                    className="w-full px-3 py-1.5 bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 text-xs font-bold rounded-lg flex items-center justify-center gap-1 transition-all cursor-pointer shadow-xs"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Ganti Berkas
                  </button>
                </div>
              </div>
            </div>

            {/* Simulated Live Scan Preview */}
            {cuti.srikandiSignedPdfData && cuti.srikandiSignedPdfData.startsWith('data:image/') && (
              <div className="p-4 bg-slate-50 rounded-lg border border-slate-150 text-center">
                <span className="text-[10px] text-slate-500 font-bold block mb-2 uppercase tracking-wider font-sans">
                  Pratinjau Hasil Berkas Digital TTE Srikandi :
                </span>
                <img
                  src={cuti.srikandiSignedPdfData}
                  alt="Uploaded TTE Srikandi"
                  className="mx-auto max-h-[350px] border border-slate-200 shadow bg-white rounded object-contain"
                />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Printable Paper Canvas */}
      <div className="bg-white p-8 md:p-12 rounded-lg border border-slate-300 shadow-lg font-serif text-slate-900 text-[13px] leading-relaxed relative min-h-[1000px] print:border-none print:shadow-none print:p-0">
        
        {/* Garuda Emblem Visual Accent */}
        <div className="absolute top-8 right-8 text-right opacity-10 pointer-events-none print:opacity-5">
          <Award className="w-32 h-32" />
        </div>

        {/* Kop Surat Kemenag RI */}
        <div className="relative border-b-[3px] border-double border-slate-800 pb-3 mb-6 min-h-[85px] flex items-center justify-center">
          {/* Logo on the left side */}
          <div className="absolute left-0 top-[2px] w-[70px] h-[70px] flex items-center justify-center shrink-0">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/a/af/Kementerian_Agama_logo.png"
              alt="Logo Kementerian Agama"
              className="max-w-full max-h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Center Text Header */}
          <div className="text-center w-full px-[75px]">
            <h2 className="text-[11px] font-bold tracking-wider font-sans uppercase m-0 p-0 text-slate-950 leading-tight">
              KEMENTERIAN AGAMA REPUBLIK INDONESIA
            </h2>
            <h1 className="text-xs md:text-sm font-bold tracking-wider font-sans uppercase m-0 p-0 mt-0.5 text-slate-950 leading-tight">
              KANTOR KEMENTERIAN AGAMA KABUPATEN GOWA
            </h1>
            <p className="text-[8.5px] font-sans text-slate-800 mt-1 max-w-xl mx-auto leading-normal font-medium">
              Jalan Haji Agussalim No. 3 Sungguminasa Kode Pos 92111 Telefon. (0411) 865 195
            </p>
            <p className="text-[8.5px] font-sans text-slate-800 leading-normal font-medium">
              Pos-el: Kab.gowa@kemenag.go.id / Laman : https://gowa.kemenag.go.id
            </p>
          </div>
        </div>

        {/* Dynamic Jenis Cuti resolution */}
        {(() => {
          const getCleanJenisCuti = (jenis: string) => {
            if (jenis.includes('Cuti Tahunan') || jenis.includes('CT-1')) return 'Cuti Tahunan';
            if (jenis.includes('Cuti Besar') || jenis.includes('CT-2')) return 'Cuti Besar';
            if (jenis.includes('Cuti Sakit') || jenis.includes('CT-3')) return 'Cuti Sakit';
            if (jenis.includes('Cuti Melahirkan') || jenis.includes('CT-4')) return 'Cuti Melahirkan';
            if (jenis.includes('Karena Alasan Penting') || jenis.includes('CT-5')) return 'Cuti Karena Alasan Penting';
            if (jenis.includes('Di Luar Tanggungan') || jenis.includes('CT-6')) return 'Cuti Di Luar Tanggungan Negara';
            return 'Cuti Tahunan';
          };
          const cleanJenis = getCleanJenisCuti(cuti.jenisCuti);
          const cleanJenisUpper = cleanJenis.toUpperCase();

          return (
            <>
              {/* Title Block */}
              <div className="text-center mb-6">
                <h3 className="font-extrabold text-sm uppercase underline tracking-wider mb-0.5">
                  SURAT IZIN {cleanJenisUpper}
                </h3>
                <p className="font-sans text-xs text-slate-800 tracking-tight">
                  Nomor : {docNumber}
                </p>
              </div>

              {/* Content Opening */}
              <div className="mb-4">
                <p className="text-xs font-sans text-slate-900 font-medium">
                  Diberikan {cleanJenis} kepada Pegawai Negeri Sipil :
                </p>
              </div>

              {/* Employee Detail Table */}
              <table className="w-full mb-6 border-collapse text-xs font-sans text-slate-950">
                <tbody>
                  <tr>
                    <td className="w-[30%] py-1 pl-1 font-semibold">Nama</td>
                    <td className="w-[3%] py-1 text-center font-bold">:</td>
                    <td className="w-[67%] py-1 font-bold text-slate-900">{cuti.nama}</td>
                  </tr>
                  <tr>
                    <td className="py-1 pl-1 font-semibold">Nip</td>
                    <td className="py-1 text-center font-bold">:</td>
                    <td className="py-1 font-mono font-medium">{cuti.nip}</td>
                  </tr>
                  <tr>
                    <td className="py-1 pl-1 font-semibold">Pangkat/Gol. Ruang</td>
                    <td className="py-1 text-center font-bold">:</td>
                    <td className="py-1">{cuti.golongan || 'Penata Muda, III/a'}</td>
                  </tr>
                  <tr>
                    <td className="py-1 pl-1 font-semibold">Jabatan/ Tempat Tugas</td>
                    <td className="py-1 text-center font-bold">:</td>
                    <td className="py-1 font-medium">{cuti.jabatan} pada {cuti.seksi}</td>
                  </tr>
                  <tr>
                    <td className="py-1 pl-1 font-semibold">Satuan Organisasi</td>
                    <td className="py-1 text-center font-bold">:</td>
                    <td className="py-1 text-slate-800">Kantor Kementerian Agama Kabupaten Gowa</td>
                  </tr>
                </tbody>
              </table>

              {/* Details of Leave */}
              <div className="mb-6 space-y-3 text-justify text-xs font-sans text-slate-950 leading-relaxed">
                <p>
                  Selama <strong>{cuti.totalHari}</strong> hari kerja, terhitung mulai tanggal <strong>{formatIndoDate(cuti.tanggalMulai)}</strong> s.d <strong>{formatIndoDate(cuti.tanggalSelesai)}</strong> dengan ketentuan sebagai berikut :
                </p>
                
                <div className="space-y-2 pl-2">
                  <p className="flex items-start">
                    <span className="w-5 shrink-0 font-bold">a.</span>
                    <span>Sebelum menjalankan {cleanJenis}, wajib menyerahkan pekerjaannya kepada atasan langsungnya atau pejabat lain yang ditunjuk.</span>
                  </p>
                  <p className="flex items-start">
                    <span className="w-5 shrink-0 font-bold">b.</span>
                    <span>Setelah menjalankan {cleanJenis} wajib melaporkan diri kepada atasan langsungnya dan bekerja sebagaimana mestinya.</span>
                  </p>
                </div>

                <p className="pt-2">
                  Demikian surat izin {cleanJenis} ini dibuat untuk dapat dipergunakan sebagaimana mestinya.
                </p>
              </div>
            </>
          );
        })()}

        {/* Workflow Visual Timeline and Signatures Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8 pt-4 border-t border-slate-200">
          
          {/* Left panel info */}
          <div className="text-left font-sans text-[10px] text-slate-500 space-y-1.5 pl-1">
            <p className="font-bold uppercase text-slate-700 tracking-wide">Paraf Koordinasi Digital:</p>
            <div className="space-y-1">
              <p>✓ Atasan Langsung ({cuti.parafAtasan ? 'Disetujui' : 'Draft'})</p>
              <p>✓ Kasubbag TU ({cuti.parafKasubbag ? 'Disetujui' : 'Draft'})</p>
              <p>✓ Staf Kepegawaian ({cuti.status === LeaveStatus.DISETUJUI || cuti.tteKakan || cuti.parafKasubbag ? 'Tervalidasi' : 'Diproses'})</p>
            </div>
            <p className="text-[9px] text-[#105D38] font-semibold mt-2">
              Validitas dokumen ini dijamin oleh SOP Sistem Informasi Cuti ASN Kemenag Gowa (Perka BKN No 24 / 2017).
            </p>
          </div>

          <div className="text-left pl-4 md:pl-10">
            <p className="font-sans mb-1 text-xs">Sungguminasa, {formatIndoDate(cuti.tanggalPengajuan?.split('T')[0] || '2026-05-25')}</p>
            <p className="font-bold text-xs font-sans text-slate-900 leading-tight">
              Kepala,<br />
            </p>
            
            {/* TTE Sign Container with QR Code */}
            <div className={`my-2.5 py-1.5 px-2.5 border rounded flex items-center gap-2.5 max-w-xs print:border-slate-300 print:bg-white ${
              cuti.srikandiSignedPdfData 
                ? 'border-blue-150 bg-blue-50/50 text-blue-900' 
                : 'border-emerald-150 bg-[#F0FDF4] text-[#105D38]'
            }`}>
              {/* Simulated QR Code for Legal TTE */}
              <div className="w-10 h-10 bg-white p-0.5 border border-slate-200 select-none shrink-0" title="QR Validasi TTE">
                <div className="w-full h-full bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-slate-900 via-slate-700 to-slate-950 flex flex-wrap p-0.5 font-sans">
                  <div className="w-1/2 h-1/2 border border-white bg-slate-950"></div>
                  <div className="w-1/2 h-1/2 border border-white bg-white"></div>
                  <div className="w-1/2 h-1/2 border border-white bg-white"></div>
                  <div className="w-1/2 h-1/2 border border-white bg-slate-950"></div>
                </div>
              </div>
              <div className="font-sans text-[9px] leading-tight print:text-slate-800">
                <span className={`font-bold block uppercase print:text-slate-950 ${cuti.srikandiSignedPdfData ? 'text-blue-900' : 'text-[#105D38]'}`}>
                  {cuti.srikandiSignedPdfData ? 'TTE SRIKANDI (BSrE)' : 'TTE-KEMENAG RI'}
                </span>
                Sertifikat Elektronik BSrE<br />
                NIP: 197310112002121002
              </div>
            </div>

            <p className="font-sans font-bold text-xs text-slate-950 underline mt-1">
              H. Jamaris, S. Ag., MH
            </p>
            <p className="font-sans text-[10px] text-slate-600 -mt-0.5 leading-tight">
              NIP: 197310112002121002
            </p>
          </div>
        </div>

        {/* Tembusan - Copied CC */}
        <div className="mt-12 text-left text-xs border-t border-slate-200 pt-3">
          <p className="font-bold uppercase font-sans text-slate-800 text-[11px] mb-1">Tembusan Kepada Yth.:</p>
          <ol className="list-decimal list-inside text-slate-600 font-sans text-[11px] space-y-0.5 pl-1">
            <li>Kepala Kantor Wilayah Kementerian Agama Provinsi Sulawesi Selatan;</li>
            <li>Kepala Kantor Regional IV BKN Makassar;</li>
            <li>Arsip Kepegawaian (Digital Kemenag Gowa).</li>
          </ol>
        </div>

      </div>

      {/* Confirmation Modal before Printing */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 print:hidden">
          <div className="bg-white rounded-xl shadow-2xl border border-slate-100 max-w-md w-full overflow-hidden transform transition-all animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6 text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-emerald-100 text-[#105D38] mb-4">
                <Printer className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-800">Konfirmasi Cetak / PDF</h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed font-sans">
                Apakah Anda yakin telah memeriksa kembali semua data yang tertera pada dokumen Surat Izin Cuti ini?
              </p>
              
              <div className="bg-slate-50 border border-slate-150 rounded-lg p-3 text-left mt-4 text-[11px] text-slate-700 space-y-1.5 font-sans">
                <div className="flex justify-between border-b border-dashed border-slate-200 pb-1">
                  <span className="text-slate-500">Nama Pegawai:</span>
                  <span className="font-bold text-slate-900">{cuti.nama}</span>
                </div>
                <div className="flex justify-between border-b border-dashed border-slate-200 pb-1">
                  <span className="text-slate-500">NIP:</span>
                  <span className="font-mono font-medium text-slate-800">{cuti.nip}</span>
                </div>
                <div className="flex justify-between border-b border-dashed border-slate-200 pb-1">
                  <span className="text-slate-500">Jenis Cuti / Durasi:</span>
                  <span className="font-medium text-slate-800">{cuti.jenisCuti} ({cuti.totalHari} Hari)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Masa Cuti:</span>
                  <span className="font-medium text-slate-800">
                    {formatIndoDate(cuti.tanggalMulai)} s.d {formatIndoDate(cuti.tanggalSelesai)}
                  </span>
                </div>
              </div>
              
              <p className="text-[10px] text-slate-400 mt-3.5 italic font-sans animate-pulse">
                Sesuai keabsahan administrasi negara, dilarang mencetak sebelum memastikan kebenaran data.
              </p>
            </div>
            <div className="bg-slate-50 px-6 py-4 flex gap-2.5 justify-end border-t border-slate-105 font-sans">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 hover:text-slate-900 rounded-lg text-xs font-semibold shadow-sm transition-all cursor-pointer"
              >
                Batal & Periksa
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowConfirmModal(false);
                  handlePrint();
                }}
                className="px-4 py-2 bg-[#105D38] hover:bg-[#0a4d2c] text-white rounded-lg text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                Ya, Cetak Dokumen
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
