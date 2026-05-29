/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CutiBersama } from './types';

/**
 * Calculates working days between two dates, excluding weekends (Saturday, Sunday)
 * and deductable collective leaves (Cuti Bersama).
 */
export function calculateWorkingDays(
  startDateStr: string,
  endDateStr: string,
  cutiBersamaList: CutiBersama[]
): number {
  if (!startDateStr || !endDateStr) return 0;
  
  const start = new Date(startDateStr);
  const end = new Date(endDateStr);
  
  if (isNaN(start.getTime()) || isNaN(end.getTime())) return 0;
  if (start > end) return 0;
  
  let count = 0;
  const current = new Date(start);
  
  while (current <= end) {
    const dayOfWeek = current.getDay();
    // 0 = Sunday, 6 = Saturday
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    
    if (!isWeekend) {
      // Check if this date matches any collective leave
      const currentIso = current.toISOString().split('T')[0];
      const isCutiBersama = cutiBersamaList.some((cb) => cb.tanggal === currentIso);
      
      if (!isCutiBersama) {
        count++;
      }
    }
    current.setDate(current.getDate() + 1);
  }
  
  return count;
}

/**
 * Formats ISO date to Indonesian standard date format.
 * Example: '2026-05-25' -> '25 Mei 2026'
 */
export function formatIndoDate(dateStr: string): string {
  if (!dateStr) return '-';
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;
  
  const months = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

/**
 * Formats ISO timestamp to short Indo format.
 * Example: '2026-05-25T00:51:32Z' -> '25 Mei 2026 08:51'
 */
export function formatIndoTimestamp(timestampStr: string): string {
  if (!timestampStr) return '-';
  const date = new Date(timestampStr);
  if (isNaN(date.getTime())) return timestampStr;
  
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
    'Jul', 'Agt', 'Sep', 'Okt', 'Nov', 'Des'
  ];
  
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()} pkl ${hours}:${minutes}`;
}

/**
 * Helper to generate CSV and trigger the browser download for leave reports.
 */
export function exportToCSV(data: any[], filename = 'rekapitulasi_cuti.csv') {
  if (!data || !data.length) return;
  
  const headers = [
    'No. Surat',
    'NIP Pegawai',
    'Nama Pegawai',
    'Seksi',
    'Jenis Cuti',
    'Alasan Cuti',
    'Tanggal Mulai',
    'Tanggal Selesai',
    'Durasi (Hari)',
    'Status Alur',
    'Tanggal Pengajuan'
  ];
  
  const rows = data.map((item, index) => [
    item.nomorSurat || 'Belum Diterbitkan',
    `="${item.nip}"`, // forces Excel to treat NIP as a string to avoid scientific notation
    item.nama,
    item.seksi,
    item.jenisCuti,
    item.alasanCuti.replace(/"/g, '""'), // Escape double quotes
    item.tanggalMulai,
    item.tanggalSelesai,
    item.totalHari,
    item.status,
    item.tanggalPengajuan.split('T')[0]
  ]);
  
  const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' // include BOM for excel unicode support
    + [headers.join(','), ...rows.map(e => e.map(val => `"${val}"`).join(','))].join('\n');
    
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
