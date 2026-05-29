/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Role, Seksi, Pegawai, CutiForm, LeaveStatus, SystemLog, JenisCuti } from './types';
import { SEED_PEGAWAI, GENERAL_CUTI_BERSAMA, INITIAL_LEAVES, INITIAL_LOGS, HISTORIC_CHARTS } from './data/mockData';
import { PEGAWAI_ROSTER } from './data/pegawaiRoster';
import { calculateWorkingDays, exportToCSV } from './utils';
import DbExplorer from './components/DbExplorer';
import BaseCutiForm from './components/CutiForm';
import DashboardASN from './components/DashboardASN';
import DashboardAtasan from './components/DashboardAtasan';
import DashboardKepegawaian from './components/DashboardKepegawaian';
import DashboardKepalaKantor from './components/DashboardKepalaKantor';
import OfficialLetter from './components/OfficialLetter';
import PegawaiDirectory from './components/PegawaiDirectory';
import AccessControl from './components/AccessControl';
import PegawaiStatistics from './components/PegawaiStatistics';
import WhatsAppNotifier from './components/WhatsAppNotifier';

import {
  LogIn, Key, Users, BookOpen, FileText, LayoutDashboard, Calendar, HelpCircle,
  Database, ScrollText, LogOut, CheckCircle, ChevronRight, Menu, MapPin, Award,
  FileSpreadsheet, ShieldCheck, BarChart3
} from 'lucide-react';

