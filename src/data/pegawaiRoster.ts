export interface PegawaiRoster {
  no: number;
  nama: string;
  nip: string;
  golongan: string;
  jabatan: string;
  seksi: string;
  pendidikan: string;
}

const SEEDED_ROSTER_BASE: PegawaiRoster[] = [
  {
    no: 1,
    nama: "SAIFUDDIN S.Ag., M.Pd.I",
    nip: "197405092005011003",
    golongan: "IV/c",
    jabatan: "Pengawas Sekolah Ahli Madya Kelompok Jabatan Fungsional",
    seksi: "Kelompok Jabatan Fungsional",
    pendidikan: "S-2/Magister"
  },
  {
    no: 2,
    nama: "Dra. WAHIDA JAMALUDDIN M.Pd.",
    nip: "196912161998032002",
    golongan: "IV/c",
    jabatan: "Pengawas Sekolah Ahli Madya Kelompok Jabatan Fungsional",
    seksi: "Kelompok Jabatan Fungsional",
    pendidikan: "S-2/Magister"
  },
  {
    no: 3,
    nama: "Drs. MUH. AKBAR",
    nip: "196707052005011005",
    golongan: "IV/c",
    jabatan: "Penghulu Ahli Madya/Kepala KUA Kec. Bajeng",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 4,
    nama: "AZIS MASANG S.Ag.,M.Si",
    nip: "196902262005011004",
    golongan: "IV/c",
    jabatan: "Pengawas Sekolah Ahli Madya Kelompok Jabatan Fungsional",
    seksi: "Kelompok Jabatan Fungsional",
    pendidikan: "S-2/Magister"
  },
  {
    no: 5,
    nama: "Dra Hj. ST SATIAH",
    nip: "196810011994032002",
    golongan: "IV/c",
    jabatan: "Guru Madya Bidang Studi IPA pada MTsS Arifah Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 6,
    nama: "SYAMSURIATI S.Pd",
    nip: "196811111994032003",
    golongan: "IV/c",
    jabatan: "Guru Ahli Madya Bidang Studi Bahasa Indonesia pada MTsN Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 7,
    nama: "ANDI FATMAWATI S.Ag.",
    nip: "197102171998022001",
    golongan: "IV/c",
    jabatan: "Guru Ahli Madya Bidang Studi IPA pada MTsS Muhammadiyah Lempangang",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 8,
    nama: "Dra. HALIMA RASUD",
    nip: "197009241995032001",
    golongan: "IV/c",
    jabatan: "Guru Ahli Madya Bidang Studi Fiqih pada MTsN Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 9,
    nama: "HAERANI S. Ag.",
    nip: "197201141998032002",
    golongan: "IV/c",
    jabatan: "Guru Ahli Madya Bidang Studi IPS pada MTsS Muhammadiyah Lempangan",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 10,
    nama: "SYAMSUDDIN RASYID S.Pd., M.Pd.I",
    nip: "197908182005011006",
    golongan: "IV/c",
    jabatan: "Pengawas Sekolah Ahli Madya Kelompok Jabatan Fungsional",
    seksi: "Kelompok Jabatan Fungsional",
    pendidikan: "S-2/Magister"
  },
  {
    no: 11,
    nama: "Drs. MAWARDIN",
    nip: "196701192005011004",
    golongan: "IV/c",
    jabatan: "Pengawas Sekolah Ahli Madya Kelompok Jabatan Fungsional",
    seksi: "Kelompok Jabatan Fungsional",
    pendidikan: "S-2/Magister"
  },
  {
    no: 12,
    nama: "CHERY YANTI S. Pd.",
    nip: "197302121999032001",
    golongan: "IV/c",
    jabatan: "Guru Ahli Madya / Guru Kelas pada MIN 2 Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 13,
    nama: "NURSAMAD S.Ag",
    nip: "197312101998031004",
    golongan: "IV/b",
    jabatan: "Guru Ahli Madya / Guru Kelas pada MIN 1 Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 14,
    nama: "Drs. MUHAMMAD ALI BEDDU MH",
    nip: "196612311995031004",
    golongan: "IV/b",
    jabatan: "Penghulu Ahli Madya pada KUA Kec. Somba Upu",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 15,
    nama: "MISBAHUDDIN S.Ag",
    nip: "197412232002121002",
    golongan: "IV/b",
    jabatan: "Penghulu Ahli Madya/Kepala KUA Kec. Palangga",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 16,
    nama: "HASAN S.Pd.I",
    nip: "197505011999031009",
    golongan: "IV/b",
    jabatan: "Guru Ahli Madya / Guru Kelas MIS Arifah",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 17,
    nama: "SYARIFUDDIN S.Ag.,M.A.",
    nip: "196909162005011005",
    golongan: "IV/b",
    jabatan: "Guru Ahli Madya Bidang Studi PAI pada SLTA Negeri 21 Gowa",
    seksi: "Pendidikan Agama Islam (PAIS)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 18,
    nama: "NURMAINI S.Pd",
    nip: "198005042005012007",
    golongan: "IV/b",
    jabatan: "Guru Ahli Madya Bidang Studi IPA pada MTsN Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 19,
    nama: "KASMAWATI S.Pd",
    nip: "196912172000032002",
    golongan: "IV/b",
    jabatan: "Guru Ahli Madya Bidang Studi Bahasa Indonesia pada MTsS Guppi Darul Muttaqin",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 20,
    nama: "KHAERATI S.Pd.I",
    nip: "197409211996032001",
    golongan: "IV/b",
    jabatan: "Guru Ahli Madya Bidang Studi PAI MTsS Muhammadiyah Limbung",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 21,
    nama: "Dr. MASYKUR S.Pd., M.Pd.I",
    nip: "197412101998031001",
    golongan: "IV/b",
    jabatan: "Analis Kurikulum dan Pembelajaran pada Urusan Tata Usaha MTsN Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-3/Doktor"
  },
  {
    no: 22,
    nama: "Dra. FATMAWATI",
    nip: "196712312007012283",
    golongan: "IV/b",
    jabatan: "Penyuluh Agama Ahli Madya pada KUA Kec. Somba Upu",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 23,
    nama: "Dra. DARMAWATI DAHLAN",
    nip: "196607171998032002",
    golongan: "IV/b",
    jabatan: "Guru Madya Bidang Studi Biologi MAN Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 24,
    nama: "Hj. RATNA DEWI S.Pd.I",
    nip: "196904041995032006",
    golongan: "IV/b",
    jabatan: "Pengawas Sekolah Ahli Madya TK/RA/SD/MI Kemenag Gowa",
    seksi: "Kelompok Jabatan Fungsional",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 25,
    nama: "HATIJAH S.Pd.I.,M.Pd.I.",
    nip: "197102112003122001",
    golongan: "IV/b",
    jabatan: "Guru Ahli Madya Bidang Studi PAI pada MIS Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 26,
    nama: "MUHAMMAD SALEH S.Ag",
    nip: "197105012000031005",
    golongan: "IV/b",
    jabatan: "Pengawas Sekolah Ahli Madya TK/RA/SD/MI Kemenag Gowa",
    seksi: "Kelompok Jabatan Fungsional",
    pendidikan: "S-2/Magister"
  },
  {
    no: 27,
    nama: "FLORIANUS GARUNG S.Ag",
    nip: "196901082000031002",
    golongan: "IV/b",
    jabatan: "Guru Ahli Madya Bidang Studi Pendidikan Agama Katolik SLTP Swasta Hasanuddin",
    seksi: "Pendidikan Bimas Kristen/Katolik",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 28,
    nama: "MURHADI MUCHTAR S.Ag., M.HI",
    nip: "197206222005011005",
    golongan: "IV/b",
    jabatan: "Penghulu Ahli Madya/Kepala KUA Kec. Somba Upu",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 29,
    nama: "BURHANUDDIN S.Ag., M.Fil.I",
    nip: "197609152007101001",
    golongan: "IV/b",
    jabatan: "Guru Ahli Madya / Kepala MAN Insan Cendekia Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 30,
    nama: "HAEDAR S.Pd.I.,M.Pd.I.",
    nip: "198008182005011006",
    golongan: "IV/b",
    jabatan: "Guru Ahli Madya Bidang Studi SKI pada MIS Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 31,
    nama: "SUHRIAH S.Pd.I",
    nip: "198206262005012008",
    golongan: "IV/b",
    jabatan: "Guru Ahli Madya PAI PAI pada SLTP Negeri 2 Bontonompo Selatan",
    seksi: "Pendidikan Agama Islam (PAIS)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 32,
    nama: "AMIRUDDIN S.Pd. M.Pd.",
    nip: "196908102009011007",
    golongan: "IV/b",
    jabatan: "Guru Ahli Madya Bidang Studi Bahasa Indonesia pada MTsN Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 33,
    nama: "SYAMSIAH S.Pd .I, M.Pd.",
    nip: "198104122005012007",
    golongan: "IV/b",
    jabatan: "Guru Ahli Madya PAI pada SLTP Negeri 1 Bontonompo Selatan",
    seksi: "Pendidikan Agama Islam (PAIS)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 34,
    nama: "NURBAETI HALIK S.Pd., M.Pd",
    nip: "197510052005012002",
    golongan: "IV/b",
    jabatan: "Pengawas Sekolah Ahli Madya SLTP/SLTA/MTs/MA Kemenag Gowa",
    seksi: "Kelompok Jabatan Fungsional",
    pendidikan: "S-2/Magister"
  },
  {
    no: 35,
    nama: "MASITA S. Pd",
    nip: "197105151998032004",
    golongan: "IV/b",
    jabatan: "Guru Ahli Madya/Kepala MIN/MIS / Guru Kelas pada MIN 1 Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 36,
    nama: "MUHAMMAD ALIMIN S.Ag",
    nip: "197312312005011037",
    golongan: "IV/b",
    jabatan: "Guru Ahli Madya Bidang Studi SKI pada MTsS Wahyu Mandiri",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 37,
    nama: "SUDARMAN S.Ag, M.Pd.",
    nip: "197610102005011007",
    golongan: "IV/b",
    jabatan: "Guru Ahli Madya Bidang Studi Bahasa Arab pada MTsN Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 38,
    nama: "Dra. Hj. ST NURAENI MA",
    nip: "196606141993032002",
    golongan: "IV/b",
    jabatan: "Pengawas Sekolah Ahli Madya TK/RA/SD/MI Kemenag Gowa",
    seksi: "Kelompok Jabatan Fungsional",
    pendidikan: "S-2/Magister"
  },
  {
    no: 39,
    nama: "H. JAMARIS S.Ag., MH",
    nip: "197310112002121002",
    golongan: "IV/b",
    jabatan: "Kepala Kantor Kementerian Agama Kabupaten Gowa",
    seksi: "Kepala Kantor",
    pendidikan: "S-2/Magister"
  },
  {
    no: 40,
    nama: "Dr. HASMAWATI M.Pd. I",
    nip: "197006221999032001",
    golongan: "IV/b",
    jabatan: "Pengawas Sekolah Ahli Madya SLTP/SLTA/MTs/MA Kemenag Gowa",
    seksi: "Kelompok Jabatan Fungsional",
    pendidikan: "S-3/Doktor"
  },
  {
    no: 41,
    nama: "H. MUH IDRIS S.Ag., M.A",
    nip: "197105301996031001",
    golongan: "IV/b",
    jabatan: "Penghulu Ahli Madya pada KUA Kec. Bajeng Barat",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 42,
    nama: "ARSYAD YUSUF S.Ag",
    nip: "197002152007011032",
    golongan: "IV/b",
    jabatan: "Guru Madya Bidang Studi Aqidah Akhlaq pada MAN Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 43,
    nama: "SIRWAN S.Ag",
    nip: "197705082003121004",
    golongan: "IV/b",
    jabatan: "Guru Ahli Madya Bidang Studi Al-Qur'an Hadits pada MTsS Guppi Taipale'leng",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 44,
    nama: "ROSMIATI S.Ag",
    nip: "197105102005012005",
    golongan: "IV/b",
    jabatan: "Guru Ahli Madya Bidang Studi Bimbingan Konseling pada MTsN Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 45,
    nama: "FATMAWATI S.Si",
    nip: "197905042009092001",
    golongan: "IV/b",
    jabatan: "Guru Ahli Madya Bidang Studi Matematika MTsS Arifah Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 46,
    nama: "ARSYAD S.Ag.,M.Si.",
    nip: "197004241993031012",
    golongan: "IV/b",
    jabatan: "Penghulu Ahli Madya/Kepala KUA Kecamatan Manuju",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 47,
    nama: "FATAHUDDIN S. Ag, M.A",
    nip: "196712302000031002",
    golongan: "IV/b",
    jabatan: "Pengawas Sekolah Ahli Madya TK/RA/SD/MI Kemenag Gowa",
    seksi: "Kelompok Jabatan Fungsional",
    pendidikan: "S-2/Magister"
  },
  {
    no: 48,
    nama: "SUBAEDAH S.Ag",
    nip: "197203152000032006",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya pada MIN 1 Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 49,
    nama: "IBRAHIM S.Th.I.,M.I.Kom",
    nip: "198109202009011006",
    golongan: "IV/a",
    jabatan: "Penyelenggara Syariah / Penyelenggara Zakat dan Wakaf Kemenag Gowa",
    seksi: "Penyelenggara Zakat Wakaf",
    pendidikan: "S-2/Magister"
  },
  {
    no: 50,
    nama: "NUR BIAH S.PD",
    nip: "198106262007102002",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya Bidang Studi Ekonomi pada MAS Aisyiyah Sungguminasa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 51,
    nama: "HUSNAWATI S.Pd",
    nip: "197507042006042009",
    golongan: "IV/a",
    jabatan: "Guru Madya Bidang Studi Bahasa Indonesia pada MTsN Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 52,
    nama: "NURSIAH S.Pd.I",
    nip: "197101022005012004",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya / Guru Kelas pada MIS Bonto Te'ne",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 53,
    nama: "MIRNAWATI S.Pd.",
    nip: "197908102003122003",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya Bidang Studi Bahasa Inggris, pada MTsN Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 54,
    nama: "HALIM Y S. Pd",
    nip: "197708181999031005",
    golongan: "IV/a",
    jabatan: "Pengawas Sekolah Ahli Madya SLTP/SLTA/MTs/MA Kemenag Gowa",
    seksi: "Kelompok Jabatan Fungsional",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 55,
    nama: "Drs. HANURWARUDDIN M.Pd.I",
    nip: "196811031998031001",
    golongan: "IV/a",
    jabatan: "Guru Madya Bidang Studi Sosiologi pada MAN Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 56,
    nama: "Hj. HASNAH SAING S.Ag",
    nip: "197102151997032004",
    golongan: "IV/a",
    jabatan: "Guru Madya PAI pada SLTP Negeri 4 Sungguminasa",
    seksi: "Pendidikan Agama Islam (PAIS)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 57,
    nama: "HASFIAH S.Pd",
    nip: "197609182005012005",
    golongan: "IV/a",
    jabatan: "Pengawas Sekolah Ahli Madya Kemenag Gowa",
    seksi: "Kelompok Jabatan Fungsional",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 58,
    nama: "HASNIDAR S.Ag, M.H.",
    nip: "197403052009012008",
    golongan: "IV/a",
    jabatan: "Pelaksana Analis Data Bimas Islam Kemenag Gowa",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 59,
    nama: "ALI SYAID S.Ag",
    nip: "197412052001121003",
    golongan: "IV/a",
    jabatan: "Pengawas Sekolah Ahli Madya Kemenag Gowa",
    seksi: "Kelompok Jabatan Fungsional",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 60,
    nama: "NURZAKIYAH SYAM S.Pd.I., M.Pd.I",
    nip: "197905222005012005",
    golongan: "IV/a",
    jabatan: "Penata Layanan Operasional KUA Kecamatan Somba Upu",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 61,
    nama: "ROHANI S. Ag.,MA",
    nip: "196805162005012004",
    golongan: "IV/a",
    jabatan: "Pengawas Sekolah Ahli Madya Kemenag Gowa",
    seksi: "Kelompok Jabatan Fungsional",
    pendidikan: "S-2/Magister"
  },
  {
    no: 62,
    nama: "ZULMIDAR S.Pd",
    nip: "197204112006042002",
    golongan: "IV/a",
    jabatan: "Guru Madya Bidang Studi Bimbingan Konseling pada MTsS Aisyiyah",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 63,
    nama: "SIRAJUDDIN S.Pd",
    nip: "197608162007101001",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya Bidang Studi IPS pada MAS Darul Muttaqin",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 64,
    nama: "AMIR S.Pd.I",
    nip: "198006052005011008",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya / Guru Kelas pada MTsS Bontonompo",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 65,
    nama: "SARDY YOELFA S.STP.M.Si",
    nip: "197908032000031001",
    golongan: "IV/a",
    jabatan: "Kepala Seksi Pendidikan Diniyah dan Pondok Pesantren Kemenag Gowa",
    seksi: "Pendidikan Diniyah dan Pondok Pesantren",
    pendidikan: "S-2/Magister"
  },
  {
    no: 66,
    nama: "Hj. TRIYANA TIRI NURDDIN S.Sos.,M.Si",
    nip: "197305101993032001",
    golongan: "IV/a",
    jabatan: "Perencana Ahli Madya pada Sub Bagian Tata Usaha Kemenag Gowa",
    seksi: "Sub Bagian Tata Usaha",
    pendidikan: "S-2/Magister"
  },
  {
    no: 67,
    nama: "ST.ASMAH S.Pd.I",
    nip: "197002162005012006",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya / Guru Kelas pada MIS Tonrokombang",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 68,
    nama: "NURBAYA S.Pd.",
    nip: "196911202005012004",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya Bidang Studi Bimbingan Konseling pada MTsN Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 69,
    nama: "MUSLIMIN S.Ag",
    nip: "197206052007011058",
    golongan: "IV/a",
    jabatan: "Penghulu Ahli Madya KUA Bontomarannu",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 70,
    nama: "NURAIDAH RAUF S. Ag.",
    nip: "197102061994032001",
    golongan: "IV/a",
    jabatan: "Guru Madya Bidang Studi PAI pada MTsS Bahrul Ulum Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 71,
    nama: "Dra. MARWAH MM",
    nip: "197012312003122007",
    golongan: "IV/a",
    jabatan: "Guru Madya Bidang Studi Matematika pada MTsS Bani Rauf",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 72,
    nama: "MASHURI S.HI., M.H",
    nip: "197612172006041001",
    golongan: "IV/a",
    jabatan: "Penghulu Ahli Madya/Kepala KUA Tinggimoncong",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 73,
    nama: "Drs. MUHTAR ARSJAD",
    nip: "196905071996031002",
    golongan: "IV/a",
    jabatan: "Pengelola Pengadaan Barang/Jasa Ahli Madya Seksi Bimas Islam",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 74,
    nama: "MULKAN M S. Ag",
    nip: "197206262000031003",
    golongan: "IV/a",
    jabatan: "Penghulu Ahli Madya KUA Kec. Barombong",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 75,
    nama: "NUR ALAM S.Ag., M.Ag",
    nip: "197509152005012001",
    golongan: "IV/a",
    jabatan: "Kepala Seksi Pendidikan Agama Islam/PAIS Kemenag Gowa",
    seksi: "Pendidikan Agama Islam",
    pendidikan: "S-2/Magister"
  },
  {
    no: 76,
    nama: "RUSDIAH R S.Pd",
    nip: "198101032005012003",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya Bidang Studi IPA pada MTsS Muhammadiyah Limbung",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 77,
    nama: "MUHAMMAD SALEH S,Ag",
    nip: "196909042003121002",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya Bidang Studi Al-Qur'an Hadits pada MAS Aisyiyah",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 78,
    nama: "MUHAMAD ILHAM S.Si., M.PFis",
    nip: "196812082000121001",
    golongan: "IV/a",
    jabatan: "Guru Madya Bidang Studi Fisika pada MAN Insan Cendekia Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 79,
    nama: "A.M. YUSUF HAKIM S.Ag",
    nip: "197908252009011006",
    golongan: "IV/a",
    jabatan: "Penghulu Ahli Madya/Kepala KUA Barombong",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 80,
    nama: "ABDULLAH S.FiL.I",
    nip: "197906292009011006",
    golongan: "IV/a",
    jabatan: "Penghulu Ahli Madya KUA Kec. Pattalassang",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 81,
    nama: "ISMAIL HR",
    nip: "197110102000121003",
    golongan: "IV/a",
    jabatan: "Pengawas Sekolah Ahli Madya Kelompok Jabatan Fungsional",
    seksi: "Kelompok Jabatan Fungsional",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 82,
    nama: "Dr. ALDAM S.Ag, M.HI",
    nip: "197505232009011011",
    golongan: "IV/a",
    jabatan: "Penghulu Ahli Madya/Kepala KUA Kec. Bajeng Barat",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-3/Doktor"
  },
  {
    no: 83,
    nama: "JUNAEDA S.Pd.I.",
    nip: "197708072000032001",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya / Guru Kelas pada MIS MI Parangmalengu",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 84,
    nama: "ROHANI S.Ag",
    nip: "197102052007012035",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya Bidang Studi IPA pada MTsS Likubo'dong",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 85,
    nama: "KAMARULLAH S. Ag.",
    nip: "197407032000031002",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya Bidang Studi Akidah Akhlaq MTsS Sultan Hasanuddin",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 86,
    nama: "RUSTAN S.Ag.,MH",
    nip: "197106232007011014",
    golongan: "IV/a",
    jabatan: "Penyuluh Agama Ahli Madya KUA Kec. Bontonompo",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 87,
    nama: "RUSNIH EKAWATI SH.MH",
    nip: "197912212005012009",
    golongan: "IV/a",
    jabatan: "Penata Layanan Operasional Seksi Diniyah Pondok Pesantren",
    seksi: "Pendidikan Diniyah dan Pondok Pesantren",
    pendidikan: "S-2/Magister"
  },
  {
    no: 88,
    nama: "Dra. JUHAENI",
    nip: "196707252005012002",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya Bidang Studi PAI SLTP Negeri 3 Sungguminasa",
    seksi: "Pendidikan Agama Islam (PAIS)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 89,
    nama: "SITTI SARIHATI S.Ag.",
    nip: "197509022005012004",
    golongan: "IV/a",
    jabatan: "Guru Madya Bidang Studi Al-Qur'an Hadits pada MTsS Hasanuddin",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 90,
    nama: "H. NURDIN J S.Ag, M.Pd.I",
    nip: "197405202007101001",
    golongan: "IV/a",
    jabatan: "Pengelola Layanan Operasional KUA Kecamatan Bajeng",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 91,
    nama: "NUR ASIAH S.Pd.I",
    nip: "197606022006042024",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya Bidang Studi PAI pada MIN 1 Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 92,
    nama: "SITTI SYAHRIANI S.Pd.I",
    nip: "198107192005012007",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya / Guru Kelas pada MIN 1 Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 93,
    nama: "ISHAK IBRAHIM SE.,MM",
    nip: "197507162005011002",
    golongan: "IV/a",
    jabatan: "Kepala Seksi Pendidikan Madrasah (Penmad) Kemenag Gowa",
    seksi: "Pendidikan Madrasah",
    pendidikan: "S-2/Magister"
  },
  {
    no: 94,
    nama: "Dra. SURIATI RAJJA",
    nip: "196802092005012007",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya PAI pada SD Negeri Biringkaloro",
    seksi: "Pendidikan Agama Islam (PAIS)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 95,
    nama: "SYAMSU ALAM S.Pd.I",
    nip: "196901051999031002",
    golongan: "IV/a",
    jabatan: "Guru Madya / Guru Kelas MI Ujung Bulo",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 96,
    nama: "DARLINAH S.Ag",
    nip: "197402102003122002",
    golongan: "IV/a",
    jabatan: "Guru Madya Bidang Studi Matematika pada MTsS Madani Alauddin",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 97,
    nama: "Hj. MARHAENI SAID S.Ag.,MM.",
    nip: "197306052011012003",
    golongan: "IV/a",
    jabatan: "Penata Layanan Operasional Seksi PAIS Kemenag Gowa",
    seksi: "Pendidikan Agama Islam (PAIS)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 98,
    nama: "SURYANI S.Ag.",
    nip: "196907062003122009",
    golongan: "IV/a",
    jabatan: "Penyuluh Agama Ahli Madya KUA Kec. Parangloe",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 99,
    nama: "NURALAM S.Ag",
    nip: "197001031993032003",
    golongan: "IV/a",
    jabatan: "Guru Madya Bidang Studi PAI MAS Bahrul Ulum",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 100,
    nama: "ABDURRAHMAN S.Pd.I",
    nip: "197203032005011003",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya / Guru Kelas pada MIS Yapit Bontobiraeng",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 101,
    nama: "NURKHALIK S.Pd.I",
    nip: "197708112003121005",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya / Guru Kelas pada MIS Muhammadiyah Tamala'lang",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 102,
    nama: "MUHAMMAD NURUNG S.Ag",
    nip: "197404172009011006",
    golongan: "IV/a",
    jabatan: "Penghulu Ahli Madya/Kepala KUA Kecamatan Tompobullu",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 103,
    nama: "RIDZAN DJAFRI S.Ag.M.Si",
    nip: "196810152001121001",
    golongan: "IV/a",
    jabatan: "Guru Madya Bidang Studi Matematika pada MAS Arifah Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 104,
    nama: "BENI SUSANTO S. Ag",
    nip: "197812282005011004",
    golongan: "IV/a",
    jabatan: "Penghulu Ahli Madya pada KUA Kec. Palangga",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 105,
    nama: "H. MUHAMMAD JAMIL S.Ag",
    nip: "197302162005011003",
    golongan: "IV/a",
    jabatan: "Kepala Sub Bagian Tata Usaha Kantor Kemenag Gowa",
    seksi: "Sub Bagian Tata Usaha",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 106,
    nama: "WAHYUDDIN SHI.,MA",
    nip: "198001142009011007",
    golongan: "IV/a",
    jabatan: "Penghulu Ahli Madya/Kepala KUA Kecamatan Bontonompo",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 107,
    nama: "NURAISYA S.Pd",
    nip: "198207192006042029",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya Bidang Studi BP/Konseling pada MTsS Syekh Yusuf Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 108,
    nama: "MARIA SESILIA S.Ag.",
    nip: "197105072000032005",
    golongan: "IV/a",
    jabatan: "Guru Madya SD Negeri Santika Kemenag Gowa",
    seksi: "Kelompok Jabatan Fungsional",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 109,
    nama: "SATRIA APRIZKY S Pd.M.Pd",
    nip: "197902272005012004",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya Bidang Studi Seni Budaya pada MTsS Madani Pao-Pao",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 110,
    nama: "MUH IDRIS DS S.Pd.I.,MA",
    nip: "197410242005011005",
    golongan: "IV/a",
    jabatan: "Guru Madya Bidang Studi PAI pada MIS Yapit Bontosunggu",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 111,
    nama: "MUH SYAHRIR S.Pd.",
    nip: "197608182003121007",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya Bidang Studi Fisika pada MAS Ar-Rahman Ar-Rahim",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 112,
    nama: "HASMAWATI S. Pd. I",
    nip: "197001152000032002",
    golongan: "IV/a",
    jabatan: "Guru Madya Bidang Studi PAI SD Negeri Inpres Belaka",
    seksi: "Kelompok Jabatan Fungsional",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 113,
    nama: "RASIDUDDIN S.Sos.I.,M.Pd.",
    nip: "197508142009121004",
    golongan: "IV/a",
    jabatan: "Penghulu Ahli Madya/Kepala KUA Kecamatan Parigi",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 114,
    nama: "YAMANA S.Ag",
    nip: "197303072007102003",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya Bidang Studi Fiqih pada MTsS Miftahul Ulum Datara",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 115,
    nama: "MUHAMMAD ASROFI S,Pd.I",
    nip: "198206122009011019",
    golongan: "IV/a",
    jabatan: "Penyuluh Agama Ahli Madya pada KUA Kec. Pattalassang",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 116,
    nama: "MANSUR PATIROI SE",
    nip: "196907031992031001",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya / Kepala MTsN Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 117,
    nama: "MULIYATI REMPENG S.Pd.I",
    nip: "197007122003122001",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya / Guru Kelas pada MIN 1 Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 118,
    nama: "MUSDALIPA S.Ag",
    nip: "197406082005012005",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya Bidang Studi IPS pada MTsS Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 119,
    nama: "ROSPINAH S.Pd., M.Pd.",
    nip: "198102042009012012",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya Bidang Studi Bahasa Inggris pada MTsS Syekh Yusuf",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 120,
    nama: "NUR SYAIPULLAH S.Pd.I",
    nip: "197111151999031002",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya Bidang Studi IPS pada MTsS Lembang Bu'ne",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 121,
    nama: "SAHRAWANI S.Ag",
    nip: "197511252005012004",
    golongan: "IV/a",
    jabatan: "Pengawas Sekolah Ahli Madya Kelompok Jabatan Fungsional",
    seksi: "Kelompok Jabatan Fungsional",
    pendidikan: "S-2/Magister"
  },
  {
    no: 122,
    nama: "H. TAJUDDIN S.Ag., M.Ag",
    nip: "197409042003121001",
    golongan: "IV/a",
    jabatan: "Kepala Seksi Bimbingan Masyarakat Islam Kemenag Gowa",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 123,
    nama: "SATRIAH S. Pd. I",
    nip: "197004062005012006",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya / Guru Kelas pada MIS Bontote'ne",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 124,
    nama: "MUHAMMAD ALI S.Ag",
    nip: "197008041997031003",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya Bidang Studi Fiqih MAS Aisyiyah Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 125,
    nama: "Hj. HAWANI S.Pd.I",
    nip: "197709012005012004",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya / Guru Kelas pada MIN 1 Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 126,
    nama: "NURSYAMSI S.Ag.",
    nip: "197008032005012006",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya Bidang Studi PAI pada MTsS Guppi Taipale'leng",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 127,
    nama: "SYAMSUDDIN S.Ag.M.Pd.I",
    nip: "197008152007011050",
    golongan: "IV/a",
    jabatan: "Pengawas Sekolah Ahli Madya Kelompok Jabatan Fungsional",
    seksi: "Kelompok Jabatan Fungsional",
    pendidikan: "S-2/Magister"
  },
  {
    no: 128,
    nama: "WAHYUNI S.E., M.M",
    nip: "197512102006042022",
    golongan: "IV/a",
    jabatan: "Analis Sumber Daya Manusia Aparatur Tata Usaha Kantor Kemenag Gowa",
    seksi: "Sub Bagian Tata Usaha",
    pendidikan: "S-2/Magister"
  },
  {
    no: 129,
    nama: "ARMIN SS, M.Pd.",
    nip: "197905102011011007",
    golongan: "IV/a",
    jabatan: "Penghulu Ahli Madya pada KUA Kecamatan Bungaya",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 130,
    nama: "HASNIATI S.Pd",
    nip: "198112212005012004",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya Bidang Studi Matematika pada MTsS Guppi Taipaleleng",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 131,
    nama: "NURJANNAH SE, M.A.",
    nip: "197602272006042002",
    golongan: "IV/a",
    jabatan: "Penata Layanan Operasional Seksi PAIS Kemenag Gowa",
    seksi: "Pendidikan Agama Islam (PAIS)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 132,
    nama: "SYAFARUDDIN S. Ag.",
    nip: "196812312005011062",
    golongan: "IV/a",
    jabatan: "Pengawas Sekolah Ahli Madya Kelompok Jabatan Fungsional",
    seksi: "Kelompok Jabatan Fungsional",
    pendidikan: "S-2/Magister"
  },
  {
    no: 133,
    nama: "Hj. DARNIATI S. Pd",
    nip: "197006171998032002",
    golongan: "IV/a",
    jabatan: "Pengawas Sekolah Ahli Madya TK/RA/SD/MI Kemenag Gowa",
    seksi: "Kelompok Jabatan Fungsional",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 134,
    nama: "Drs. SYARIFUDDIN",
    nip: "196804031999031001",
    golongan: "IV/a",
    jabatan: "Guru Ahli Madya Bidang Studi Matematika MTsN Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 135,
    nama: "HASMAWATI S.Pd",
    nip: "196910122003122005",
    golongan: "III/d",
    jabatan: "Guru Ahli Muda / Guru Kelas pada MIS Ballatabbua",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 136,
    nama: "NURAIDA S.PD.I",
    nip: "197903162007102001",
    golongan: "III/d",
    jabatan: "Penata Layanan Operasional Seksi Pendidikan Madrasah Kemenag Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 137,
    nama: "M SIJAYA S. Ag",
    nip: "197510052005011006",
    golongan: "III/d",
    jabatan: "Guru Ahli Muda / Guru Kelas pada MI Ma'arif NU Tuhoi",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 138,
    nama: "KAMISARI S. Ag",
    nip: "196902092007012022",
    golongan: "III/d",
    jabatan: "Penyuluh Agama Muda pada KUA Kec. Palangga",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 139,
    nama: "ST NURSIAH S.Pd.I",
    nip: "196805142005012008",
    golongan: "III/d",
    jabatan: "Pengawas Sekolah Ahli Muda TK/RA/SD/MI Kelompok Jabatan Fungsional",
    seksi: "Kelompok Jabatan Fungsional",
    pendidikan: "S-2/Magister"
  },
  {
    no: 140,
    nama: "SITTI ALWAQIA S.Ag",
    nip: "197208162008012011",
    golongan: "III/d",
    jabatan: "Penata Layanan Operasional Seksi Bimas Islam Kemenag Gowa",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 141,
    nama: "HAMLIAH BADDU S.Pd",
    nip: "196801142006042001",
    golongan: "III/d",
    jabatan: "Guru Ahli Muda Bidang Studi PAI pada SD Negeri Gowa",
    seksi: "Pendidikan Agama Islam (PAIS)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 142,
    nama: "ZAENAL SALEH S.Pd.",
    nip: "197202262007011015",
    golongan: "III/d",
    jabatan: "Guru Ahli Muda Bidang Studi Seni Budaya pada MTsN Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 143,
    nama: "ST SALMIAH S.Pd",
    nip: "197904102007102001",
    golongan: "III/d",
    jabatan: "Guru Ahli Muda pada MTsS Muhammadiyah Mandalle",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 144,
    nama: "MUHAMMAD IDRIS MUSI S.Sos.",
    nip: "198304152009011012",
    golongan: "III/d",
    jabatan: "Analis Pengelolaan Keuangan APBN pada Sub Bagian Tata Usaha",
    seksi: "Sub Bagian Tata Usaha",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 145,
    nama: "ROSTINA S.Ag",
    nip: "197102052007012026",
    golongan: "III/d",
    jabatan: "Penyuluh Agama Ahli Muda pada KUA Kec. Parangloe",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 146,
    nama: "MARLINA S.Ag., M.A",
    nip: "197409062007102001",
    golongan: "III/d",
    jabatan: "Pengawas Sekolah Ahli Muda SLTP/SLTA/MTs/MA Kemenag Gowa",
    seksi: "Kelompok Jabatan Fungsional",
    pendidikan: "S-2/Magister"
  },
  {
    no: 147,
    nama: "SITTIARA S.Pd",
    nip: "197405162007102002",
    golongan: "III/d",
    jabatan: "Guru Ahli Madya pada MTsS Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 148,
    nama: "FAISAL RAHMAT SS, M.H.",
    nip: "198406132011011008",
    golongan: "III/d",
    jabatan: "Penghulu Ahli Muda/Kepala KUA Kec. Tombolopao",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 149,
    nama: "Dr. KURNIAWAN , S.Pd, M.Pd",
    nip: "198112252009121003",
    golongan: "III/d",
    jabatan: "Guru Ahli Madya pada MTsS Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-2/Magister"
  },
  {
    no: 150,
    nama: "AMRI S.Pd.,MM",
    nip: "198106162005011005",
    golongan: "III/d",
    jabatan: "Guru Ahli Muda Bidang Studi Matematika pada MAS Syekh Yusuf",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  // --- SPECIAL REPRESENTATIVE ENTRIES FROM LOWER RANKS & UNIQUE STATUS GROUPS ---
  {
    no: 305,
    nama: "MARDIANA ZAINUDDIN S.Pd",
    nip: "198502222019032006",
    golongan: "III/b",
    jabatan: "Guru Ahli Pertama pada MTsN Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 306,
    nama: "IBRAHIM S.Pd",
    nip: "198910102019031016",
    golongan: "III/b",
    jabatan: "Guru Ahli Pertama pada MAN Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 420,
    nama: "Dra JUMASIA",
    nip: "196908152022212007",
    golongan: "P3K",
    jabatan: "Guru Ahli Pertama Bidang Studi IPS pada MTsS Muhammadiyah Julubori",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 422,
    nama: "NUR ZULFAA RUSLI S.Pd",
    nip: "200011102025052009",
    golongan: "III/a",
    jabatan: "Guru Ahli Pertama pada MAN Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 531,
    nama: "MUHAMMAD FADIL ILHAM S.Si",
    nip: "199808292023211002",
    golongan: "P3K",
    jabatan: "Guru Ahli Pertama Bidang Studi Fisika MAN Insan Cendekia Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "S-1/Sarjana"
  },
  {
    no: 912,
    nama: "ONYA ABD HATALA",
    nip: "198310082014112002",
    golongan: "II/c",
    jabatan: "Operator Layanan Operasional pada Sub Bagian Tata Usaha",
    seksi: "Sub Bagian Tata Usaha",
    pendidikan: "SLTA/SMA SEDERAJAT"
  },
  {
    no: 917,
    nama: "NURASMI S.I.Kom.",
    nip: "198401212014122002",
    golongan: "II/b",
    jabatan: "Pengadministrasi Perkantoran pada KUA Kecamatan Bontomarannu",
    seksi: "Bimbingan Masyarakat Islam (Bimas)",
    pendidikan: "SLTA/SMA SEDERAJAT"
  },
  {
    no: 919,
    nama: "MUH. SYUKUR JAFAR",
    nip: "199805072025211029",
    golongan: "V",
    jabatan: "Operator Layanan Operasional pada Urusan Tata Usaha MTsN Gowa",
    seksi: "Pendidikan Madrasah (Penmad)",
    pendidikan: "SLTA/SMA SEDERAJAT"
  },
  {
    no: 942,
    nama: "KHARITSATUL JANNAH",
    nip: "200107262025212027",
    golongan: "LAIN-LAIN",
    jabatan: "Operator Layanan Operasional (PPPK Paruh Waktu) Kemenag Gowa",
    seksi: "Sub Bagian Tata Usaha",
    pendidikan: "SLTA/SMA SEDERAJAT"
  }
];

import { NEW_PEGAWAI_ROSTER_ITEMS } from './rawInputData';

const seenNips = new Set<string>();
const mergedList: PegawaiRoster[] = [];

for (const item of SEEDED_ROSTER_BASE) {
  if (!seenNips.has(item.nip)) {
    seenNips.add(item.nip);
    mergedList.push(item);
  }
}

for (const item of NEW_PEGAWAI_ROSTER_ITEMS) {
  if (!seenNips.has(item.nip)) {
    seenNips.add(item.nip);
    mergedList.push(item);
  }
}

export const PEGAWAI_ROSTER: PegawaiRoster[] = mergedList;

