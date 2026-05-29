/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum Role {
  ASN = 'Pegawai (ASN)',
  ATASAN = 'Atasan Langsung',
  KEPEGAWAIAN = 'Staf Kepegawaian',
  KANTOR_HEAD = 'Kepala Kantor',
}

export enum Seksi {
  TATA_USAHA = 'Sub Bagian Tata Usaha (Kasubbag TU)',
  BIMAS_ISLAM = 'Seksi Bimbingan Masyarakat Islam (Kasi Bimas Islam)',
  PD_PONTREN = 'Seksi PD Pontren (Kasi PD Pontren)',
  PAIS = 'Seksi Pendidikan Agama Islam (Kasi PAIS)',
  PENMAD = 'Seksi Pendidikan Madrasah (Kasi Penmad)',
  ZAKAT_WAKAF = 'Penyelenggara Zakat Wakaf',
}

export enum JenisCuti {
  CT_1 = 'CT-1 (Cuti Tahunan)',
  CT_2 = 'CT-2 (Cuti Besar)',
  CT_3 = 'CT-3 (Cuti Sakit)',
  CT_4 = 'CT-4 (Cuti Melahirkan)',
  CT_5 = 'CT-5 (Cuti Karena Alasan Penting)',
  CT_6 = 'CT-6 (Cuti Di Luar Tanggungan Negara)',
}

export enum LeaveStatus {
  DRAFT = 'Draft',
  PENDING_VERIFIKASI = 'Verifikasi Kuota (Staf Kepegawaian)',
  PENDING_ATASAN = 'Telaah Atasan Langsung',
  PENDING_DRAFTING = 'Drafting Surat (Staf Kepegawaian)',
  PENDING_KASUBBAG = 'Paraf Kasubbag TU',
  PENDING_KAKAN = 'Tanda Tangan Kepala Kantor',
  DISETUJUI = 'Disetujui & Diarsipkan',
  DITOLAK = 'Ditolak',
}

export interface Pegawai {
  nip: string;
  nama: string;
  jabatan: string;
  seksi: Seksi | 'Kepala Kantor' | 'Kepegawaian';
  golongan: string;
  masaKerja: string;
  kuota2024: number; // Sisa tahun lalu N-2
  kuota2025: number; // Sisa tahun lalu N-1
  kuota2026: number; // Tahun berjalan N
  role: Role;
  roleDetail?: string; // e.g. "Kasi Bimas Islam"
  password?: string;
}

export interface LeaveStepHistory {
  step: LeaveStatus;
  actor: string;
  timestamp: string;
  comment?: string;
  approved: boolean;
}

export interface CutiForm {
  id: string;
  nomorSurat: string; // Format e.g. B-124/Kk.21.06/KP.01.1/05/2026
  nip: string;
  nama: string;
  jabatan: string;
  seksi: string;
  golongan: string;
  masaKerja: string;
  jenisCuti: JenisCuti;
  alasanCuti: string;
  tanggalMulai: string;
  tanggalSelesai: string;
  alamatCuti: string;
  nomorKontak: string;
  lampiranName?: string;
  lampiranData?: string; // base64 or temporary preview
  status: LeaveStatus;
  atasanNip: string; // NIP Atasan Langsung chosen
  catatanKepegawaian?: string;
  catatanAtasan?: string;
  catatanKasubbag?: string;
  catatanKakan?: string;
  tanggalPengajuan: string;
  parafAtasan?: boolean;
  parafKasubbag?: boolean;
  tteKakan?: boolean;
  flowHistory: LeaveStepHistory[];
  totalHari: number;
  srikandiForwarded?: boolean;
  srikandiSignedPdfName?: string;
  srikandiSignedPdfData?: string;
  srikandiSignedAt?: string;
}

export interface CutiBersama {
  id: string;
  deskripsi: string;
  tanggal: string;
  jumlahHari: number;
}

export interface SystemLog {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  nip: string;
  detail: string;
}
