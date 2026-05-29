/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Role, Seksi, Pegawai, CutiForm, JenisCuti, LeaveStatus, CutiBersama, SystemLog } from '../types';

export const SEED_PEGAWAI: Pegawai[] = [
  // --- ASN ---
  {
    nip: '197112142014112003',
    nama: 'SAHRENI A.Ma',
    jabatan: 'Pengadministrasi Perkantoran',
    seksi: Seksi.BIMAS_ISLAM,
    golongan: 'II/d',
    masaKerja: '12 Tahun 4 Bulan',
    kuota2024: 2,
    kuota2025: 5,
    kuota2026: 12,
    role: Role.ASN,
    password: 'password123'
  },
  {
    nip: '198310082014112002',
    nama: 'ONYA ABD HATALA',
    jabatan: 'Operator Layanan Operasional',
    seksi: Seksi.TATA_USAHA,
    golongan: 'II/c',
    masaKerja: '11 Tahun 8 Bulan',
    kuota2024: 0,
    kuota2025: 4,
    kuota2026: 12,
    role: Role.ASN,
    password: 'password123'
  },
  {
    nip: '198006052014121004',
    nama: 'MUHAMMAD YUSUF',
    jabatan: 'Operator Layanan Operasional',
    seksi: Seksi.BIMAS_ISLAM,
    golongan: 'II/c',
    masaKerja: '11 Tahun 5 Bulan',
    kuota2024: 3,
    kuota2025: 6,
    kuota2026: 12,
    role: Role.ASN,
    password: 'password123'
  },

  // --- ATASAN LANGSUNG ---
  {
    nip: '197302162005011003',
    nama: 'H. MUHAMMAD JAMIL S.Ag',
    jabatan: 'Kepala Sub Bagian Tata Usaha Kantor Kemenag Gowa',
    seksi: Seksi.TATA_USAHA,
    golongan: 'IV/a',
    masaKerja: '21 Tahun 4 Bulan',
    kuota2024: 6,
    kuota2025: 8,
    kuota2026: 12,
    role: Role.ATASAN,
    roleDetail: 'Kasubbag TU',
    password: 'password123'
  },
  {
    nip: '197409042003121001',
    nama: 'H. TAJUDDIN S.Ag., M.Ag',
    jabatan: 'Kepala Seksi Bimbingan Masyarakat Islam Kemenag Gowa',
    seksi: Seksi.BIMAS_ISLAM,
    golongan: 'IV/a',
    masaKerja: '22 Tahun 5 Bulan',
    kuota2024: 4,
    kuota2025: 7,
    kuota2026: 12,
    role: Role.ATASAN,
    roleDetail: 'Kasi Bimas Islam',
    password: 'password123'
  },
  {
    nip: '197908032000031001',
    nama: 'SARDY YOELFA S.STP.M.Si',
    jabatan: 'Kepala Seksi Pendidikan Diniyah dan Pondok Pesantren Kemenag Gowa',
    seksi: Seksi.PD_PONTREN,
    golongan: 'IV/a',
    masaKerja: '26 Tahun 2 Bulan',
    kuota2024: 5,
    kuota2025: 6,
    kuota2026: 12,
    role: Role.ATASAN,
    roleDetail: 'Kasi PD Pontren',
    password: 'password123'
  },
  {
    nip: '197509152005012001',
    nama: 'NUR ALAM S.Ag., M.Ag',
    jabatan: 'Kepala Seksi Pendidikan Agama Islam/PAIS Kemenag Gowa',
    seksi: Seksi.PAIS,
    golongan: 'IV/a',
    masaKerja: '21 Tahun 4 Bulan',
    kuota2024: 2,
    kuota2025: 5,
    kuota2026: 12,
    role: Role.ATASAN,
    roleDetail: 'Kasi PAIS',
    password: 'password123'
  },
  {
    nip: '197507162005011002',
    nama: 'ISHAK IBRAHIM SE.,MM',
    jabatan: 'Kepala Seksi Pendidikan Madrasah (Penmad) Kemenag Gowa',
    seksi: Seksi.PENMAD,
    golongan: 'IV/a',
    masaKerja: '21 Tahun 4 Bulan',
    kuota2024: 4,
    kuota2025: 6,
    kuota2026: 12,
    role: Role.ATASAN,
    roleDetail: 'Kasi Penmad',
    password: 'password123'
  },
  {
    nip: '198109202009011006',
    nama: 'IBRAHIM S.Th.I.,M.I.Kom',
    jabatan: 'Penyelenggara Syariah / Penyelenggara Zakat dan Wakaf Kemenag Gowa',
    seksi: Seksi.ZAKAT_WAKAF,
    golongan: 'IV/a',
    masaKerja: '17 Tahun 4 Bulan',
    kuota2024: 4,
    kuota2025: 4,
    kuota2026: 12,
    role: Role.ATASAN,
    roleDetail: 'Penyelenggara Zakat Wakaf',
    password: 'password123'
  },

  // --- STAF KEPEGAWAIAN (VERIFIKATOR / STAFF) ---
  {
    nip: '197512102006042022',
    nama: 'WAHYUNI S.E., M.M',
    jabatan: 'Analis Sumber Daya Manusia Aparatur Tata Usaha Kantor Kemenag Gowa',
    seksi: 'Kepegawaian',
    golongan: 'IV/a',
    masaKerja: '20 Tahun 1 Bulan',
    kuota2024: 4,
    kuota2025: 5,
    kuota2026: 12,
    role: Role.KEPEGAWAIAN,
    password: 'password123'
  },

  // --- KEPALA KANTOR ---
  {
    nip: '197310112002121002',
    nama: 'H. JAMARIS S.Ag., MH',
    jabatan: 'Kepala Kantor Kementerian Agama Kabupaten Gowa',
    seksi: 'Kepala Kantor',
    golongan: 'Pembina Tingkat I (IV/b)',
    masaKerja: '23 Tahun 5 Bulan',
    kuota2024: 10,
    kuota2025: 12,
    kuota2026: 12,
    role: Role.KANTOR_HEAD,
    password: 'password123'
  }
];

