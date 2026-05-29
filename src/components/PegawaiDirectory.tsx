import React, { useState } from 'react';
import { PEGAWAI_ROSTER, PegawaiRoster } from '../data/pegawaiRoster';
import { Search, Filter, Shield, Award, UserCheck, ChevronLeft, ChevronRight, HelpCircle, UserPlus, Copy } from 'lucide-react';
import { Pegawai, Role, Seksi } from '../types';

interface PegawaiDirectoryProps {
  onSelectAsSessionUser: (user: Pegawai) => void;
}

export default function PegawaiDirectory({ onSelectAsSessionUser }: PegawaiDirectoryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSeksiFilter, setSelectedSeksiFilter] = useState('Semua');
  const [selectedGolonganFilter, setSelectedGolonganFilter] = useState('Semua');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPegawai, setSelectedPegawai] = useState<PegawaiRoster | null>(null);

  const itemsPerPage = 12;

  // Derive unique categories/seksi from real list
  const seksiCategories = ['Semua', 'KUA', 'Madrasah', 'Kelompok Jabatan Fungsional', 'Bimbingan Masyarakat Islam', 'Pendidikan Agama Islam', 'Penyelenggara Zakat'];
  const golonganCategories = ['Semua', 'IV/c', 'IV/b', 'IV/a', 'P3K'];

  // Filter logic
  const filteredPegawai = PEGAWAI_ROSTER.filter((p) => {
    const matchesSearch =
      p.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.nip.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.jabatan.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSeksi =
      selectedSeksiFilter === 'Semua' ||
      (selectedSeksiFilter === 'KUA' && p.seksi.includes('KUA')) ||
      (selectedSeksiFilter === 'Madrasah' && (p.seksi.includes('Madrasah') || p.seksi.includes('MIN') || p.seksi.includes('MAN') || p.seksi.includes('MTs'))) ||
      p.seksi.toLowerCase().includes(selectedSeksiFilter.toLowerCase());

    const matchesGolongan =
      selectedGolonganFilter === 'Semua' ||
      (selectedGolonganFilter === 'P3K' && p.golongan.toLowerCase().includes('p3k')) ||
      p.golongan === selectedGolonganFilter;

    return matchesSearch && matchesSeksi && matchesGolongan;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredPegawai.length / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedPegawai = filteredPegawai.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  // Build a valid Pegawai object for system simulation dynamically!
  const handleSimulateLogin = (r: PegawaiRoster) => {
    // Derive role based on official job
    let derivedRole = Role.ASN;
    let derivedRoleDetail = undefined;

    if (r.jabatan.toLowerCase().includes('kepala kantor')) {
      derivedRole = Role.KANTOR_HEAD;
    } else if (r.jabatan.toLowerCase().includes('kasub bag') || r.jabatan.toLowerCase().includes('kepala sub bag')) {
      derivedRole = Role.ATASAN;
      derivedRoleDetail = 'Kasubbag TU';
    } else if (r.jabatan.toLowerCase().includes('kepala seksi') || r.jabatan.toLowerCase().includes('kasi bimas') || r.jabatan.toLowerCase().includes('kasi pais') || r.jabatan.toLowerCase().includes('kasi pd') || r.jabatan.toLowerCase().includes('penyelenggara zakat')) {
      derivedRole = Role.ATASAN;
      derivedRoleDetail = r.jabatan.includes('Bimas') ? 'Kasi Bimas Islam' : r.jabatan.includes('PAIS') ? 'Kasi PAIS' : r.jabatan.includes('Pontren') ? 'Kasi PD Pontren' : r.jabatan.includes('Madrasah') ? 'Kasi Penmad' : 'Penyelenggara Zakat Wakaf';
    } else if (r.jabatan.toLowerCase().includes('kepala kua') || r.jabatan.toLowerCase().includes('penghulu ahli madya/kepala')) {
      derivedRole = Role.ATASAN;
      derivedRoleDetail = 'Kepala KUA';
    } else if (r.nama.toLowerCase().includes('rismawati')) {
      derivedRole = Role.KEPEGAWAIAN;
    }

    // Map seksi category
    let derivedSeksi: any = Seksi.TATA_USAHA;
    if (r.seksi.includes('Bimbingan Masyarakat') || r.jabatan.includes('KUA') || r.jabatan.includes('Kec.')) {
      derivedSeksi = Seksi.BIMAS_ISLAM;
    } else if (r.seksi.includes('PAIS') || r.seksi.includes('Pendidikan Agama Islam')) {
      derivedSeksi = Seksi.PAIS;
    } else if (r.seksi.includes('Pontren') || r.seksi.includes('Diniyah')) {
      derivedSeksi = Seksi.PD_PONTREN;
    } else if (r.seksi.includes('Penmad') || r.seksi.includes('Madrasah') || r.seksi.includes('MAN') || r.seksi.includes('MIN') || r.seksi.includes('MTs')) {
      derivedSeksi = Seksi.PENMAD;
    } else if (r.seksi.includes('Zakat') || r.seksi.includes('Wakaf')) {
      derivedSeksi = Seksi.ZAKAT_WAKAF;
    }

    const isKepegawaianName = r.nama.toLowerCase().includes('wahyuni s.e') || r.nama.toLowerCase().includes('rismawati') || r.nama.toLowerCase().includes('nova yulyana') || r.jabatan.toLowerCase().includes('analis sumber daya manusia');
    const simulatedUser: Pegawai = {
      nip: r.nip.replace(/\s+/g, '').split('/')[1] || r.nip,
      nama: r.nama,
      jabatan: r.jabatan,
      seksi: r.jabatan.includes('Kepala Kantor') ? 'Kepala Kantor' : (isKepegawaianName ? 'Kepegawaian' : derivedSeksi),
      golongan: r.golongan,
      masaKerja: '12 Tahun 4 Bulan',
      kuota2024: 4,
      kuota2025: 6,
      kuota2026: 12,
      role: isKepegawaianName ? Role.KEPEGAWAIAN : derivedRole,
      roleDetail: derivedRoleDetail,
      password: 'password123'
    };

    onSelectAsSessionUser(simulatedUser);
  };

  return (
    <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm overflow-hidden animate-fade-in text-left" id="directory-component">
      {/* Top Emerald Header */}
      <div className="bg-[#105D38] p-4 text-white">
        <div className="flex items-center space-x-2.5 mb-1">
          <Award className="w-6 h-6 text-emerald-300 animate-pulse" />
          <h2 className="text-base font-bold tracking-tight">Direktori Urut Kepangkatan (DUK) SIKIP Gowa</h2>
        </div>
        <p className="text-emerald-100 text-[11px] leading-relaxed max-w-2xl">
          Database resmi Kepegawaian Kantor Kementerian Agama Kabupaten Gowa. Gunakan modul ini untuk mencari personil, memantau seksi tugas, verifikasi NIP, dan mengkaji tingkat kepangkatan pegawai secara resmi.
        </p>
      </div>

      <div className="p-4 space-y-4">
        {/* Search, Filter Tag Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Search bar */}
          <div className="md:col-span-1 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Cari Nama, NIP, atau Jabatan..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-[#105D38] focus:outline-none"
            />
          </div>

          {/* Seksi Filter */}
          <div className="flex items-center space-x-1.5 text-xs">
            <span className="text-slate-500 shrink-0 font-medium">Seksi:</span>
            <select
              value={selectedSeksiFilter}
              onChange={(e) => {
                setSelectedSeksiFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="flex-1 border border-slate-200 rounded p-1.5 text-xs bg-white focus:ring-1 focus:ring-[#105D38] focus:outline-none cursor-pointer font-medium"
            >
              {seksiCategories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Golongan Filter */}
          <div className="flex items-center space-x-1.5 text-xs">
            <span className="text-slate-500 shrink-0 font-medium">Gol:</span>
            <select
              value={selectedGolonganFilter}
              onChange={(e) => {
                setSelectedGolonganFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="flex-1 border border-slate-200 rounded p-1.5 text-xs bg-white focus:ring-1 focus:ring-[#105D38] focus:outline-none cursor-pointer font-medium"
            >
              {golonganCategories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Directory Stats block */}
        <div className="flex flex-wrap items-center justify-between text-[11px] text-slate-500 bg-slate-50 p-2 rounded border border-slate-100">
          <span>Ditemukan: <strong className="text-[#105D38] font-bold">{filteredPegawai.length} Pegawai</strong> (dari total daftar urut)</span>
          <span className="font-medium text-slate-600 block">*) Hak jatah cuti terintegrasi otomatis berdasarkan Perka BKN No 24 / 2017</span>
        </div>

        {/* Directory Grid of results */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {paginatedPegawai.map((p) => {
            const hasLongNip = p.nip.includes('/');
            const displayNip = hasLongNip ? p.nip.split('/')[1].trim() : p.nip;
            const isOfficer = p.jabatan.includes('Kepala') || p.jabatan.includes('Kasi') || p.jabatan.includes('Kasubbag');

            return (
              <div
                key={p.nip}
                onClick={() => setSelectedPegawai(p)}
                className={`p-3.5 rounded-lg border text-left transition-all relative flex flex-col justify-between hover:shadow-xs cursor-pointer ${
                  selectedPegawai?.nip === p.nip
                    ? 'border-[#105D38] bg-[#F0FDF4]/30 ring-1 ring-[#105D38]/50'
                    : 'border-slate-200 hover:border-slate-350 bg-white'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-1.5 mb-1.5">
                    <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-wide shrink-0 ${
                      p.golongan.includes('IV') ? 'bg-indigo-50 text-indigo-800 border border-indigo-150' : 'bg-emerald-50 text-emerald-800'
                    }`}>
                      Gol. {p.golongan.split(' ')[0]}
                    </span>
                    {isOfficer && (
                      <span className="px-1.5 py-0.5 bg-amber-50 rounded text-[8px] font-bold text-amber-800 border border-amber-250 uppercase shrink-0">
                        Pejabat Struktural
                      </span>
                    )}
                  </div>

                  <h4 className="font-extrabold text-[#111827] text-xs leading-snug tracking-tight mb-0.5 line-clamp-1">
                    {p.nama}
                  </h4>
                  <span className="block text-[10px] font-mono text-slate-600 leading-none mb-2">
                    NIP: {displayNip}
                  </span>

                  <p className="text-[11px] text-slate-700 leading-normal line-clamp-2 min-h-[32px] border-l-2 border-slate-100 pl-1.5 mb-2 font-medium">
                    {p.jabatan}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between mt-1 text-[10px]">
                  <span className="text-slate-500 font-semibold truncate max-w-[130px]" title={p.seksi}>
                    {p.seksi}
                  </span>
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigator.clipboard.writeText(displayNip);
                      alert(`NIP ${displayNip} berhasil disalin ke papan klip!`);
                    }}
                    className="px-2 py-1 bg-[#105D38] hover:bg-[#064E3B] text-white rounded font-bold text-[9px] uppercase tracking-wider flex items-center gap-1 cursor-pointer transition-colors shadow-none"
                  >
                    <Copy className="w-2.5 h-2.5" />
                    Salin NIP
                  </button>
                </div>
              </div>
            );
          })}

          {paginatedPegawai.length === 0 && (
            <div className="col-span-full py-12 text-center bg-slate-50 border border-dashed rounded text-slate-500 text-xs">
              Tidak ada hasil yang cocok dengan kueri penyaringan di atas.
            </div>
          )}
        </div>

        {/* Pagination Row */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
            <span>Menunjukkan halaman <strong>{currentPage}</strong> dari <strong>{totalPages}</strong> ({filteredPegawai.length} total baris)</span>
            <div className="flex items-center space-x-1">
              <button
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
                className={`p-1.5 rounded border border-slate-205 hover:bg-slate-50 cursor-pointer ${
                  currentPage === 1 ? 'opacity-40 cursor-not-allowed' : ''
                }`}
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                disabled={currentPage === totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
                className={`p-1.5 rounded border border-slate-205 hover:bg-slate-50 cursor-pointer ${
                  currentPage === totalPages ? 'opacity-40 cursor-not-allowed' : ''
                }`}
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Selected Pegawai detail drawer / guide panel */}
      {selectedPegawai && (
        <div className="bg-[#F0FDF4]/40 border-t border-emerald-150 p-4 text-xs space-y-2">
          <div className="flex justify-between items-center">
            <strong className="text-[#105D38] uppercase font-bold text-[11px] block">Detil Urusan Administratif Personil:</strong>
            <button
              onClick={() => setSelectedPegawai(null)}
              className="text-slate-400 hover:text-slate-600 font-bold"
            >
              Tutup
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-slate-700">
            <div>
              <span className="block font-semibold text-slate-500">Nama Lengkap:</span>
              <span className="font-bold">{selectedPegawai.nama}</span>
            </div>
            <div>
              <span className="block font-semibold text-slate-500">Masa Kerja / Pendidikan:</span>
              <span className="font-semibold">{selectedPegawai.pendidikan}</span>
            </div>
            <div>
              <span className="block font-semibold text-slate-500">Hak Jatah Instansi:</span>
              <span className="text-[#105D38] font-bold">18 Hari Kerja Kelayakan</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
