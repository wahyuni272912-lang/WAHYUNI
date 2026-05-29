/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const DATABASE_BLUEPRINT = {
  title: 'Skema Database PostgreSQL / MySQL - Sistem Informasi Cuti Kemenag Gowa',
  tables: [
    {
      name: 'tb_pegawai',
      description: 'Menyimpan data identitas, jabatan, seksi, golongan, dan sisa kuota cuti PNS/ASN.',
      sql: `CREATE TABLE tb_pegawai (
  nip VARCHAR(18) PRIMARY KEY, -- NIP ASN (18 Karakter)
  nama VARCHAR(150) NOT NULL,
  password VARCHAR(255) NOT NULL, -- Di-hash menggunakan bcrypt
  jabatan VARCHAR(100) NOT NULL,
  seksi VARCHAR(100) NOT NULL, -- Tata Usaha, Bimas Islam, PD Pontren, dll.
  golongan VARCHAR(10) NOT NULL, -- Pembina IV/a, Penata III/c, dll.
  masa_kerja VARCHAR(50) NOT NULL, -- e.g. "12 Tahun 4 Bulan"
  kuota_n_minus_2 INT DEFAULT 0, -- Sisa cuti tahun 2024
  kuota_n_minus_1 INT DEFAULT 0, -- Sisa cuti tahun 2025
  kuota_n INT DEFAULT 12,        -- Kuota berjalan tahun 2026 (utama)
  role VARCHAR(50) NOT NULL,     -- 'ASN', 'ATASAN', 'KEPEGAWAIAN', 'KANTOR_HEAD'
  role_detail VARCHAR(100) NULL, -- e.g. "Kepala Seksi Bimas Islam"
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);`
    },
    {
      name: 'tb_cuti_pengajuan',
      description: 'Menyimpan detail formulir digital pengajuan cuti beserta status alur persetujuan.',
      sql: `CREATE TABLE tb_cuti_pengajuan (
  id VARCHAR(50) PRIMARY KEY, -- ID UUID
  nomor_surat VARCHAR(100) UNIQUE NULL, -- Format MORA: B-124/Kk.21.06/KP.01.1/05/2026
  nip VARCHAR(18) NOT NULL,
  jenis_cuti VARCHAR(10) NOT NULL, -- CT-1 s/d CT-6
  alasan_cuti TEXT NOT NULL,
  tanggal_mulai DATE NOT NULL,
  tanggal_selesai DATE NOT NULL,
  total_hari INT NOT NULL,
  alamat_cuti TEXT NOT NULL,
  nomor_kontak VARCHAR(20) NOT NULL,
  lampiran_name VARCHAR(255) NULL,
  lampiran_data TEXT NULL, -- Path file atau BLOB Base64
  status VARCHAR(50) NOT NULL, -- DRAFT, PENDING_VERIFIKASI, PENDING_ATASAN, dll.
  atasan_nip VARCHAR(18) NOT NULL, -- NIP Atasan Langsung penelaah
  catatan_kepegawaian TEXT NULL,
  catatan_atasan TEXT NULL,
  catatan_kasubbag TEXT NULL,
  catatan_kakan TEXT NULL,
  paraf_atasan BOOLEAN DEFAULT FALSE,
  paraf_kasubbag BOOLEAN DEFAULT FALSE,
  tte_kakan BOOLEAN DEFAULT FALSE,
  tanggal_pengajuan TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_cuti_pegawai FOREIGN KEY (nip) REFERENCES tb_pegawai(nip),
  CONSTRAINT fk_cuti_atasan FOREIGN KEY (atasan_nip) REFERENCES tb_pegawai(nip)
);`
    },
    {
      name: 'tb_cuti_bersama',
      description: 'Menyimpan data cuti bersama nasional yang secara otomatis memotong kuota tahun berjalan.',
      sql: `CREATE TABLE tb_cuti_bersama (
  id VARCHAR(50) PRIMARY KEY,
  deskripsi VARCHAR(255) NOT NULL,
  tanggal DATE NOT NULL,
  jumlah_hari INT NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`
    },
    {
      name: 'tb_approval_log',
      description: 'Log audit internal untuk tracking detil siapa melakukan apa dan kapan pada tiap surat pengajuan.',
      sql: `CREATE TABLE tb_approval_log (
  id SERIAL PRIMARY KEY,
  cuti_id VARCHAR(50) NOT NULL,
  actor_nip VARCHAR(18) NOT NULL,
  actor_nama VARCHAR(150) NOT NULL,
  action_step VARCHAR(50) NOT NULL, -- VERIFIKASI, TELAAH, PARAF, TTE
  is_approved BOOLEAN NOT NULL,
  comment TEXT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_log_cuti FOREIGN KEY (cuti_id) REFERENCES tb_cuti_pengajuan(id) ON DELETE CASCADE
);`
    },
    {
      name: 'tb_system_log',
      description: 'Log audit umum aktivitas sistem demi akuntabilitas (keamanan akses).',
      sql: `CREATE TABLE tb_system_log (
  id VARCHAR(50) PRIMARY KEY,
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  actor VARCHAR(150) NOT NULL,
  nip VARCHAR(18) NOT NULL,
  action VARCHAR(255) NOT NULL,
  detail TEXT NOT NULL
);`
    }
  ],
  architecture: {
    description: 'Sistem Informasi Cuti ini dibangun menggunakan arsitektur modern berlandaskan keselarasan SOP dan keamanan regulasi.',
    components: [
      {
        title: '1. Frontend Layer',
        tech: 'React 19, TypeScript, Tailwind CSS, Lucide Icons, Framer Motion',
        detail: 'Rancangan Single Page Application yang memberikan feedback instan tanpa reload browser, menjamin UX super halus bagi ASN maupun pimpinan.'
      },
      {
        title: '2. Backend Logic Representation (Express & Node)',
        tech: 'Express.js, TS-Node / TSX, esbuild',
        detail: 'Mengelola validasi bisnis rule (misal: otomatisasi audit histori 3 tahun sisa cuti, pemotong otomatis cuti bersama, verifikasi kelayakan kuota sebelum diteruskan ke atasan langsung).'
      },
      {
        title: '3. Security & Validation Engine',
        tech: 'Bcrypt Hash, BKN Compliance Rules No. 24/2017',
        detail: 'Enkripsi password NIP lokal, penguncian progress workflow strictly sesuai tata urutan (User -> Verifikator Kepegawaian -> Atasan Langsung -> Drafting Kepegawaian -> Kasubbag TU -> Kepala Kantor).'
      },
      {
        title: '4. Output Document Service',
        tech: 'Dynamic Print Out & PDF Generator (Format MORA.11.06 Gowa)',
        detail: 'Hasilkan dokumen siap cetak yang menyertakan Penomoran Surat Dinamis, Tanda Tangan Elektronik terverifikasi simulatif, dan QR Code legalitas.'
      }
    ]
  }
};