export const GENERAL_CUTI_BERSAMA: CutiBersama[] = [
  {
    id: 'cb-1',
    deskripsi: 'Cuti Bersama Tahun Baru Imlek',
    tanggal: '2026-02-18',
    jumlahHari: 1
  },
  {
    id: 'cb-2',
    deskripsi: 'Cuti Bersama Hari Raya Idul Fitri 1447 H',
    tanggal: '2026-03-23',
    jumlahHari: 1
  },
  {
    id: 'cb-3',
    deskripsi: 'Cuti Bersama Hari Raya Nyepi',
    tanggal: '2026-03-24',
    jumlahHari: 1
  },
  {
    id: 'cb-4',
    deskripsi: 'Cuti Bersama Hari Raya Waisak',
    tanggal: '2026-05-28',
    jumlahHari: 1
  }
];

export const INITIAL_LEAVES: CutiForm[] = [
  {
    id: 'cuti-fauzi-finished',
    nomorSurat: 'B-24/Kk.21.06/KP.01.1/02/2026',
    nip: '197112142014112003',
    nama: 'SAHRENI A.Ma',
    jabatan: 'Pengadministrasi Perkantoran',
    seksi: Seksi.BIMAS_ISLAM,
    golongan: 'II/d',
    masaKerja: '12 Tahun 4 Bulan',
    jenisCuti: JenisCuti.CT_1,
    alasanCuti: 'Urusan keluarga penting di kampung halaman (pernikahan adik kandung)',
    tanggalMulai: '2026-02-12',
    tanggalSelesai: '2026-02-15',
    totalHari: 3,
    alamatCuti: 'Jl. Poros Malino Km. 8, Kel. Tamarunang, Kec. Somba Opu, Gowa',
    nomorKontak: '081244558832',
    status: LeaveStatus.DISETUJUI,
    atasanNip: '197409042003121001', // H. TAJUDDIN S.Ag., M.Ag
    catatanKepegawaian: 'Hak sisa cuti mencukupi. Telah terverifikasi pada Buku Register.',
    catatanAtasan: 'Disetujui, pelaksanaan tugas penyuluhan didelegasikan sementara kepada Sdr. Rahmad.',
    catatanKasubbag: 'Draf surat valid. Direkomendasikan untuk disahkan.',
    catatanKakan: 'Disetujui dengan TTE Resmi Kemenag Gowa.',
    tanggalPengajuan: '2026-02-05T08:30:00Z',
    parafAtasan: true,
    parafKasubbag: true,
    tteKakan: true,
    flowHistory: [
      { step: LeaveStatus.DRAFT, actor: 'SAHRENI A.Ma', timestamp: '2026-02-05T08:30:00Z', approved: true },
      { step: LeaveStatus.PENDING_VERIFIKASI, actor: 'WAHYUNI S.E., M.M (Kepegawaian)', timestamp: '2026-02-05T09:15:00Z', comment: 'Sisa kuota sesuai. Berkas lengkap.', approved: true },
      { step: LeaveStatus.PENDING_ATASAN, actor: 'H. TAJUDDIN S.Ag., M.Ag (Kasi Bimas)', timestamp: '2026-02-06T10:00:00Z', comment: 'Diberikan izin. Tugas ter-back up.', approved: true },
      { step: LeaveStatus.PENDING_DRAFTING, actor: 'WAHYUNI S.E., M.M (Kepegawaian)', timestamp: '2026-02-06T11:20:00Z', comment: 'Draf Surat Izin Cuti selesai dibuat.', approved: true },
      { step: LeaveStatus.PENDING_KASUBBAG, actor: 'H. MUHAMMAD JAMIL S.Ag (Kasubbag TU)', timestamp: '2026-02-06T14:45:00Z', comment: 'Paraf koordinasi disematkan.', approved: true },
      { step: LeaveStatus.PENDING_KAKAN, actor: 'H. JAMARIS S.Ag., MH (Kepala Kantor)', timestamp: '2026-02-07T09:00:00Z', comment: 'Dokumen ditandatangani secara elektronik (TTE).', approved: true }
    ]
  },
  {
    id: 'cuti-aminah-pending',
    nomorSurat: '', // Belum disahkan, no number yet
    nip: '198310082014112002',
    nama: 'ONYA ABD HATALA',
    jabatan: 'Operator Layanan Operasional',
    seksi: Seksi.TATA_USAHA,
    golongan: 'II/c',
    masaKerja: '11 Tahun 8 Bulan',
    jenisCuti: JenisCuti.CT_3, // Cuti Sakit
    alasanCuti: 'Menjalani istirahat pasca operasi gigi bungsu (rekomendasi dokter gigi)',
    tanggalMulai: '2026-05-26',
    tanggalSelesai: '2026-05-29',
    totalHari: 4,
    alamatCuti: 'Perumahan Pesona Gowa Sejahtera Blok C/12, Kec. Pattallassang, Gowa',
    nomorKontak: '085399881122',
    lampiranName: 'Surat_Keterangan_Sakit_Klinik_Gowa.pdf',
    lampiranData: 'data:application/pdf;base64,JVBERi0xLjQK...',
    status: LeaveStatus.PENDING_ATASAN, // ONYA ABD HATALA has submitted, now at Atasan
    atasanNip: '197302162005011003', // H. MUHAMMAD JAMIL S.Ag (Kasubbag TU)
    catatanKepegawaian: 'Cuti Sakit tidak mengurangi kuota cuti tahunan berjalan. Lampiran Rekomendasi Dokter Terlampir.',
    tanggalPengajuan: '2026-05-24T02:15:00Z',
    parafAtasan: false,
    flowHistory: [
      { step: LeaveStatus.DRAFT, actor: 'ONYA ABD HATALA', timestamp: '2026-05-24T02:15:00Z', approved: true },
      { step: LeaveStatus.PENDING_VERIFIKASI, actor: 'WAHYUNI S.E., M.M (Kepegawaian)', timestamp: '2026-05-24T07:45:00Z', comment: 'Kuota ter-verifikasi aman. Syarat administratif lolos.', approved: true }
    ]
  },
  {
    id: 'cuti-fauzi-pending-verif',
    nomorSurat: '',
    nip: '197112142014112003',
    nama: 'SAHRENI A.Ma',
    jabatan: 'Pengadministrasi Perkantoran',
    seksi: Seksi.BIMAS_ISLAM,
    golongan: 'II/d',
    masaKerja: '12 Tahun 4 Bulan',
    jenisCuti: JenisCuti.CT_1,
    alasanCuti: 'Melaksanakan syukuran dan aqiqah anak kedua',
    tanggalMulai: '2026-06-08',
    tanggalSelesai: '2026-06-12',
    totalHari: 5,
    alamatCuti: 'Dusun Bili-Bili, Desa Bontoparang, Kec. Parangloe, Gowa',
    nomorKontak: '081244558832',
    status: LeaveStatus.PENDING_VERIFIKASI, // Sahreni submitted today, needs verif
    atasanNip: '197409042003121001', // H. TAJUDDIN S.Ag., M.Ag (Kasi Bimas)
    tanggalPengajuan: '2026-05-25T00:50:00Z',
    flowHistory: [
      { step: LeaveStatus.DRAFT, actor: 'SAHRENI A.Ma', timestamp: '2026-05-25T00:50:00Z', approved: true }
    ]
  },
  {
    id: 'cuti-yusuf-drafting',
    nomorSurat: '',
    nip: '198006052014121004',
    nama: 'MUHAMMAD YUSUF',
    jabatan: 'Operator Layanan Operasional',
    seksi: Seksi.BIMAS_ISLAM,
    golongan: 'II/c',
    masaKerja: '11 Tahun 5 Bulan',
    jenisCuti: JenisCuti.CT_5, // Alasan Penting
    alasanCuti: 'Menemani istri yang sedang melahirkan anak pertama',
    tanggalMulai: '2026-05-18',
    tanggalSelesai: '2026-05-22',
    totalHari: 5,
    alamatCuti: 'Jl. Syekh Yusuf No. 44, Kel. Katangka, Somba Opu, Gowa',
    nomorKontak: '081122334455',
    status: LeaveStatus.PENDING_DRAFTING, // Approved by Atasan (Kasubbag TU), now drafting
    atasanNip: '197302162005011003', // H. MUHAMMAD JAMIL S.Ag (Kasubbag TU)
    catatanKepegawaian: 'Cuti Alasan Penting. Maksimal 1 Bulan secara regulasi. Berkas pendukung lengkap (Surat HPL Bidan/RS).',
    catatanAtasan: 'Penting mendampingi persalinan. Direkomendasikan.',
    tanggalPengajuan: '2026-05-15T03:10:00Z',
    parafAtasan: true,
    flowHistory: [
      { step: LeaveStatus.DRAFT, actor: 'MUHAMMAD YUSUF', timestamp: '2026-05-15T03:10:00Z', approved: true },
      { step: LeaveStatus.PENDING_VERIFIKASI, actor: 'WAHYUNI S.E., M.M (Kepegawaian)', timestamp: '2026-05-15T08:22:00Z', comment: 'Anak melahirkan, masuk kriteria Alasan Penting BKN.', approved: true },
      { step: LeaveStatus.PENDING_ATASAN, actor: 'H. MUHAMMAD JAMIL S.Ag (Kasubbag TU)', timestamp: '2026-05-16T09:30:00Z', comment: 'Sangat disetujui, koordinasi back-up server aman.', approved: true }
    ]
  }
];

