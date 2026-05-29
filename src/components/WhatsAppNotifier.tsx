import React, { useState } from 'react';
import { CutiForm } from '../types';
import { 
  X, MessageSquare, Check, CheckCheck, Send, Phone, Info, 
  Smartphone, Bell, Play, ShieldAlert, Volume2, Share2 
} from 'lucide-react';

interface WhatsAppNotifierProps {
  cuti: CutiForm | null;
  onClose: () => void;
}

export default function WhatsAppNotifier({ cuti, onClose }: WhatsAppNotifierProps) {
  const [copied, setCopied] = useState(false);
  const [showRealLinkAlert, setShowRealLinkAlert] = useState(false);

  if (!cuti) return null;

  // Formatting telephone number
  let cleanPhone = cuti.nomorKontak.trim().replace(/[^0-9]/g, '');
  if (cleanPhone.startsWith('0')) {
    cleanPhone = '62' + cleanPhone.slice(1);
  }
  if (!cleanPhone) {
    cleanPhone = '6281234567890'; // fallback
  }

  // Formatting text template
  const messageText = `*KEMENTERIAN AGAMA KABUPATEN GOWA*
*Sistem Informasi Cuti Digital SIKIP Kemenag Gowa*

Yth. *${cuti.nama}*
NIP. *${cuti.nip}*

Pemberitahuan resmi bahwa pengajuan izin cuti Anda:
• Jenis Cuti: _${cuti.jenisCuti}_
• Durasi: *${cuti.totalHari} Hari*
• Mulai S.d: *${cuti.tanggalMulai}* s.d *${cuti.tanggalSelesai}*

Telah selesai diproses dan *DISETUJUI & TTE SELESAI DIGITAL* oleh Kepala Kantor Kementerian Agama Kab. Gowa.

• Nomor Surat Resmi: *${cuti.nomorSurat}*
• Silakan login ke sistem untuk mengunduh berkas SK Cuti resmi Anda.

_Surat diparaf & ditandatangani secara elektronik (TTE) menggunakan sertifikat digital sah._`;

  const handleCopyText = () => {
    navigator.clipboard.writeText(messageText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOpenWASend = () => {
    const url = `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(messageText)}`;
    window.open(url, '_blank', 'noreferrer,noopener');
  };

  // Extract initial name character for profile design
  const init = cuti.nama ? cuti.nama.charAt(0) : 'P';

  return (
    <div className="fixed inset-0 bg-[#0F172A]/70 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in" id="whatsapp-integration-dialog">
      
      <div className="bg-white rounded-2xl border border-slate-250 w-full max-w-4xl shadow-2xl overflow-hidden flex flex-col md:flex-row h-full max-h-[640px] md:h-[580px]">
        
        {/* Left Side: Setup & Notification Control Center */}
        <div className="md:w-1/2 p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-100 text-left overflow-y-auto">
          <div className="space-y-4">
            
            {/* Header Title */}
            <div className="flex items-center space-x-2.5">
              <div className="p-2 bg-emerald-100 text-emerald-800 rounded-xl">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-emerald-700 font-extrabold uppercase tracking-widest block font-sans">
                  Kepegawaian SIKIP Gowa
                </span>
                <h3 className="text-base font-black text-slate-900 tracking-tight">
                  Status Notifikasi WhatsApp Pegawai
                </h3>
              </div>
            </div>

            {/* Separator */}
            <hr className="border-slate-100" />

            <div className="p-3.5 bg-emerald-50/70 border border-emerald-100 rounded-xl space-y-1">
              <span className="text-emerald-950 font-bold text-xs flex items-center gap-1.5 mb-1">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                Pengiriman Pesan Terprogram Aktif
              </span>
              <p className="text-[11px] text-emerald-900/90 leading-relaxed font-sans">
                Pengajuan cuti atas nama <strong>{cuti.nama}</strong> telah mencapai kedaulatan status <strong>"DISETUJUI"</strong>. Sistem telah menyusun tautan routing WhatsApp resmi API MORA agar notifikasi surat digital terkirim langsung demi akurasi pelaporan kerja.
              </p>
            </div>

            {/* Contact Details Card */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5 text-xs">
              <div className="flex justify-between items-center text-slate-550 border-b pb-1.5">
                <span className="font-extrabold text-[10px] uppercase tracking-wider text-slate-500">Penerima Pesan</span>
                <span className="bg-emerald-100 text-emerald-900 px-1.5 py-0.5 rounded text-[9px] font-black">Selesai (Approved)</span>
              </div>
              <div className="grid grid-cols-3 gap-y-1 text-slate-700">
                <span className="text-slate-400">Pegawai:</span>
                <span className="col-span-2 font-bold text-slate-900">{cuti.nama}</span>
                
                <span className="text-slate-400">WhatsApp:</span>
                <span className="col-span-2 font-mono font-bold text-[#105D38]">{cuti.nomorKontak || 'Tidak ada nomor'}</span>
                
                <span className="text-slate-400">No. Surat:</span>
                <span className="col-span-2 font-mono text-[11px] select-all bg-white px-1 border border-slate-150 rounded">{cuti.nomorSurat}</span>
              </div>
            </div>

            {/* Simulated sound trigger notice */}
            <div className="flex items-start space-x-2 text-[11px] text-slate-500 font-sans">
              <Info className="w-4 h-4 text-slate-405 shrink-0 mt-0.5" />
              <p>
                Notifikasi ini berjalan otomatis guna melengkapi prasyarat keterbukaan informasi publik dan tertib koordinasi kepegawaian internal Kementerian Agama Kabupaten Gowa.
              </p>
            </div>

          </div>

          {/* Buttons Footer - Left */}
          <div className="pt-4 space-y-2">
            <div className="flex flex-col sm:flex-row gap-2">
              <button
                onClick={handleOpenWASend}
                className="flex-1 bg-[#105D38] hover:bg-[#0c4a2c] text-white py-2 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm hover:shadow active:scale-[0.98]"
              >
                <Send className="w-3.5 h-3.5" />
                Kirim WA (API Whatsapp Link)
              </button>

              <button
                onClick={handleCopyText}
                className="bg-white hover:bg-slate-50 text-slate-705 border border-slate-200 py-2 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
                {copied ? 'Teks Tersalin!' : 'Salin Draft Pesan'}
              </button>
            </div>

            <button
              onClick={onClose}
              className="w-full text-center text-slate-400 hover:text-slate-600 text-[11.5px] font-semibold py-1.5 transition-all outline-hidden block"
            >
              Tutup Antarmuka Sinkronisasi
            </button>
          </div>

        </div>

        {/* Right Side: Interactive iPhone Mockup displaying WhatsApp Chat view */}
        <div className="md:w-1/2 bg-slate-900 p-6 flex flex-col items-center justify-center relative bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950">
          
          {/* Subtle phone bezel mock */}
          <div className="w-[280px] sm:w-[320px] h-[480px] sm:h-[510px] bg-[#090D16] rounded-[38px] p-2.5 shadow-2xl border-4 border-slate-700/80 flex flex-col overflow-hidden relative">
            
            {/* iPhone Top Notch */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-4.5 bg-[#090D16] rounded-b-xl z-20 flex items-center justify-between px-3">
              <span className="w-1.5 h-1.5 bg-[#1F2937] rounded-full"></span>
              <span className="w-10 h-1 bg-[#111827] rounded-full"></span>
            </div>

            {/* Phone Screen Container */}
            <div className="w-full h-full rounded-[28px] overflow-hidden flex flex-col relative bg-[#e5ddd5]">
              
              {/* WhatsApp Yellowish Wallpaper Background with patterns (recreated via grid CSS/translucency) */}
              <div 
                className="absolute inset-0 opacity-15 pointer-events-none" 
                style={{
                  backgroundImage: `radial-gradient(#128c7e 1.5px, transparent 1.5px), radial-gradient(#128c7e 1.5px, #e5ddd5 1.5px)`,
                  backgroundSize: '30px 30px',
                  backgroundPosition: '0 0, 15px 15px'
                }}
              ></div>

              {/* Whatsapp Header Bar */}
              <div className="bg-[#075e54] text-white pt-5 pb-2 px-3 text-left relative z-10 shadow-md flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-7 h-7 rounded-full bg-emerald-700 font-extrabold text-[11px] text-white flex items-center justify-center border border-white/20 uppercase shadow-3xs">
                    {init}
                  </div>
                  <div>
                    <h4 className="text-[11px] font-bold leading-tight select-none">{cuti.nama}</h4>
                    <span className="text-[8px] text-emerald-200 block leading-none">Online • {cuti.nomorKontak.substring(0, 10)}...</span>
                  </div>
                </div>

                <div className="flex space-x-2.5 text-white/90">
                  <Phone className="w-3 h-3" />
                  <Smartphone className="w-3 h-3" />
                </div>
              </div>

              {/* Chat Messages Body Area */}
              <div className="flex-1 p-3 overflow-y-auto relative z-10 flex flex-col justify-end">
                
                {/* System Message (Date) */}
                <div className="text-center my-3">
                  <span className="bg-white/80 backdrop-blur-xs text-[8px] text-slate-550 font-bold px-2 py-0.5 rounded-md shadow-3xs select-none">
                    HARI INI
                  </span>
                </div>

                {/* WhatsApp Chat Bubble */}
                <div className="bg-white max-w-[90%] self-start rounded-r-lg rounded-bl-lg rounded-tl-xs p-2.5 shadow-xs relative text-left animate-fade-in text-[10px] text-slate-850 leading-relaxed font-sans select-all border-l-3 border-[#128c7e]">
                  
                  <div className="absolute top-0 -left-1.5 w-1.5 h-2.5 fill-current text-white pointer-events-none"></div>

                  <strong className="text-[10px] text-emerald-800 font-extrabold block border-b pb-0.5 mb-1.5 uppercase font-sans">
                    KEMENTERIAN AGAMA GOWA
                  </strong>

                  <p className="font-semibold mb-1">Yth. {cuti.nama}</p>
                  <p className="mb-1 text-slate-600">Pemberitahuan resmi bahwa pengajuan izin cuti Anda:</p>
                  
                  <ul className="space-y-0.5 mb-2 list-none pl-0.5 text-[9.5px] bg-slate-50 p-1.5 rounded border border-slate-100">
                    <li>🔹 <span className="text-slate-500">Jenis:</span> <span className="font-bold">{cuti.jenisCuti.replace(/.*\((.*)\)/, '$1')}</span></li>
                    <li>🔹 <span className="text-slate-500">Hari:</span> <span className="font-bold">{cuti.totalHari} Hari kerja</span></li>
                    <li>🔹 <span className="text-slate-500">Masa:</span> {cuti.tanggalMulai} s.d {cuti.tanggalSelesai}</li>
                  </ul>

                  <p className="mb-2 text-slate-600">
                    Telah selesai diproses dan <span className="bg-emerald-100 text-emerald-900 font-black px-1 rounded">DISETUJUI & TTE SELESAI</span>.
                  </p>

                  <div className="bg-emerald-50 p-1 rounded font-mono text-[9px] text-[#105D38] break-all border border-emerald-100">
                     No Surat: <span className="font-bold">{cuti.nomorSurat}</span>
                  </div>

                  {/* Footing with checkmarks inside bubble */}
                  <div className="flex justify-end items-center space-x-1 mt-1.5">
                    <span className="text-[8px] text-slate-400 select-none">
                      {new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    <CheckCheck className="w-3 h-3 text-[#34B7F1]" />
                  </div>

                </div>

              </div>
              
              {/* WhatsApp Keyboard Input Area Mock */}
              <div className="bg-[#f0f0f0] p-1.5 flex items-center space-x-1.5 border-t border-slate-200 z-10">
                <div className="flex-1 bg-white rounded-full px-3 py-1 text-[9px] text-slate-400 flex justify-between items-center select-none shadow-3xs">
                  <span>Pesan terkirim via SIKIP Gowa</span>
                  <Send className="w-2.5 h-2.5 text-slate-350" />
                </div>
                <div className="w-6 h-6 rounded-full bg-[#128c7e] flex items-center justify-center text-white shadow-3xs">
                  <Smartphone className="w-3 h-3" />
                </div>
              </div>

            </div>
          </div>
          
          <span className="text-white/60 font-semibold text-[10px] mt-3">
            Tampilan Visual Gawai Cuti-Online Pegawai
          </span>

        </div>

      </div>

    </div>
  );
}