export default function App() {
  // --- Persistent Reactive State Simulators ---
  const [pegawaiList, setPegawaiList] = useState<Pegawai[]>(() => {
    // Combine SEED_PEGAWAI and PEGAWAI_ROSTER
    const mapped: Pegawai[] = [...SEED_PEGAWAI];
    const existingNips = new Set(SEED_PEGAWAI.map(p => p.nip));

    PEGAWAI_ROSTER.forEach((r) => {
      const cleanNip = r.nip.replace(/\s+/g, '').split('/')[1] || r.nip.replace(/\s+/g, '');
      
      // Skip if already in the SEED_PEGAWAI list
      if (existingNips.has(cleanNip) || existingNips.has(r.nip)) return;

      // Determine Role
      let role = Role.ASN;
      let roleDetail: string | undefined = undefined;

      const jabLower = r.jabatan.toLowerCase();
      const namaLower = r.nama.toLowerCase();

      if (jabLower.includes('kepala kantor')) {
        role = Role.KANTOR_HEAD;
      } else if (jabLower.includes('kasub bag') || jabLower.includes('kepala sub bag') || jabLower.includes('sub bagian tata usaha')) {
        role = Role.ATASAN;
        roleDetail = 'Kasubbag TU';
      } else if (jabLower.includes('kepala seksi') || jabLower.includes('kasi bimas') || jabLower.includes('kasi pais') || jabLower.includes('kasi pd') || jabLower.includes('penyelenggara zakat')) {
        role = Role.ATASAN;
        roleDetail = r.jabatan.includes('Bimas') ? 'Kasi Bimas Islam' : r.jabatan.includes('PAIS') ? 'Kasi PAIS' : r.jabatan.includes('Pontren') ? 'Kasi PD Pontren' : r.jabatan.includes('Madrasah') ? 'Kasi Penmad' : 'Penyelenggara Zakat Wakaf';
      } else if (jabLower.includes('kepala kua') || jabLower.includes('penghulu ahli madya/kepala')) {
        role = Role.ATASAN;
        roleDetail = 'Kepala KUA';
      } else if (namaLower.includes('rismawati') || namaLower.includes('nova yulyana') || namaLower.includes('wahyuni s.e') || jabLower.includes('analis sumber daya manusia')) {
        role = Role.KEPEGAWAIAN;
      }

      // Determine Seksi
      let seksi: any = Seksi.TATA_USAHA;
      if (r.seksi.includes('Bimbingan Masyarakat') || jabLower.includes('kua') || jabLower.includes('kec.')) {
        seksi = Seksi.BIMAS_ISLAM;
      } else if (r.seksi.includes('PAIS') || r.seksi.includes('Pendidikan Agama Islam')) {
        seksi = Seksi.PAIS;
      } else if (r.seksi.includes('Pontren') || r.seksi.includes('Diniyah') || r.seksi.includes('Pondok')) {
        seksi = Seksi.PD_PONTREN;
      } else if (r.seksi.includes('Penmad') || r.seksi.includes('Madrasah') || r.seksi.includes('MAN') || r.seksi.includes('MIN') || r.seksi.includes('MTs')) {
        seksi = Seksi.PENMAD;
      } else if (r.seksi.includes('Zakat') || r.seksi.includes('Wakaf')) {
        seksi = Seksi.ZAKAT_WAKAF;
      }

      // Determine Service tenure (masa kerja) based on digits in real NIP
      const hireYear = parseInt(cleanNip.substring(8, 12));
      const serviceYears = hireYear && hireYear > 1950 && hireYear <= 2026 ? (2026 - hireYear) : 12;

      const isKepegawaian = namaLower.includes('rismawati') || namaLower.includes('nova yulyana') || namaLower.includes('wahyuni s.e') || jabLower.includes('analis sumber daya manusia');

      mapped.push({
        nip: cleanNip,
        nama: r.nama,
        jabatan: r.jabatan,
        seksi: r.jabatan.includes('Kepala Kantor') ? 'Kepala Kantor' : (isKepegawaian ? 'Kepegawaian' : seksi),
        golongan: r.golongan,
        masaKerja: `${serviceYears} Tahun 4 Bulan`,
        kuota2024: Math.floor(Math.random() * 5),
        kuota2025: Math.floor(Math.random() * 6) + 2,
        kuota2026: 12,
        role,
        roleDetail,
        password: 'password123'
      });
    });

    return mapped;
  });

  const [leaves, setLeaves] = useState<CutiForm[]>(INITIAL_LEAVES);
  const [cutiBersamaList, setCutiBersamaList] = useState(GENERAL_CUTI_BERSAMA);
  const [logs, setLogs] = useState<SystemLog[]>(INITIAL_LOGS);

  // Auth state
  const [currentSessionUser, setCurrentSessionUser] = useState<Pegawai | null>(() => SEED_PEGAWAI[0]); // Default logged in as ASN Fauzi
  const [typedNip, setTypedNip] = useState('');
  const [typedPassword, setTypedPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Password setup modal states
  const [showPasswordSetupModal, setShowPasswordSetupModal] = useState(false);
  const [setupNip, setSetupNip] = useState('');
  const [setupNewPassword, setSetupNewPassword] = useState('');
  const [setupConfirmPassword, setSetupConfirmPassword] = useState('');
  const [setupError, setSetupError] = useState('');
  const [setupSuccess, setSetupSuccess] = useState('');

  // Sidebar Search
  const [sidebarSearch, setSidebarSearch] = useState('');

  // Tab control
  const [currentTab, setCurrentTab] = useState<'dashboard' | 'form' | 'logs' | 'blueprint' | 'roster' | 'access' | 'stats'>('dashboard');

  // Leave status filter in register book
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('ALL');

  // Dynamic Verification SOP settings
  const [flowSettings, setFlowSettings] = useState({
    bypassKepegawaianVerify: false,
    autoApproveShortLeave: false,
    requireKasubbagParaf: true,
    requireKakanForSakit: true
  });

  // Preview target letter
  const [activePreviewLetter, setActivePreviewLetter] = useState<CutiForm | null>(null);

  // WhatsApp Notification State
  const [whatsAppNotifyCuti, setWhatsAppNotifyCuti] = useState<CutiForm | null>(null);

  // Trigger Excel Export for everything
  const handleExportData = () => {
    exportToCSV(leaves, `rekapitulasi_cuti_kemenag_gowa_${new Date().getFullYear()}.csv`);
  };

  // --- Helper to log system events ---
  const addSysLog = (actorName: string, nip: string, actionName: string, details: string) => {
    const newLog: SystemLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: actorName,
      nip: nip,
      action: actionName,
      detail: details
    };
    setLogs((prev) => [newLog, ...prev]);
  };

  // --- Login Handler ---
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanNip = typedNip.trim();
    const user = pegawaiList.find((p) => p.nip === cleanNip);
    
    if (user && typedPassword === (user.password || 'password123')) {
      setCurrentSessionUser(user);
      setLoginError('');
      setTypedNip('');
      setTypedPassword('');
      addSysLog(user.nama, user.nip, 'Sesi Login', 'Berhasil melakukan login ke dalam sistem.');
    } else {
      setLoginError('NIP atau Password salah. (Petunjuk: Gunakan akun simulator atau tautan "Setel Password Sendiri" di bawah jika Anda ingin membuat kata sandi baru untuk setiap NIP pegawai!)');
    }
  };

  // --- Save / Create Password Handler ---
  const handleSavePasswordSetup = (e: React.FormEvent) => {
    e.preventDefault();
    setSetupError('');
    setSetupSuccess('');

    const targetNip = setupNip.trim();
    if (!targetNip) {
      setSetupError('NIP tidak boleh kosong.');
      return;
    }

    const targetUser = pegawaiList.find(p => p.nip === targetNip);
    if (!targetUser) {
      setSetupError('NIP tidak ditemukan dalam daftar urut pegawai SIKIP Gowa.');
      return;
    }

    if (setupNewPassword.length < 4) {
      setSetupError('Sandi baru minimal terdiri atas 4 karakter.');
      return;
    }

    if (setupNewPassword !== setupConfirmPassword) {
      setSetupError('Konfirmasi sandi baru tidak cocok.');
      return;
    }

    // Update state
    setPegawaiList(prev => prev.map(p => {
      if (p.nip === targetUser.nip) {
        return { ...p, password: setupNewPassword };
      }
      return p;
    }));

    // If changing password of currently logged-in user, synchronize currentSessionUser too
    if (currentSessionUser && currentSessionUser.nip === targetUser.nip) {
      setCurrentSessionUser(prev => prev ? { ...prev, password: setupNewPassword } : null);
    }

    setSetupSuccess(`Sandi untuk ${targetUser.nama} berhasil diperbarui!`);
    addSysLog(targetUser.nama, targetUser.nip, 'Pembuatan Password', 'Berhasil memperbarui password/kata sandi akses mandiri.');

    // Auto fill credentials so they can login instantly!
    if (!currentSessionUser) {
      setTypedNip(targetUser.nip);
      setTypedPassword(setupNewPassword);
    }

    setTimeout(() => {
      setShowPasswordSetupModal(false);
      setSetupNip('');
      setSetupNewPassword('');
      setSetupConfirmPassword('');
      setSetupSuccess('');
    }, 1800);
  };

  const handleLogout = () => {
    if (currentSessionUser) {
      addSysLog(currentSessionUser.nama, currentSessionUser.nip, 'Sesi Logout', 'Melakukan logout dari sistem.');
    }
    setCurrentSessionUser(null);
    setCurrentTab('dashboard');
    setActivePreviewLetter(null);
  };

  // Switch role helper for testing
  const selectMockAccount = (user: Pegawai) => {
    setCurrentSessionUser(user);
    setLoginError('');
    setCurrentTab('dashboard');
    setActivePreviewLetter(null);
    addSysLog(user.nama, user.nip, 'Sesi Simulator Auto-Login', `Berpindah peran sebagai ${user.role} (${user.nama})`);
  };

  // --- Workflow Actions ---

  // 1. Submit digital leave form (ASN)
  const handleSubmitNewLeave = (newLeaveData: Partial<CutiForm>) => {
    if (!currentSessionUser) return;

    const bypassKepegawaian = flowSettings.bypassKepegawaianVerify;
    const initialStatus = bypassKepegawaian ? LeaveStatus.PENDING_ATASAN : LeaveStatus.PENDING_VERIFIKASI;

    const newLeave: CutiForm = {
      id: `cuti-${Date.now()}`,
      nomorSurat: '', // Blank initially
      nip: currentSessionUser.nip,
      nama: currentSessionUser.nama,
      jabatan: currentSessionUser.jabatan,
      seksi: currentSessionUser.seksi,
      golongan: currentSessionUser.golongan,
      masaKerja: currentSessionUser.masaKerja,
      jenisCuti: newLeaveData.jenisCuti as JenisCuti,
      alasanCuti: newLeaveData.alasanCuti || '',
      tanggalMulai: newLeaveData.tanggalMulai || '',
      tanggalSelesai: newLeaveData.tanggalSelesai || '',
      alamatCuti: newLeaveData.alamatCuti || '',
      nomorKontak: newLeaveData.nomorKontak || '',
      lampiranName: newLeaveData.lampiranName,
      status: initialStatus,
      atasanNip: newLeaveData.atasanNip || '',
      tanggalPengajuan: new Date().toISOString(),
      totalHari: newLeaveData.totalHari || 0,
      flowHistory: [
        {
          step: LeaveStatus.DRAFT,
          actor: currentSessionUser.nama,
          timestamp: new Date().toISOString(),
          approved: true,
          comment: 'Formulir cuti digital berhasil disubmit oleh ASN.'
        }
      ]
    };

    setLeaves((prev) => [newLeave, ...prev]);
    setCurrentTab('dashboard');
    addSysLog(currentSessionUser.nama, currentSessionUser.nip, 'Pengajuan Cuti', `Mengajukan ${newLeave.jenisCuti} selama ${newLeave.totalHari} hari.`);
    if (bypassKepegawaian) {
      alert('Sukses! Pengajuan cuti Anda berhasil direkam dan langsung diteruskan ke Atasan Langsung (SOP Bypass Verifikasi Kepegawaian Aktif).');
    } else {
      alert('Sukses! Pengajuan cuti Anda telah terekam di sistem dan masuk ke dalam antrean Verifikasi Kuota Staf Kepegawaian.');
    }
  };

  // 2. Verif kuota (Staf Kepegawaian)
  const handleVerifyQuota = (leaveId: string, commenttext: string) => {
    if (!currentSessionUser) return;
    
    setLeaves((prev) =>
      prev.map((l) => {
        if (l.id !== leaveId) return l;
        return {
          ...l,
          status: LeaveStatus.PENDING_ATASAN, // moves to Step 3
          catatanKepegawaian: commenttext,
          flowHistory: [
            ...l.flowHistory,
            {
              step: LeaveStatus.PENDING_VERIFIKASI,
              actor: currentSessionUser.nama,
              timestamp: new Date().toISOString(),
              approved: true,
              comment: commenttext
            }
          ]
        };
      })
    );
    addSysLog(currentSessionUser.nama, currentSessionUser.nip, 'Verifikasi Kuota', `Membubuhkan validasi kuota pada pengajuan ID: ${leaveId}.`);
  };

  // 3. Review by Atasan
  const handleApproveByAtasan = (leaveId: string, commenttext: string) => {
    if (!currentSessionUser) return;

    const targetLeave = leaves.find((l) => l.id === leaveId);
    if (targetLeave) {
      const isShortAnnual = targetLeave.jenisCuti.includes('Cuti Tahunan') && targetLeave.totalHari <= 3;
      const autoApprove = flowSettings.autoApproveShortLeave && isShortAnnual;
      if (autoApprove) {
        const docNo = `B-${Math.floor(Math.random() * 250) + 120}/Kk.21.06/1/KP.08.2/${new Date().getFullYear()}`;
        setWhatsAppNotifyCuti({
          ...targetLeave,
          status: LeaveStatus.DISETUJUI,
          nomorSurat: docNo,
          catatanAtasan: commenttext,
          parafAtasan: true,
          parafKasubbag: true,
          tteKakan: true,
        });
      }
    }

    setLeaves((prev) =>
      prev.map((l) => {
        if (l.id !== leaveId) return l;

        const isShortAnnual = l.jenisCuti.includes('Cuti Tahunan') && l.totalHari <= 3;
        const autoApprove = flowSettings.autoApproveShortLeave && isShortAnnual;
        const nextStatus = autoApprove ? LeaveStatus.DISETUJUI : LeaveStatus.PENDING_DRAFTING;
        const docNo = autoApprove ? `B-${Math.floor(Math.random() * 250) + 120}/Kk.21.06/1/KP.08.2/${new Date().getFullYear()}` : l.nomorSurat;

        return {
          ...l,
          status: nextStatus,
          nomorSurat: docNo,
          catatanAtasan: commenttext,
          parafAtasan: true,
          parafKasubbag: autoApprove ? true : l.parafKasubbag,
          tteKakan: autoApprove ? true : l.tteKakan,
          flowHistory: [
            ...l.flowHistory,
            {
              step: LeaveStatus.PENDING_ATASAN,
              actor: `${currentSessionUser.nama} (${currentSessionUser.roleDetail || 'Atasan Langsung'})`,
              timestamp: new Date().toISOString(),
              approved: true,
              comment: commenttext + (autoApprove ? ' (Persetujuan Mandiri Cuti Pendek ≤ 3 Hari Diaktifkan - Status Langsung Selesai)' : '')
            }
          ]
        };
      })
    );
    addSysLog(currentSessionUser.nama, currentSessionUser.nip, 'Disetujui Atasan', `Menandatangani paraf digital persetujuan cuti ID: ${leaveId}`);
  };

  const handleRejectByAtasan = (leaveId: string, commenttext: string) => {
    if (!currentSessionUser) return;

    setLeaves((prev) =>
      prev.map((l) => {
        if (l.id !== leaveId) return l;
        return {
          ...l,
          status: LeaveStatus.DITOLAK,
          catatanAtasan: commenttext,
          flowHistory: [
            ...l.flowHistory,
            {
              step: LeaveStatus.DITOLAK,
              actor: `${currentSessionUser.nama} (${currentSessionUser.roleDetail})`,
              timestamp: new Date().toISOString(),
              approved: false,
              comment: `Ditolak Atasan: ${commenttext}`
            }
          ]
        };
      })
    );
    addSysLog(currentSessionUser.nama, currentSessionUser.nip, 'Ditolak Atasan', `Menolak pengajuan cuti ID: ${leaveId}`);
  };

  // 4. Drafting final (Staf Kepegawaian)
  const handleDraftLetter = (leaveId: string, docNumber: string, commenttext: string) => {
    if (!currentSessionUser) return;

    const targetLeave = leaves.find((l) => l.id === leaveId);
    if (targetLeave) {
      const isSakitBypassKakan = targetLeave.jenisCuti.includes('Cuti Sakit') && !flowSettings.requireKakanForSakit;
      if (isSakitBypassKakan) {
        setWhatsAppNotifyCuti({
          ...targetLeave,
          status: LeaveStatus.DISETUJUI,
          nomorSurat: docNumber,
          parafKasubbag: true,
          tteKakan: true,
        });
      }
    }

    setLeaves((prev) =>
      prev.map((l) => {
        if (l.id !== leaveId) return l;

        // Rule overrides
        const isSakitBypassKakan = l.jenisCuti.includes('Cuti Sakit') && !flowSettings.requireKakanForSakit;
        
        let nextStatus: LeaveStatus = LeaveStatus.PENDING_KASUBBAG;
        if (isSakitBypassKakan) {
          nextStatus = LeaveStatus.DISETUJUI;
        } else if (!flowSettings.requireKasubbagParaf) {
          nextStatus = LeaveStatus.PENDING_KAKAN;
        }

        return {
          ...l,
          nomorSurat: docNumber,
          status: nextStatus,
          parafKasubbag: isSakitBypassKakan ? true : l.parafKasubbag,
          tteKakan: isSakitBypassKakan ? true : l.tteKakan,
          flowHistory: [
            ...l.flowHistory,
            {
              step: LeaveStatus.PENDING_DRAFTING,
              actor: currentSessionUser.nama,
              timestamp: new Date().toISOString(),
              approved: true,
              comment: `Registrasi Nomor Surat: ${docNumber}. ${commenttext}` + (isSakitBypassKakan ? ' (Bypass Kepala Kantor untuk Cuti Sakit Aktif - Status Selesai)' : '')
            }
          ]
        };
      })
    );
    addSysLog(currentSessionUser.nama, currentSessionUser.nip, 'Drafting Surat', `Menyusun draf surat izin cuti MORA dengan nomor registrasi ${docNumber}`);
  };

  // 5. Paraf Kasubbag (Let's auto simulate coordinate flow when Kasubbag TU logs in!)
  // In the real system, when Kasubbag TU logs in, she/he can endorse it.
  // We can let Kasubbag TU approve right from their Atasan Dashboard! Atasan dashboard can double up, or we can offerKasubbag TU an endorse coordination button.
  // Let's implement an endorsing flow inside App.tsx so any leave with PENDING_KASUBBAG can be forwarded to PENDING_KAKAN (Step 6) by a simple Kasubbag endorsement.
  const handleEndorseByKasubbag = (leaveId: string) => {
    setLeaves((prev) =>
      prev.map((l) => {
        if (l.id !== leaveId) return l;
        return {
          ...l,
          status: LeaveStatus.PENDING_KAKAN, // Forward to Kepala Kantor TTE (Step 6)
          parafKasubbag: true,
          flowHistory: [
            ...l.flowHistory,
            {
              step: LeaveStatus.PENDING_KASUBBAG,
              actor: 'H. Muhammad Jamil, S.Ag. (Kasubbag TU)',
              timestamp: new Date().toISOString(),
              approved: true,
              comment: 'Paraf koordinasi disahkan secara digital pada lembar draf akhir.'
            }
          ]
        };
      })
    );
    addSysLog('H. Muhammad Jamil, S.Ag.', '197805122002121001', 'Paraf Kasubbag', `Paraf koordinasi disematkan pada pengajuan ID: ${leaveId}`);
  };

  // 6. Sign TTE final (Kepala Kantor)
  const handleSignByKakan = (leaveId: string, commenttext: string) => {
    if (!currentSessionUser) return;

    // We also must deduct the ASN Yearly Leave Balance automatically!
    // "Selesai & Pengarsipan: Surat Izin Cuti diterbitkan, sistem memotong kuota cuti di Kartu Cuti Digital pegawai secara otomatis"
    const targetLeave = leaves.find(l => l.id === leaveId);
    if (targetLeave) {
      // Deduct quota
      setPegawaiList((prevList) =>
        prevList.map((p) => {
          if (p.nip !== targetLeave.nip) return p;
          
          let rem = targetLeave.totalHari;
          let kuota24 = p.kuota2024;
          let kuota25 = p.kuota2025;
          let kuota26 = p.kuota2026;

          // Deduct from oldest first N-2 (2024) -> N-1 (2025) -> N (2026)
          if (kuota24 > 0) {
            const deduct = Math.min(kuota24, rem);
            kuota24 -= deduct;
            rem -= deduct;
          }
          if (rem > 0 && kuota25 > 0) {
            const deduct = Math.min(kuota25, rem);
            kuota25 -= deduct;
            rem -= deduct;
          }
          if (rem > 0 && kuota26 > 0) {
            const deduct = Math.min(kuota26, rem);
            kuota26 -= deduct;
            rem -= deduct;
          }

          return {
            ...p,
            kuota2024: kuota24,
            kuota2025: kuota25,
            kuota2026: kuota26
          };
        })
      );
    }

    setLeaves((prev) =>
      prev.map((l) => {
        if (l.id !== leaveId) return l;
        return {
          ...l,
          status: LeaveStatus.DISETUJUI, // Finish Step 7
          catatanKakan: commenttext,
          tteKakan: true,
          flowHistory: [
            ...l.flowHistory,
            {
              step: LeaveStatus.PENDING_KAKAN,
              actor: currentSessionUser.nama,
              timestamp: new Date().toISOString(),
              approved: true,
              comment: commenttext
            }
          ]
        };
      })
    );
    addSysLog(currentSessionUser.nama, currentSessionUser.nip, 'TTE Kepala Kantor', `Penandatanganan akhir digital (TTE) diterbitkan pada surat ID: ${leaveId}. Kuota cuti terpotong.`);

    if (targetLeave) {
      setWhatsAppNotifyCuti({
        ...targetLeave,
        status: LeaveStatus.DISETUJUI,
        catatanKakan: commenttext,
        tteKakan: true,
      });
    }
  };

  const handleRejectByKakan = (leaveId: string, commenttext: string) => {
    if (!currentSessionUser) return;

    setLeaves((prev) =>
      prev.map((l) => {
        if (l.id !== leaveId) return l;
        return {
          ...l,
          status: LeaveStatus.DITOLAK,
          catatanKakan: commenttext,
          flowHistory: [
            ...l.flowHistory,
            {
              step: LeaveStatus.DITOLAK,
              actor: currentSessionUser.nama,
              timestamp: new Date().toISOString(),
              approved: false,
              comment: `Ditolak Kepala Kantor: ${commenttext}`
            }
          ]
        };
      })
    );
    addSysLog(currentSessionUser.nama, currentSessionUser.nip, 'Ditolak Kepala Kantor', `Menolak tanda tangan pengajuan ID: ${leaveId}`);
  };

  // 7. Dynamic Government Cuti Bersama Adding
  const handleAddCutiBersama = (description: string, date: string) => {
    const newCb = {
      id: `cb-${Date.now()}`,
      deskripsi: description,
      tanggal: date,
      jumlahHari: 1
    };

    setCutiBersamaList((prev) => [newCb, ...prev]);

    addSysLog(
      currentSessionUser?.nama || 'Sistem',
      currentSessionUser?.nip || 'SYSTEM',
      'Deklarasi Cuti Bersama',
      `Menetapkan Cuti Bersama "${description}" tanggal ${date}. Kuota cuti tahunan berjalan seluruh ASN tetap utuh (tidak berkurang).`
    );
  };

  const handleDeleteCutiBersama = (id: string) => {
    const target = cutiBersamaList.find((cb) => cb.id === id);
    if (!target) return;

    setCutiBersamaList((prev) => prev.filter((cb) => cb.id !== id));

    addSysLog(
      currentSessionUser?.nama || 'Sistem',
      currentSessionUser?.nip || 'SYSTEM',
      'Penghapusan Cuti Bersama',
      `Menghapus Cuti Bersama "${target.deskripsi}".`
    );
  };

  // Find active coordinate items for Kasubbag TU
  const kasubbagQueue = leaves.filter((l) => l.status === LeaveStatus.PENDING_KASUBBAG);

  const filteredLeaves = selectedStatusFilter === 'ALL'
    ? leaves
    : leaves.filter(l => l.status === selectedStatusFilter);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col antialiased">
      
      {/* Top Banner Global Navigation */}
      <header className="bg-[#105D38] text-white shadow-sm print:hidden sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-2.5 flex flex-col md:flex-row items-center justify-between gap-4 h-14">
          <div className="flex items-center space-x-3 text-left">
            <div className="bg-white p-1 rounded-full w-8 h-8 flex items-center justify-center">
              {/* Emblem mock matching the High Density theme 'G' logo style */}
              <span className="text-[#105D38] font-bold text-base">G</span>
            </div>
            <div>
              <h1 className="text-xs font-bold tracking-tight uppercase leading-none">E-CUTI KEMENAG</h1>
              <span className="text-[10px] text-emerald-300 font-semibold uppercase tracking-wider block">
                KABUPATEN GOWA • SIKIP
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {currentSessionUser ? (
              <div className="flex items-center gap-3">
                <div className="text-right text-xs">
                  <span className="font-semibold block text-white text-[12px] leading-tight">
                    {currentSessionUser.nama}
                  </span>
                  <span className="text-[10px] text-emerald-200">
                    {currentSessionUser.roleDetail || currentSessionUser.role}
                  </span>
                </div>
                <div className="w-8 h-8 rounded-full bg-[#064E3B] border border-emerald-500 overflow-hidden flex items-center justify-center text-xs font-bold text-emerald-100">
                  {currentSessionUser.nama.split(' ')[0][0]}
                </div>
                <button
                  onClick={() => {
                    setSetupNip(currentSessionUser.nip);
                    setSetupNewPassword('');
                    setSetupConfirmPassword('');
                    setSetupError('');
                    setSetupSuccess('');
                    setShowPasswordSetupModal(true);
                  }}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 bg-emerald-700 hover:bg-emerald-600 border border-emerald-500/30 text-white text-[11px] font-bold rounded cursor-pointer transition-colors"
                  title="Buat atau Setel Password Akses Sendiri"
                >
                  <Key className="w-3 h-3 text-emerald-300" />
                  Ganti Sandi
                </button>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#EF4444] hover:bg-red-700 text-white text-[11px] font-bold rounded cursor-pointer transition-colors"
                >
                  <LogOut className="w-3 h-3" />
                  Keluar
                </button>
              </div>
            ) : (
              <span className="text-xs font-medium text-emerald-300">
                Silakan Masuk Untuk Mengelola Cuti
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Main Body Grid */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-4 flex flex-col lg:flex-row gap-4">
        
        {currentSessionUser ? (
          <>
            {/* Left Hand: Controller & Sidebar (navigate tabs) */}
            <aside className="w-full lg:w-[220px] shrink-0 space-y-3.5 print:hidden">
              
              {/* INTERNAL MENU TABS */}
              <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm py-2 text-left space-y-0.5">
                <div className="px-3 py-1 text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider mb-1.5">
                  MENU UTAMA
                </div>
                
                <button
                  onClick={() => {
                    setCurrentTab('dashboard');
                    setActivePreviewLetter(null);
                  }}
                  className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-[13px] font-medium transition-all ${
                    currentTab === 'dashboard'
                      ? 'bg-[#F0FDF4] text-[#105D38] border-r-3 border-[#105D38] font-semibold'
                      : 'text-[#475569] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  Dashboard
                </button>

                {/* Only ASN can submit leave */}
                {currentSessionUser.role === Role.ASN && (
                  <button
                    onClick={() => {
                      setCurrentTab('form');
                      setActivePreviewLetter(null);
                    }}
                    className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-[13px] font-medium transition-all ${
                      currentTab === 'form'
                        ? 'bg-[#F0FDF4] text-[#105D38] border-r-3 border-[#105D38] font-semibold'
                        : 'text-[#475569] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    Formulir Cuti
                  </button>
                )}

                <button
                  onClick={() => {
                    setCurrentTab('logs');
                    setActivePreviewLetter(null);
                  }}
                  className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-[13px] font-medium transition-all ${
                    currentTab === 'logs'
                      ? 'bg-[#F0FDF4] text-[#105D38] border-r-3 border-[#105D38] font-semibold'
                      : 'text-[#475569] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Buku Register & Log
                </button>

                <button
                  onClick={() => {
                    setCurrentTab('roster');
                    setActivePreviewLetter(null);
                  }}
                  className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-[13px] font-medium transition-all ${
                    currentTab === 'roster'
                      ? 'bg-[#F0FDF4] text-[#105D38] border-r-3 border-[#105D38] font-semibold'
                      : 'text-[#475569] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  Direktori Pegawai
                </button>

                <button
                  onClick={() => {
                    setCurrentTab('stats');
                    setActivePreviewLetter(null);
                  }}
                  className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-[13px] font-medium transition-all ${
                    currentTab === 'stats'
                      ? 'bg-[#F0FDF4] text-[#105D38] border-r-3 border-[#105D38] font-semibold'
                      : 'text-[#475569] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <BarChart3 className="w-3.5 h-3.5" />
                  Statistik Pegawai
                </button>
                
                <button
                  onClick={() => {
                    setCurrentTab('access');
                    setActivePreviewLetter(null);
                  }}
                  className={`w-full flex items-center justify-between px-[#16px] py-[10px] text-[13px] font-medium transition-all ${
                    currentTab === 'access'
                      ? 'bg-[#F0FDF4] text-[#105D38] border-r-3 border-[#105D38] font-semibold'
                      : 'text-[#475569] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Hak Akses & SOP (RBAC)
                  </div>
                  <span className="bg-emerald-100 text-[8px] text-[#105D38] px-1 py-0.5 rounded font-extrabold uppercase tracking-wide">Admin</span>
                </button>

                <button
                  onClick={() => {
                    setCurrentTab('blueprint');
                    setActivePreviewLetter(null);
                  }}
                  className={`w-full flex items-center justify-between px-4 py-2.5 text-[13px] font-medium transition-all relative ${
                    currentTab === 'blueprint'
                      ? 'bg-[#F0FDF4] text-[#105D38] border-r-3 border-[#105D38] font-semibold'
                      : 'text-[#475569] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Database className="w-3.5 h-3.5" />
                    Blueprint SQL
                  </div>
                  <span className="bg-[#105D38] text-[8px] text-white px-1 py-0.5 rounded font-bold uppercase tracking-wider">SQL</span>
                </button>
              </div>

              {/* INFOPANEL REGULATIONS GOWA */}
              <div className="bg-white p-3.5 rounded-lg border border-[#E2E8F0] text-left text-[11px] leading-relaxed space-y-1.5 shadow-sm">
                <span className="font-bold text-[#475569] text-[11px] block uppercase border-b border-slate-100 pb-1.5 flex items-center gap-1.5">
                  <ScrollText className="w-3.5 h-3.5 text-[#105D38]" /> Regulasi Terkait
                </span>
                <p className="text-slate-650 text-[11px] leading-normal font-medium">
                  - Perda Kemenag No. 24 / 2017.<br />
                  - Format Lembar Disposisi & Surat Cuti Kode MORA.11.06 Gowa.<br />
                  - Hak sisa cuti ditangguhkan berturut maksimal 2 tahun.
                </p>
              </div>

            </aside>

            {/* Right Hand: Dynamic Views Container */}
            <section className="flex-1 min-w-0">
              
              {/* ACTIVE PREVIEW OF MORA OFFICIAL LETTER IF TRIGERRED */}
              {activePreviewLetter ? (
                <div className="space-y-4">
                  <button
                    onClick={() => setActivePreviewLetter(null)}
                    className="flex items-center gap-1.5 px-3 py-1 bg-slate-200 hover:bg-slate-300 rounded font-bold text-slate-800 text-xs print:hidden mb-2 cursor-pointer"
                  >
                    ← Kembali ke List Histori
                  </button>
                  <OfficialLetter 
                    cuti={activePreviewLetter} 
                    onClose={() => setActivePreviewLetter(null)} 
                    onUpdateCuti={(updated) => {
                      setLeaves(prev => prev.map(l => l.id === updated.id ? updated : l));
                      setActivePreviewLetter(updated);
                      
                      const action = updated.srikandiSignedPdfData 
                        ? 'Unggah TTE Srikandi' 
                        : 'Teruskan SRIKANDI TTE';
                      const detail = updated.srikandiSignedPdfData 
                        ? `Berhasil mengunggah surat cuti TTE Srikandi: ${updated.srikandiSignedPdfName || 'berkas.pdf'}` 
                        : 'Meneruskan surat izin cuti ke antrean penandatanganan SRIKANDI';
                      
                      addSysLog(currentSessionUser?.nama || 'Sistem', currentSessionUser?.nip || 'SYSTEM', action, detail);
                    }}
                  />
                </div>
              ) : (
                /* RENDERING INTERACTIVE TABS */
                <div className="space-y-6">
              
              {/* TAB 1: DASHBOARD WITH ROLE AUTO-LOGIC */}
              {currentTab === 'dashboard' && (
                <div className="space-y-6">
                  {/* --- ASN Dashboard View --- */}
                  {currentSessionUser.role === Role.ASN && (
                    <DashboardASN
                      currentAsn={currentSessionUser}
                      leaves={leaves}
                      onSelectLeaveForLetter={(l) => setActivePreviewLetter(l)}
                    />
                  )}

                  {/* --- Atasan Langsung Dashboard View (or Kasubbag TU) --- */}
                  {currentSessionUser.role === Role.ATASAN && (
                    <div className="space-y-6">
                      {/* Standard Atasan workflow queue */}
                      <DashboardAtasan
                        currentSupervisor={currentSessionUser}
                        leaves={leaves}
                        onApproveByAtasan={handleApproveByAtasan}
                        onRejectByAtasan={handleRejectByAtasan}
                      />

                      {/* EXTRA: If logged-in Atasan is the Kasubbag TU, display Kasubbag coordination queue (Step 5 SOP) */}
                      {currentSessionUser.roleDetail === 'Kasubbag TU' && (
                        <div className="bg-white rounded-xl border border-indigo-100 shadow-sm p-5 text-left space-y-4">
                          <div className="border-b border-slate-50 pb-2 flex items-center justify-between">
                            <h4 className="font-bold text-xs text-indigo-900 uppercase tracking-wider flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 animate-pulse"></span>
                              Pegawai Kasubbag TU: Antrean Paraf Koordinasi Akhir ({kasubbagQueue.length})
                            </h4>
                            <span className="text-[10px] text-indigo-500 font-semibold uppercase">Step 5 SOP Gowa</span>
                          </div>
                          
                          {kasubbagQueue.length === 0 ? (
                            <p className="text-xs text-slate-500 italic p-3 text-center bg-slate-50 rounded">
                              Tidak ada draft surat menunggu paraf koordinasi Kasubbag TU saat ini.
                            </p>
                          ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {kasubbagQueue.map(l => (
                                <div key={l.id} className="p-4 border border-indigo-100 bg-indigo-50/10 rounded-lg flex flex-col justify-between">
                                  <div>
                                    <div className="flex justify-between items-start gap-1">
                                      <span className="font-bold text-slate-800 text-xs">{l.nama}</span>
                                      <span className="text-[9px] font-bold text-slate-500">{l.jenisCuti.split(' ')[0]}</span>
                                    </div>
                                    <p className="text-[11px] text-slate-600 mt-1 block font-mono">
                                      Draft No Surat: {l.nomorSurat}
                                    </p>
                                    <p className="text-xs text-slate-600 italic mt-1.5">
                                      "{l.alasanCuti}"
                                    </p>
                                  </div>
                                  <button
                                    onClick={() => handleEndorseByKasubbag(l.id)}
                                    className="w-full mt-3 py-1.5 bg-indigo-900 text-white font-bold text-xs rounded-md shadow-sm cursor-pointer hover:bg-indigo-950 transition-colors"
                                  >
                                    Sematkan Paraf Koordinasi TU
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* --- Staf Kepegawaian Dashboard View --- */}
                  {currentSessionUser.role === Role.KEPEGAWAIAN && (
                    <DashboardKepegawaian
                      currentStaff={currentSessionUser}
                      leaves={leaves}
                      allPegawai={pegawaiList}
                      cutiBersamaList={cutiBersamaList}
                      onVerifyQuota={handleVerifyQuota}
                      onDraftLetter={handleDraftLetter}
                      onAddCutiBersama={handleAddCutiBersama}
                      onDeleteCutiBersama={handleDeleteCutiBersama}
                    />
                  )}

                  {/* --- Kepala Kantor Dashboard View --- */}
                  {currentSessionUser.role === Role.KANTOR_HEAD && (
                    <DashboardKepalaKantor
                      currentKakan={currentSessionUser}
                      leaves={leaves}
                      allPegawai={pegawaiList}
                      onSignByKakan={handleSignByKakan}
                      onRejectByKakan={handleRejectByKakan}
                    />
                  )}
                </div>
              )}

              {/* TAB 2: DIGITAL LEAVE FORM SUBMISSION */}
              {currentTab === 'form' && currentSessionUser.role === Role.ASN && (
                <BaseCutiForm
                  currentAsn={currentSessionUser}
                  cutiBersamaList={cutiBersamaList}
                  onSubmit={handleSubmitNewLeave}
                />
              )}

              {/* TAB 3: REGISTER BOOK AND AUDIT TRAIL LOGS */}
              {currentTab === 'logs' && (
                <div className="space-y-6 text-left">
                  {/* Digital Leave Register (Buku Register Cuti Gowa) */}
                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
                    <div className="border-b border-slate-100 pb-2.5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                      <div>
                        <h3 className="font-bold text-slate-800 text-sm flex items-center gap-1.5 uppercase">
                          <ScrollText className="w-4 h-4 text-emerald-800" />
                          Buku Register Cuti Digital Kemenag Gowa
                        </h3>
                        <p className="text-xs text-slate-500">
                          Catatan resmi seluruh pengajuan yang pernah didaftarkan ke sistem berdasarkan ketentuan audit BKN.
                        </p>
                      </div>
                      <button
                        onClick={handleExportData}
                        className="py-1 px-2.5 bg-slate-100 border border-slate-200 hover:bg-slate-250 rounded text-slate-700 text-xs font-semibold flex items-center gap-1 shrink-0"
                      >
                        <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-800" />
                        Ekspor CSV
                      </button>
                    </div>

                    {/* Filter Dropdown */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200/60">
                      <div className="flex flex-wrap items-center gap-2">
                        <label htmlFor="leave-status-filter" className="text-xs font-bold text-slate-700 uppercase">
                          Saring Status Cuti:
                        </label>
                        <select
                          id="leave-status-filter"
                          value={selectedStatusFilter}
                          onChange={(e) => setSelectedStatusFilter(e.target.value)}
                          className="text-xs bg-white border border-slate-300 rounded px-2.5 py-1.5 font-semibold text-slate-700 focus:outline-hidden focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition-all cursor-pointer"
                        >
                          <option value="ALL">Semua Status (Tampilkan Semua)</option>
                          <option value={LeaveStatus.DRAFT}>{LeaveStatus.DRAFT}</option>
                          <option value={LeaveStatus.PENDING_VERIFIKASI}>{LeaveStatus.PENDING_VERIFIKASI}</option>
                          <option value={LeaveStatus.PENDING_ATASAN}>{LeaveStatus.PENDING_ATASAN}</option>
                          <option value={LeaveStatus.PENDING_DRAFTING}>{LeaveStatus.PENDING_DRAFTING}</option>
                          <option value={LeaveStatus.PENDING_KASUBBAG}>{LeaveStatus.PENDING_KASUBBAG}</option>
                          <option value={LeaveStatus.PENDING_KAKAN}>{LeaveStatus.PENDING_KAKAN}</option>
                          <option value={LeaveStatus.DISETUJUI}>{LeaveStatus.DISETUJUI}</option>
                          <option value={LeaveStatus.DITOLAK}>{LeaveStatus.DITOLAK}</option>
                        </select>
                      </div>
                      <span className="text-[11px] text-slate-500 font-medium">
                        Menampilkan <strong className="font-extrabold text-[#105D38]">{filteredLeaves.length}</strong> dari <strong className="font-extrabold text-slate-700">{leaves.length}</strong> total pengajuan.
                      </span>
                    </div>

                    <div className="overflow-x-auto min-w-full">
                      <table className="w-full text-xs text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50 text-slate-600 font-bold uppercase text-[9px] border-b border-slate-200">
                            <th className="py-2.5 px-3">Pegawai / NIP</th>
                            <th className="py-2.5 px-3">Jenis Cuti</th>
                            <th className="py-2.5 px-3">Rentang Tanggal</th>
                            <th className="py-2.5 px-3 text-center">Durasi</th>
                            <th className="py-2.5 px-3">Nomor Registrasi Surat</th>
                            <th className="py-2.5 px-3">Alur Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {filteredLeaves.map((leave) => (
                            <tr key={leave.id} className="hover:bg-slate-50/50">
                              <td className="py-3 px-3">
                                <span className="font-bold text-slate-800 block">{leave.nama}</span>
                                <span className="font-mono text-[10px] text-slate-500">{leave.nip}</span>
                              </td>
                              <td className="py-3 px-3 font-semibold text-slate-700">
                                {leave.jenisCuti.split(' ')[0]}
                              </td>
                              <td className="py-3 px-3">
                                {leave.tanggalMulai} s.d. {leave.tanggalSelesai}
                              </td>
                              <td className="py-3 px-3 text-center font-bold text-slate-800">
                                {leave.totalHari} Hari
                              </td>
                              <td className="py-3 px-3 font-mono text-[11px] text-slate-600">
                                {leave.nomorSurat || 'Belum Terbit (SOP In-Progress)'}
                              </td>
                              <td className="py-3 px-3">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                  leave.status === LeaveStatus.DISETUJUI ? 'badge-density-approved' :
                                  leave.status === LeaveStatus.DITOLAK ? 'badge-density-rejected' :
                                  'badge-density-pending'
                                }`}>
                                  {leave.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Telemetry log audit entries */}
                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
                    <h3 className="font-bold text-slate-800 text-sm flex items-center gap-1.5 uppercase">
                      <ShieldCheck className="w-4 h-4 text-emerald-800" /> Log Aktivitas Sistem & Audit Trail
                    </h3>
                    
                    <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
                      {logs.map((log) => (
                        <div key={log.id} className="p-3 bg-slate-50 rounded-lg text-xs flex justify-between gap-4">
                          <div>
                            <span className="font-bold text-slate-800">{log.action}: </span>
                            <span className="text-slate-600">{log.detail}</span>
                            <div className="text-[10px] text-slate-500 mt-1 font-mono">
                              Oleh: {log.actor} (NIP: {log.nip})
                            </div>
                          </div>
                          <span className="text-[10px] text-slate-400 font-mono text-right capitalize shrink-0">
                            {new Date(log.timestamp).toLocaleTimeString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB Access Control: RBAC CONFIGURATION */}
              {currentTab === 'access' && (
                <AccessControl
                  pegawaiList={pegawaiList}
                  setPegawaiList={setPegawaiList}
                  flowSettings={flowSettings}
                  setFlowSettings={setFlowSettings}
                  onLogAction={(action, detail) => {
                    const actorName = currentSessionUser?.nama || 'Administrator';
                    const actorNip = currentSessionUser?.nip || 'ADMIN';
                    addSysLog(actorName, actorNip, action, detail);
                  }}
                />
              )}

              {/* TAB Roster: REAL BKN DUK GOWA PEMERINTAH LOOKUP */}
              {currentTab === 'roster' && (
                <PegawaiDirectory
                  onSelectAsSessionUser={(user) => {
                    setPegawaiList((prev) => {
                      if (prev.some((p) => p.nip === user.nip)) return prev;
                      return [user, ...prev];
                    });
                    selectMockAccount(user);
                  }}
                />
              )}

              {/* TAB Stats: REAL DUK STATISTICS */}
              {currentTab === 'stats' && (
                <PegawaiStatistics leaves={leaves} />
              )}

              {/* TAB 4: DATABASE SCHEMAS AND REPOSITORY EXPLORER */}
              {currentTab === 'blueprint' && <DbExplorer />}

            </div>
          )}
        </section>
      </>
    ) : (
      /* NOT LOGGED IN - CENTERED PORTAL */
      <div className="w-full">
        {/* ACTIVE PREVIEW OF MORA OFFICIAL LETTER IF TRIGERRED BY LINK FOR TESTING ANONYMOUSLY */}
        {activePreviewLetter ? (
          <div className="max-w-4xl mx-auto space-y-4">
            <button
              onClick={() => setActivePreviewLetter(null)}
              className="flex items-center gap-1.5 px-3 py-1 bg-slate-200 hover:bg-slate-300 rounded font-bold text-slate-800 text-xs print:hidden mb-2 cursor-pointer"
            >
              ← Kembali ke Login
            </button>
            <OfficialLetter 
              cuti={activePreviewLetter} 
              onClose={() => setActivePreviewLetter(null)} 
              onUpdateCuti={(updated) => {
                setLeaves(prev => prev.map(l => l.id === updated.id ? updated : l));
                setActivePreviewLetter(updated);
                
                const action = updated.srikandiSignedPdfData 
                  ? 'Unggah TTE Srikandi' 
                  : 'Teruskan SRIKANDI TTE';
                const detail = updated.srikandiSignedPdfData 
                  ? `Berhasil mengunggah surat cuti TTE Srikandi: ${updated.srikandiSignedPdfName || 'berkas.pdf'}` 
                  : 'Meneruskan surat izin cuti ke antrean penandatanganan SRIKANDI (Guest)';
                
                addSysLog('Tamu/Guest', 'GUEST', action, detail);
              }}
            />
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-slate-205 shadow-md p-8 text-left max-w-md mx-auto my-12 animate-fade-in">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-[#F0FDF4] text-[#105D38] rounded-full flex items-center justify-center mx-auto mb-3 border border-emerald-100">
                <LogIn className="w-8 h-8 text-[#105D38]" />
              </div>
              <h3 className="text-xl font-black text-slate-800 tracking-tight">Login Portal Cuti</h3>
              <p className="text-xs text-slate-500 mt-1 leading-normal text-center font-medium">
                Masukkan NIP Kementerian Agama Kabupaten Gowa untuk mengelola jatah & koordinasi disposisi.
              </p>
            </div>

            {loginError && (
              <div className="p-3 bg-red-50 border border-red-100 rounded text-red-800 text-xs mb-4 font-semibold">
                {loginError}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Nomor Induk Pegawai (NIP)
                </label>
                <input
                  type="text"
                  value={typedNip}
                  onChange={(e) => setTypedNip(e.target.value)}
                  placeholder="Contoh: 199308122019031002"
                  className="w-full text-xs p-2.5 rounded border border-slate-200 focus:ring-2 focus:ring-emerald-700 outline-none font-medium"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Sandi Akses (Password)
                </label>
                <input
                  type="password"
                  value={typedPassword}
                  onChange={(e) => setTypedPassword(e.target.value)}
                  placeholder="Masukkan kata sandi NIP Anda"
                  className="w-full text-xs p-2.5 rounded border border-slate-200 focus:ring-2 focus:ring-emerald-700 outline-none font-medium"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#105D38] hover:bg-[#0c4e30] text-white font-bold py-2.5 text-xs uppercase tracking-wider rounded-lg transition-all cursor-pointer text-center"
              >
                Masuk Aplikasi
              </button>
            </form>

            {/* Tautan mandiri membuat password sendiri */}
            <div className="mt-4 flex justify-center">
              <button
                type="button"
                onClick={() => {
                  setSetupNip('');
                  setSetupNewPassword('');
                  setSetupConfirmPassword('');
                  setSetupError('');
                  setSetupSuccess('');
                  setShowPasswordSetupModal(true);
                }}
                className="text-xs text-emerald-800 hover:text-[#0c4e30] hover:underline font-bold flex items-center gap-1.5 cursor-pointer bg-[#F0FDF4] px-3 py-2 rounded-lg border border-emerald-150 transition-all active:scale-[0.98]"
              >
                <Key className="w-3.5 h-3.5 text-[#105D38] shrink-0" />
                Buat / Setel Password Sendiri
              </button>
            </div>

            <hr className="border-slate-100 my-5" />
            <div className="p-3.5 bg-emerald-50 border border-emerald-100 rounded text-emerald-950 text-xs leading-normal">
              <strong className="block mb-1">💡 Informasi Akun Resmi:</strong>
              Gunakan NIP Pegawai Anda yang terdaftar pada Database Kepegawaian Kemenag Gowa. Password bawaan untuk pertama kali masuk adalah <code className="bg-emerald-100/85 text-[#105D38] px-1 rounded font-mono font-bold text-[10px]">password123</code>. Anda dapat menyetel kata sandi personal melalui tombol di atas.
            </div>
          </div>
        )}
      </div>
    )}
      </main>

      {/* Elegant footer */}
      <footer className="bg-emerald-950 text-slate-400 text-xs py-6 mt-12 border-t border-emerald-900 print:hidden text-center justify-center">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p>
            Sistem Informasi Pengelolaan Cuti Pegawai Negeri Sipil (Sistem Cuti Kemenag Gowa)
          </p>
          <p className="text-[11px] text-emerald-500">
            SOP Kantor Kementerian Agama Kabupaten Gowa Guna Penjaminan Kinerja Prima & Akuntabilitas ASN BKN No. 24/2017.
          </p>
        </div>
      </footer>

      {/* WhatsApp simulated dispatcher notification modal */}
      {whatsAppNotifyCuti && (
        <WhatsAppNotifier
          cuti={whatsAppNotifyCuti}
          onClose={() => setWhatsAppNotifyCuti(null)}
        />
      )}

      {/* Self-Service Password Manager Modal */}
      {showPasswordSetupModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in print:hidden">
          <div className="bg-white rounded-xl shadow-2xl border border-slate-100 max-w-md w-full overflow-hidden flex flex-col transform transition-all scale-100 text-left">
            {/* Modal Header */}
            <div className="bg-[#105D38] text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Key className="w-5 h-5 text-emerald-300 animate-pulse" />
                <h3 className="font-bold text-sm tracking-tight">Setel Kata Sandi Mandiri SIKIP</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowPasswordSetupModal(false)}
                className="text-emerald-100 hover:text-white hover:bg-emerald-800 p-1.5 rounded transition-colors text-xs font-bold font-mono"
              >
                ✕
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSavePasswordSetup} className="p-6 space-y-4">
              <p className="text-[11px] text-slate-500 leading-relaxed bg-slate-50 p-2.5 rounded border border-slate-100">
                Pintu masuk mandiri ini memungkinkan Anda memperbarui atau membuat kata sandi sendiri untuk NIP Anda. Pastikan NIP terdaftar di database Roster Pegawai Kemenag Gowa.
              </p>

              {setupError && (
                <div className="p-2.5 bg-red-50 border border-red-100 rounded text-red-800 text-[11px] font-semibold text-center leading-normal">
                  ⚠️ {setupError}
                </div>
              )}

              {setupSuccess && (
                <div className="p-2.5 bg-emerald-50 border border-emerald-100 rounded text-emerald-800 text-[11px] font-semibold text-center leading-normal animate-bounce">
                  🎉 {setupSuccess}
                </div>
              )}

              {/* NIP Input */}
              <div>
                <label className="block text-[10px] font-bold text-slate-700 uppercase mb-1">
                  Nomor Induk Pegawai (NIP)
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={setupNip}
                    onChange={(e) => {
                      setSetupNip(e.target.value.replace(/\s+/g, ''));
                      setSetupError('');
                      setSetupSuccess('');
                    }}
                    placeholder="Masukkan NIP Anda (tanpa spasi)"
                    disabled={!!currentSessionUser} // Disable if already logged in (it sets to logged-in user automatically)
                    className="w-full text-xs p-2.5 rounded border border-slate-200 outline-none focus:ring-1 focus:ring-emerald-700 disabled:bg-slate-100 disabled:text-slate-500 text-left font-mono"
                    required
                  />
                </div>

                {/* Live verification response - absolutely delightful UX! */}
                {(() => {
                  if (!setupNip.trim()) {
                    return (
                      <span className="text-[9px] text-slate-400 mt-1 block">
                        Ketik NIP untuk verifikasi data otomatis dari database roster Gowa.
                      </span>
                    );
                  }
                  const matched = pegawaiList.find(p => p.nip === setupNip.trim());
                  if (matched) {
                    return (
                      <span className="text-[9px] text-emerald-700 font-bold mt-1 block bg-emerald-50 p-1.5 rounded border border-emerald-150 leading-tight">
                        ✓ Pegawai Ditemukan: <span className="underline">{matched.nama}</span> • {matched.jabatan} ({matched.seksi})
                      </span>
                    );
                  } else {
                    return (
                      <span className="text-[9px] text-red-600 font-bold mt-1 block bg-red-50 p-1.5 rounded border border-red-150 leading-tight">
                        ✗ NIP tidak dikenal dalam roster Kementerian Agama Gowa.
                      </span>
                    );
                  }
                })()}
              </div>

              {/* Password Inputs */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-700 uppercase mb-1">
                    Sandi Baru
                  </label>
                  <input
                    type="password"
                    value={setupNewPassword}
                    onChange={(e) => setSetupNewPassword(e.target.value)}
                    placeholder="Sandi baru (min 4 kar)"
                    className="w-full text-xs p-2.5 rounded border border-slate-200 outline-none focus:ring-1 focus:ring-emerald-700 text-left font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-700 uppercase mb-1">
                    Konfirmasi Sandi
                  </label>
                  <input
                    type="password"
                    value={setupConfirmPassword}
                    onChange={(e) => setSetupConfirmPassword(e.target.value)}
                    placeholder="Ulangi sandi baru"
                    className="w-full text-xs p-2.5 rounded border border-slate-200 outline-none focus:ring-1 focus:ring-emerald-700 text-left font-mono"
                    required
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowPasswordSetupModal(false)}
                  className="px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-50 rounded cursor-pointer transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={!pegawaiList.some(p => p.nip === setupNip.trim()) || setupNewPassword.length < 4}
                  className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed text-white text-xs font-bold uppercase tracking-wider rounded transition-all cursor-pointer active:scale-95"
                >
                  Simpan Sandi Baru
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