export const HISTORIC_CHARTS = {
  leaveBySeksi: [
    { name: 'Tata Usaha', count: 4 },
    { name: 'Bimas Islam', count: 8 },
    { name: 'PD Pontren', count: 2 },
    { name: 'PAIS', count: 5 },
    { name: 'Zakat Wakaf', count: 1 }
  ],
  monthlyTrend: [
    { month: 'Jan', count: 2 },
    { month: 'Feb', count: 5 },
    { month: 'Mar', count: 3 },
    { month: 'Apr', count: 8 },
    { month: 'May', count: 12 },
    { month: 'Jun', count: 6 }
  ],
  quotaStats: {
    terpakai: 48,
    sisa: 124,
    total: 172
  }
};

export const INITIAL_LOGS: SystemLog[] = [
  {
    id: 'log-1',
    timestamp: '2026-05-25T00:50:00Z',
    actor: 'SAHRENI A.Ma',
    nip: '197112142014112003',
    action: 'Pengajuan Cuti',
    detail: 'Mengajukan Cuti Tahunan (aqiqah anak kedua) mulai 08 Juni 2026 s/d 12 Juni 2026.'
  },
  {
    id: 'log-2',
    timestamp: '2026-05-24T07:45:00Z',
    actor: 'WAHYUNI S.E., M.M',
    nip: '197512102006042022',
    action: 'Verifikasi Cuti',
    detail: 'Menyetujui verifikasi kuota Cuti Sakit ONYA ABD HATALA.'
  },
  {
    id: 'log-3',
    timestamp: '2026-05-24T02:15:00Z',
    actor: 'ONYA ABD HATALA',
    nip: '198310082014112002',
    action: 'Pengajuan Cuti',
    detail: 'Mengajukan Cuti Sakit (pasca operasi gigi) mulai 26 Mei 2026 s/d 29 Mei 2026.'
  },
  {
    id: 'log-4',
    timestamp: '2026-05-16T09:30:00Z',
    actor: 'H. MUHAMMAD JAMIL S.Ag',
    nip: '197302162005011003',
    action: 'Telaah Atasan',
    detail: 'Menandatangani parafe persetujuan Cuti Alasan Penting MUHAMMAD YUSUF.'
  }
];
