/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PegawaiRoster } from './pegawaiRoster';

// Raw string block preserving all tabs and structure from the user request
const RAW_EMPLOYEE_TEXT = `DAHNIAL S.Pd.,M.Si
201020509 / 198303052009121006	III/d	01/10/2024	Guru Muda pada MAN Insan Cendekia Kabupaten Gowa Provinsi Sulawesi Selatan	16/08/2018	16	5	UNHAS	2013	S-2/Magister	05/03/1983	01/04/2043	
161	HABIBA S.Ag.
150399385 / 197703122007012027	III/d	01/10/2020	Pengelola Layanan Operasional pada KUA Kecamatan Tinggimoncong Kabupaten Gowa Provinsi Sulawesi Selatan	31/07/2025	22	4	UNISMUH Makassar	1998	S-1/Sarjana	12/03/1977	01/04/2035	
162	BOHARI S.Ag
150400483 / 197104152007011030	III/d	01/04/2020	Penyuluh Agama Muda KUA Kec. Parangloe Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2016	25	4	UNIVERSITAS MUSLIM INDONESIA	1998	S-1/Sarjana	15/04/1971	01/05/2029	
163	ASRIATY S.Pd
150410026 / 198206302007102001	III/d	01/08/2025	Guru Ahli Muda / Guru Kelas pada MIS Ujung Bulo dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2021	17	4	Universitas Negeri Makassar	2012	S-1/Sarjana	30/06/1982	01/07/2042	
164	JULIATI S.Pd.I
150426108 / 197307172007102002	III/d	01/06/2024	Guru Ahli Muda Bidang Studi Al-Qur\`an Hadits pada MIS Anassappu dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2019	17	4	UIM	2009	S-1/Sarjana	17/07/1973	01/08/2033	
165	ABDUL RUSTAM S.Sos.,M.Pd
150327734 / 197309272003121002	III/d	01/10/2023	Penghulu Ahli Pertama pada Kantor Urusan Agama Palangga	01/03/2026	17	5	universitas muslim indonesia	2019	S-2/Magister	27/09/1973	01/10/2031	
166	RIZAL RAMINA S.Ag
201005374 / 197407312011011001	III/d	01/04/2025	Penghulu Ahli Muda pada KUA Kec. Barombong Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2022	25	4	IAIN Alauddin Makassar	1998	S-1/Sarjana	31/07/1974	01/08/2032	
167	MAIMUNAH S.Pd.I
150278317 / 197003071997032002	III/d	01/12/2024	Guru Ahli Muda Bidang Studi Aqidah Akhlaq pada MAS Attarbiyah Lauwa dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	21/01/2020	28	2	UIM	2003	S-1/Sarjana	07/03/1970	01/04/2030	
168	SITTI HUSNIH S.Pd.I
150307016 / 197205072000032002	III/d	01/04/2021	Guru Ahli Muda Bidang Studi Pendidikan Agama Islam MIS Ash Shalihin dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2021	24	2	STAI DDI WAL IRSYAD MAKASSAR	2008	S-1/Sarjana	07/05/1972	01/06/2032	
169	HAERUDDIN S.Ag
111014970 / 197003072009121001	III/d	01/04/2020	Guru Ahli Muda Bidang Studi Akidah Akhlaq pada MIS Arifah dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/01/2022	29	2	IAIN ALAUDDIN UJUNG PANDANG	1995	S-1/Sarjana	07/03/1970	01/04/2030	
170	ASIS S.Ag.
150387156 / 197410192006041009	III/d	01/04/2021	Guru Ahli Muda Bidang Studi IPS pada MTsN Gowa Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2021	22	4	Institut Agama Islam Negeri ( IAIN )	1999	S-1/Sarjana	19/10/1974	01/11/2034	
171	ANDI SAFRI BACHTIAR S.Fil.I
201023403 / 198411152011011015	III/d	01/06/2024	Penyuluh Agama Muda pada KUA. Kec. Barombong dilingkungan Kantor Kementerian agama Kab. Gowa Prov. Sulawesi Selatan	01/06/2019	15	4	STAI AS'ADIYAH SENGKANG	2009	S-1/Sarjana	15/11/1984	01/12/2042	
172	ABD. CHALID S.Pd.I., M.Pd.I
201011778 / 198008242009121005	III/d	01/10/2018	Guru Ahli Madya/ Kepala MIN/MIS pada MIN 2 Gowa Kabupaten Gowa Provinsi Sulawesi Selatan	01/12/2025	16	4	UIN Alauddin Makassar	2011	S-2/Magister	24/08/1980	01/09/2040	
173	HARUN S.Ag
201003239 / 197305192009011005	III/d	01/06/2024	Penyuluh Agama Muda pada KUA Kec. Biring Bulu dilingkungan Kantor Kementerian Agama Kab. Gowa Prov. Sulawesi Selatan	01/10/2018	23	4	IAIN	2000	S-1/Sarjana	19/05/1973	01/06/2031	
174	ERNAWATI SHI
200900504 / 198302112009012011	III/d	01/04/2021	Analis Hukum Ahli Muda pada Sub Bagian Tata Usaha Kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	01/11/2021	17	4	IAIN Alauddin Makassar	2005	S-1/Sarjana	11/02/1983	01/03/2041	
175	SYAIFUDDIN ACHMAD. HP S.Pd
201011986 / 198305062009121002	III/d	01/04/2018	Guru Ahli Madya Bidang Studi IPA pada MTsN Gowa Kabupaten Gowa Provinsi Sulawesi Selatan	01/12/2025	16	5	UNIVERSITAS MULAWARMAN	2006	S-1/Sarjana	06/05/1983	01/06/2043	
176	ABDULLAH S.Ag.,MA
201022028 / 197407012009011009	III/d	01/06/2024	Penyuluh Agama Muda pada KUA Kec. Barombong Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2018	23	4	UNIVERSITAS MUSLIM INDONESIA	2015	S-2/Magister	01/07/1974	01/08/2032	
177	JUMRIAH S.Ag
201022029 / 197304032009012003	III/d	01/06/2024	Penyuluh Agama Muda KUA Kec. Barombong Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2017	23	4	Universitas Muslim Indonesia	2017	S-2/Magister	03/04/1973	01/05/2031	
178	ABDUL HAKIM SPDi
150278971 / 197108271997031003	III/d	11/10/2021	Guru Ahli Muda Bidang Studi Pendidikan Agama Islam (PAI) pada SLTA Swasta Muhammadiyah Lempangan Kec. Bajeng dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/05/2012	27	2	STAIN PALOPO	2003	S-1/Sarjana	27/08/1971	01/09/2031	
179	MUSLIHA S. Pd. I
150371097 / 197312242005012004	III/d	01/06/2024	Guru Ahli Muda / Guru Kelas pada TK Aisyiyah Sungguminasa dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2018	19	4	UIN ALAUDDIN	2009	S-1/Sarjana	24/12/1973	01/01/2034	
180	NUR NAJMAH S.Pd.I
201011776 / 197904252009122002	III/d	01/04/2021	Pranata Keuangan Anggaran Pendapatan dan Belanja Negara Penyelia pada Sub Bagian Tata Usaha Kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	01/09/2024	16	4	Universitas Indonesia Timur	2008	S-1/Sarjana	25/04/1979	01/05/2037	
181	RISNAWATI NUHRI S.Pd
201011768 / 198402162009122006	III/d	01/04/2021	Guru Ahli Muda Bidang Studi Kimia pada MAS Aisyiyah Sungguminasa dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2021	16	5	Universitas Negeri Makassar	2009	S-1/Sarjana	16/02/1984	01/03/2044	
182	SOHRAH S.Pd.I
150410013 / 197112312007102003	III/d	01/11/2025	Guru Ahli Muda Bidang Studi Al-Qur\`an Hadits pada MIS Kampung Daeng dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2022	20	4	UNISMUH	2011	S-1/Sarjana	31/12/1971	01/01/2032	
183	NURNINGSI S.AP, M.A.P.
150340135 / 197603022005012001	III/d	01/04/2023	Penata Layanan Operasional (Jabatan Pelaksana) pada Sub Bagian Tata Usaha Kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	31/07/2025	16	4	STIA LAN	2018	S-2/Magister	02/03/1976	01/04/2034	
184	MUH. ALI S.Sos.I
201006403 / 197608052009011009	III/d	01/10/2021	Penghulu Ahli Muda/Kepala KUA Kec. Biringbulu Kabupaten Gowa Provinsi Sulawesi Selatan	08/07/2021	16	4	IAIN ALAUDDIN MAKASSAR	2003	S-1/Sarjana	05/08/1976	01/09/2034	
185	HADIJAH S.AG
150389664 / 197207252007012017	III/d	01/10/2021	Penata Layanan Operasional (Jabatan Pelaksana) pada Penyelenggara Syariah Kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	31/07/2025	24	6	IAIN Alauddin Ujung Pandang	1997	S-1/Sarjana	25/07/1972	01/08/2030	
186	INAYATSMI S. Pd. I
150389573 / 197311192007012014	III/d	01/04/2021	Guru Ahli Madya pada MIS dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/12/2025	17	4	STAI AL-GAZALI BULUKUMBA	2009	S-1/Sarjana	19/11/1973	01/12/2033	
187	M. YAKIN AT S.Pd.I
150328832 / 197201172003121006	III/d	01/06/2024	Guru Ahli Muda / Guru Kelas pada MIS GUPPI Babul Jihad dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2019	20	5	UMI Makassar	2009	S-1/Sarjana	17/01/1972	01/02/2032	
188	HERNA S,Ag
200900530 / 197608122009012006	III/d	01/04/2021	Guru Ahli Muda Bidang Studi Pendidikan Agama Islam (PAI) pada MTsS dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2021	17	4	IAIN ALAUDDIN UJUNG PANDANG	1998	S-1/Sarjana	12/08/1976	01/09/2036	
189	SARPIAH S.Pd.I
150307017 / 197201062000032001	III/d	01/10/2019	Guru Ahli Madya pada MIS dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/12/2025	24	2	UIN ALAUDDIN	2005	S-1/Sarjana	06/01/1972	01/02/2032	
190	MURNI S.Ag.
230013808 / 197301162014122002	III/d	01/04/2026	Guru Ahli Muda pada MTsS Attarbiyah Lauwa dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2023	21	4	IAIN Alauddin	1998	S-1/Sarjana	16/01/1973	01/02/2033	
191	ROSDIANAH S.Ag
150339485 / 197103012005012005	III/d	01/04/2021	Guru Muda (Jabatan Lama, hanya dipakai untuk riwayat) Bidang Studi Aqidah Akhlaq pada MIS dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2021	19	4	IAIN ALAUDDIN	1997	S-1/Sarjana	01/03/1971	01/04/2031	
192	MUHAMMAD ARIF S. Pd.I
150399379 / 197003022007011052	III/d	01/06/2024	Guru Ahli Pertama / Guru Kelas pada MIS Allu dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/11/2012	19	4	Universitas Muhammadiyah Makassar	2011	S-1/Sarjana	02/03/1970	01/04/2030	
193	NURDIN S.Pd.I
150398366 / 196904102007011047	III/d	01/06/2024	Guru Ahli Muda Bidang Studi Al-Qur\`an Hadits pada MIS Muhammadiyah Sicini dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2019	17	4	STAI DDI Makassar	2010	S-1/Sarjana	10/04/1969	01/05/2029	
194	HANDRIANI SHI
200900511 / 198211102009012014	III/d	01/10/2022	Penata Layanan Operasional (Jabatan Pelaksana) pada KUA Kecamatan Parangloe Kabupaten Gowa Provinsi Sulawesi Selatan	31/07/2025	17	4	STAIN Watampone	2006	S-1/Sarjana	10/11/1982	01/12/2040	
195	JAPARUDDIN S. AG.,MA
150409755 / 197502252007101002	III/d	01/04/2019	Penyuluh Agama Muda pada KUA Kec. Somba Upu Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2015	25	4	UMI Makassar	2015	S-2/Magister	25/02/1975	01/03/2033	
196	Dra SUBAEDAH
150399387 / 197009222007012019	III/d	01/04/2020	Guru Ahli Madya pada MTsS dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/12/2025	22	4	IAIN	1994	S-1/Sarjana	22/09/1970	01/10/2030	
197	MURNI S.Pd.I
150379881 / 197609272006042005	III/d	01/04/2019	Guru Muda / Guru Kelas, pada MIS GUPPI Al Khaerat Simbang dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2014	18	3	STAIN PALOPO	2006	S-1/Sarjana	27/09/1976	01/10/2036	
198	HARMIATI HAMZAH S. Pd. I
150327759 / 197901292003122002	III/d	01/06/2024	Guru Ahli Muda Bidang Studi Aqidah Akhlaq pada MIS Bontoboddia dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2019	20	5	Unismuh Makassar	2005	S-1/Sarjana	29/01/1979	01/02/2039	
199	MANTASIA S. Ag
150399268 / 197312122007012037	III/d	01/08/2024	Guru Ahli Muda Bidang Studi Sejarah Indonesia pada MAS Aisyiyah Sungguminasa dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/02/2021	22	4	IAIN ALAUDDIN UJUNG PANDANG	1997	S-1/Sarjana	12/12/1973	01/01/2034	
200	ANUGERAH S.E
150383187 / 198008242006042024	III/d	01/04/2018	Pranata Keuangan Anggaran Pendapatan dan Belanja Negara Penyelia pada Sub Bagian Tata Usaha Kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	01/09/2024	20	1	UMI MAkassar	2002	S-1/Sarjana	24/08/1980	01/09/2038	
201	RAHMAWATI S.PD
150409633 / 197503032007102001	III/d	01/04/2021	Guru Ahli Muda Bidang Studi Bahasa Indonesia pada MAS Guppi Samata dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/08/2022	23	4	Universitas Muhammadiyah Makassar	2001	S-1/Sarjana	03/03/1975	01/04/2035	
202	SUDIRMAN S.E., M.M
201014862 / 197907072011011003	III/d	01/04/2025	Perencana Ahli Muda pada Sub Bagian Tata Usaha Kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	01/01/2023	15	4	UNIVERSITAS MUSLIM INDONESIA	2014	S-2/Magister	07/07/1979	01/08/2037	
203	Drs. ABDUL JABBAR TAHUDDIN
230008898 / 197005222014111001	III/d	01/06/2024	Penyuluh Agama Ahli Muda pada KUA Kec. Bontomarannu Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2021	21	4	IAIN ALAUDDIN	1994	S-1/Sarjana	22/05/1970	01/06/2028	
204	NURINTAN S. Pd.I
201021964 / 198409282009012013	III/d	01/10/2022	Guru Ahli Muda / Guru Kelas pada MIS Bontote'ne dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2022	16	4	STAI DDI MAKASSAR	2010	S-1/Sarjana	28/09/1984	01/10/2044	
205	SUMARNI S.Pd.I
150410694 / 197804052007102001	III/d	01/06/2024	Guru Ahli Muda Bidang Studi Pendidikan Agama Islam (PAI) pada MIS Tamalalang dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2020	20	4	UIN ALAUDDIN MAKASSAR	2011	S-1/Sarjana	05/04/1978	01/05/2038	
206	MUNIR S.E
150408884 / 197805192008011012	III/d	01/04/2021	Perencana Ahli Muda pada Sub Bagian Tata Usaha Kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	01/05/2019	18	4	STIE YPUP	2003	S-1/Sarjana	19/05/1978	01/06/2036	
207	ABD. RAJAB S,Ag
200900513 / 197906132009011012	III/d	01/04/2021	Guru Muda Bidang Studi Bahasa Arab, pada MTsS Madani Alauddin dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2015	17	4	Universitas Islam Negeri Alauddin Makassar	2010	S-2/Magister	13/06/1979	01/07/2039	
208	SAENAL.R S.Pd. I
150339487 / 198105042005011003	III/d	01/04/2021	Guru Muda / Guru Kelas, pada MIS . Romang Lompoa Wil. Kec. Bajeng dilingkungan Kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2018	19	4	Universitas Muhammadiyah Makassar	2009	S-1/Sarjana	04/05/1981	01/06/2041	
209	MARSUKI S. Pd.I
150330393 / 197403142003121001	III/d	01/06/2024	Guru Ahli Muda / Guru Kelas pada MIS Guppi Al Khaerat dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2019	20	5	STAI AL-QAZALI	2009	S-1/Sarjana	14/03/1974	01/04/2034	
210	YUNIARTI S.H.I
201016793 / 197806032011012005	III/d	01/04/2023	Penata Layanan Operasional (Jabatan Pelaksana) pada Sub Bagian Tata Usaha Kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	31/07/2025	15	4	STAI YAPNAS	2009	S-1/Sarjana	03/06/1978	01/07/2036	
211	KAMAL S.Pd.I
150294261 / 197806061999031006	III/d	31/03/2021	Pranata Keuangan APBN Penyelia pada Sub Bagian Tata Usaha Kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2021	19	2	STAI Darud Dakwah Wal Irsyad Maros	2008	S-1/Sarjana	06/06/1978	01/07/2036	
212	IMRAN S.Pd
201010806 / 198412312009121006	III/d	01/04/2019	Guru Ahli Muda Bidang Studi Biologi pada MAS Arifah dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/08/2020	16	5	UNIVERSITAS NEGERI MAKASSAR	2009	S-1/Sarjana	31/12/1984	01/01/2045	
213	SABIAH. B
150327784 / 196910052003122002	III/d	01/10/2021	Guru Ahli Muda Bidang Studi Pendidikan Agama Islam pada SD Inpres Biring Panting dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2021	15	4	Universitas Muslim Indonesia	2009	S-1/Sarjana	05/10/1969	01/11/2029	
214	SITTI MAHADA S.AG
150409613 / 197207032007102001	III/d	01/10/2023	Penata Layanan Operasional (Jabatan Pelaksana) pada KUA Kecamatan Somba Upu Kabupaten Gowa Provinsi Sulawesi Selatan	31/07/2025	22	4	IAIN ALAUDDIN	1996	S-1/Sarjana	03/07/1972	01/08/2030	
215	SITI BULKIS S.Pd.I
201011995 / 197412072009122001	III/d	01/03/2026	Guru Ahli Muda pada MIS Juluatia dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2023	14	5	UNISMUH	2008	S-1/Sarjana	07/12/1974	01/01/2035	
216	SYACHRUL S.Pd.I
150409859 / 197501182007101002	III/d	01/04/2021	Guru Muda / Guru Kelas, pada pada MIS Afifah Rifa Farhana dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/08/2019	19	4	STAI DDI Polmas	2007	S-1/Sarjana	18/01/1975	01/02/2035	
217	SULTAN S. Pd
150379978 / 197212312006041061	III/d	01/10/2021	Guru Muda Bidang Studi Pendidikan Jasmani dan Kesehatan pada MIN 1 Gowa Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2018	15	1	UNM	2010	S-1/Sarjana	31/12/1972	01/01/2033	
218	FIFIN EVI YULIASTINI S. Pd.I
150313856 / 197810202000032001	III/d	01/04/2022	Guru Ahli Muda Bidang Studi Sejarah Kebudayaan Islam pada MIS Ujung Bulo dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2022	24	2	UIN ALAUDDIN	2007	S-1/Sarjana	20/10/1978	01/11/2038	
219	SALMAH TAHIR S.Pd
150398357 / 197308032007012021	III/d	01/10/2024	Guru Muda Bidang Studi Bahasa Indonesia pada MTsS Muhammadiyah Lempangan dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/12/2020	22	4	Universitas Negeri Makassar	2000	S-1/Sarjana	03/08/1972	01/09/2032	
220	FARIDA S.Ag., M.A
150399997 / 197803252007012021	III/d	01/10/2019	Pengawas Sekolah Ahli Muda SLTP/SLTA/MTs/MA MTsS pada Kelompok Jabatan Fungsional Kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	01/09/2024	22	4	Universitas Muslim Indonesia	2015	S-2/Magister	25/03/1978	01/04/2036	
221	Drs. MUH AHDIN
150274503 / 196902101995031002	III/d	01/10/2008	Penata Layanan Operasional (Jabatan Pelaksana) pada Penyelenggara Syariah Kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	31/07/2025	31	2	IAIN Palopo	1993	S-1/Sarjana	10/02/1969	01/03/2027	
222	SITTI NURBIYAH SH.
201010051 / 198104182009012009	III/d	01/10/2021	Pengadministrasi Perkantoran (Jabatan Pelaksana) pada Urusan Tata Usaha MTsN Gowa Kabupaten Gowa Provinsi Sulawesi Selatan	31/07/2025	21	4	UNISMUH	2004	S-1/Sarjana	18/04/1981	01/05/2039	
223	SUARDI S.Pd.I
150339486 / 197512012005011004	III/d	01/10/2017	Penata Layanan Operasional (Jabatan Pelaksana) pada Seksi Pendidikan Agama Islam Kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	31/07/2025	19	4	UNIV. MUHAMMADIYAH MAKASSAR	2008	S-1/Sarjana	01/12/1975	01/01/2034	
224	HASNAWIYAH S. Pd
150277901 / 197305101996032001	III/d	01/04/2020	Guru Ahli Madya pada MTsS Yapit Tonrorita dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/12/2025	28	2	YAYASAN WAKAF UNIVERSITAS MUSLIM INDONESIA	2015	S-2/Magister	10/05/1973	01/06/2033	
225	MUSTARI S.Ag
150324570 / 197604022003121009	III/d	01/04/2013	Guru Ahli Muda Bidang Studi Pendidikan Agama Islam pada SMP Muhammadiyah Limbung dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2013	22	5	IAIN ALAUDDIN	2001	S-1/Sarjana	02/04/1976	01/05/2036	
226	ASRIANI S.Pd.I
150370963 / 196612312005012021	III/d	01/06/2024	Guru Ahli Muda Bidang Studi Pendidikan Jasmani, Olahraga dan Kesehatan pada MIS Kacci-Kacci dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/02/2022	28	3	Universitas Muhammadiyah Makassar	2010	S-1/Sarjana	31/12/1966	01/01/2027	
227	PATAHUDDIN S.Pd
150374830 / 196903032005011008	III/d	01/04/2014	Guru Ahli Madya pada MAS dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/12/2025	29	4	IKIP	1997	S-1/Sarjana	03/03/1969	01/04/2029	
228	RUSNI S.Pd.I
150304742 / 197203122000032006	III/d	01/04/2020	Guru Ahli Muda Bidang Studi Pendidikan Agama Islam (PAI) pada SD Negeri Romang Polong dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2020	21	2	STAI DDI WAL IRSYAD MAKASSAR	2010	S-1/Sarjana	12/03/1972	01/04/2032	
229	IDAWATI ARSYAD S,Pd.I
200900510 / 198005022009012009	III/d	01/04/2024	Penata Layanan Operasional (Jabatan Pelaksana) pada KUA Kecamatan Bontomarannu Kabupaten Gowa Provinsi Sulawesi Selatan	31/07/2025	17	4	IAIN Alauddin Makassar	2004	S-1/Sarjana	02/05/1980	01/06/2038	
230	AMINAH CORLIN
150319161 / 197401212002122003	III/d	01/04/2019	Pengelola Layanan Operasional pada KUA Kecamatan Bajeng Barat Kabupaten Gowa Provinsi Sulawesi Selatan	31/07/2025	20	1	IAIN ALAUDDIN	1998	S-1/Sarjana	21/01/1974	01/02/2032	
231	HELMY TALIB S.E
201008402 / 197806032009122002	III/d	01/04/2025	Pranata Keuangan APBN Penyelia pada Sub Bagian Tata Usaha Kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2025	16	5	UMI Makassar	2001	S-1/Sarjana	03/06/1978	01/07/2036	
232	MUWAHIDAH IDRUS S Ag
150311341 / 197306172000032001	III/d	01/10/2021	Penata Layanan Operasional (Jabatan Pelaksana) pada Seksi Pendidikan Agama Islam Kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	31/07/2025	26	2	IAIN ALAUDDIN	1997	S-1/Sarjana	17/06/1973	01/07/2031	
233	FARIDAH HS S.Ag
150370380 / 196608252005012004	III/d	01/04/2014	Guru Muda Bidang Studi Aqidah Akhlaq, pada MAS.Pesantren Bahrul Ulum dilingkungan Kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2014	25	2	IAIN ALAUDDIN UJUNG PANDANG	1995	S-1/Sarjana	25/08/1966	01/09/2026	
234	MULIATI S. Pd. I
150339483 / 198002212005012004	III/d	01/04/2025	Guru Ahli Muda Bidang Studi Akidah Akhlaq pada MIS Sapiri Borong dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2023	19	4	STAI DARUD DAKWAH WAL-IRSYAD MAKASSAR	2007	S-1/Sarjana	21/02/1980	01/03/2040	
235	HASNAWATI S.Pd.I
150403589 / 197901232007012026	III/d	01/08/2025	Guru Ahli Muda Bidang Studi Akidah Akhlaq pada MTsS Yapit Malakaji dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2022	20	4	STAI AL-AMANAH JENEPONTO	2007	S-1/Sarjana	23/01/1979	01/02/2039	
236	SYAMSINAR LABA S.Sos
200900543 / 197001152009012003	III/d	01/04/2021	Penata Layanan Operasional (Jabatan Pelaksana) pada KUA Kecamatan Tompobullu Kabupaten Gowa Provinsi Sulawesi Selatan	31/07/2025	29	8	Universitas Hasanuddin	1997	S-1/Sarjana	15/01/1970	01/02/2028	
237	NURWAHIDAH S.PD
150410566 / 197808282007102001	III/d	01/04/2020	Guru Ahli Madya / Guru Kelas pada MIN 1 Gowa Kabupaten Gowa Provinsi Sulawesi Selatan	01/12/2025	22	4	UNM	2001	S-1/Sarjana	28/08/1978	01/09/2038	
238	JUBAEDAH S. Pd.I
150339480 / 198207182005012004	III/d	01/06/2024	Guru Muda pada MIS Tanabangka dilingkungan Kantor kementerian agama Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2018	19	4	UIM	2009	S-1/Sarjana	18/07/1982	01/08/2042	
239	ANDRI ADI MUSTIKA S.Pd., M.Pd
201023374 / 198605302011011011	III/d	01/10/2023	Guru Ahli Muda Bidang Studi Biologi pada MAN Insan Cendekia Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2019	15	4	Universitas Negeri Makassar	2014	S-2/Magister	30/05/1986	01/06/2046	
240	ENGGAR DONI KARMAWAN S.Pd.I,MA
230001903 / 197012132007011017	III/d	01/06/2024	Guru Ahli Muda Bidang Studi IPA pada MTsS Muhammadiyah Pammase dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2019	22	4	Universitas Muslim Indonesia	2015	S-2/Magister	13/12/1970	01/01/2031	
241	ANDI RAHMAH S.E
201023327 / 197506112011012001	III/d	01/04/2023	Penata Layanan Operasional (Jabatan Pelaksana) pada Sub Bagian Tata Usaha Kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	31/07/2025	25	4	STIEM Makassar	2001	S-1/Sarjana	11/06/1975	01/07/2033	
242	SALMAWATI S. Ag.
150399388 / 197406062007012036	III/d	01/04/2020	Pengawas Sekolah Ahli Muda SLTP/SLTA/MTs/MA MTsS pada Kelompok Jabatan Fungsional Kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	01/09/2024	22	4	UIN ALAUDDIN MAKASSAR	2019	S-2/Magister	06/06/1974	01/07/2032	
243	ZAINUDDIN SAFRI S.Pd.
201023376 / 198808172011011006	III/d	01/06/2024	Guru Muda Bidang Studi Fisika, pada MAS Arifah di lingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/03/2020	15	4	UNM	2010	S-1/Sarjana	17/08/1988	01/09/2048	
244	SUBHAN S.Pd.I
150372771 / 196701062005011004	III/d	01/06/2024	Guru Ahli Muda Bidang Studi Fiqih MIS Yapit Batumenteng dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/12/2015	24	1	STAI AL-AMANAH JENEPONTO	2006	S-1/Sarjana	06/01/1967	01/02/2027	
245	HANAPI S. Pd.I
150307018 / 197512022000031002	III/d	01/06/2024	Guru Ahli Muda Bidang Studi Pendidikan Agama Islam pada MTsS (MTs Guppi Al-Abrar ) dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2018	24	2	STAI YAPNAS	2005	S-1/Sarjana	02/12/1975	01/01/2036	
246	A. BASRI S.Sos.I
230050271 / 197804192010011009	III/d	01/04/2023	Penghulu Ahli Pertama pada Kantor Urusan Agama Bontonompo Selatan Kabupaten Gowa Provinsi Sulawesi Selatan	01/03/2026	21	6	IAIN Alauddin Makassar	2002	S-1/Sarjana	19/04/1978	01/05/2036	
247	SYAMSIDARNI S.PD
150409638 / 197206282007102001	III/d	01/04/2021	Guru Ahli Muda/Kepala MAN pada MAN Gowa Kabupaten Gowa Provinsi Sulawesi Selatan	23/01/2026	27	4	IKIP Ujung Pandang	1998	S-1/Sarjana	28/06/1972	01/07/2032	
248	MARSUKI S.Pd.I
150400479 / 197012232007011021	III/d	01/10/2025	Guru Ahli Muda Bidang Studi Al-Qur\`an Hadits MIS Pammase dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2023	17	4	UNISMUH	2011	S-1/Sarjana	23/12/1970	01/01/2031	
249	JUNAWID S.Pd.I
150425133 / 197405042007101007	III/d	01/08/2025	Guru Ahli Muda / Guru Kelas pada MIS Yapit Bontosunggu dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2022	20	4	STAI AL AMANAH	2007	S-1/Sarjana	04/05/1974	01/06/2034	
250	NURBIAH S. Pd. I., M. Pd.
150339488 / 197205222005012003	III/d	01/10/2021	Pengawas Sekolah Ahli Muda SLTP/SLTA/MTs/MA pada Kelompok Jabatan Fungsional Kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2021	19	4	UIN MAKASSAR	2017	S-2/Magister	22/05/1972	01/06/2030	
251	SYAMSIYAH M S.Ag
150398921 / 196908282007012045	III/d	01/10/2020	Guru Ahli Muda Bidang Studi Bahasa Arab pada MIS Madani Alauddin dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/12/2024	22	4	IAIN Alauddin Ujungpandang	1996	S-1/Sarjana	28/08/1969	01/09/2029	
252	AHMAD MUBARAK SYAM S.Hum
150319174 / 198108132002121001	III/d	01/04/2018	Pengelola Layanan Operasional pada Sub Bagian Tata Usaha Kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	31/07/2025	20	7	IAIN Alauddin Makassar	2002	S-1/Sarjana	13/08/1981	01/09/2039	
253	RINA KURNIA S.Pd
150379677 / 197507062006042010	III/d	01/04/2014	Guru Muda MAS Madani Alauddin dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/09/2013	20	1	Universitas Negeri Makassar	2016	S-2/Magister	06/07/1975	01/08/2035	
254	SURIYANTI S.Pd.I
201018466 / 197812072009012003	III/d	01/11/2025	Guru Ahli Muda / Guru Kelas MIS Tamacinna dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2020	19	4	UIM	2009	S-1/Sarjana	07/12/1978	01/01/2039	
255	SUHAEDAH S.Ag
150410332 / 197305052007102003	III/d	01/08/2024	Guru Muda Bidang Studi Bahasa Inggris, pada pada MTsS Muhammadiyah Limbung dilingkungan kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2019	22	4	IAIN Alauddin	2000	S-1/Sarjana	05/05/1973	01/06/2033	
256	ARIFUDDIN S.AG.
150387155 / 197701162006041012	III/d	31/03/2021	Guru Ahli Muda MTsN Gowa Kabupaten Gowa Provinsi Sulawesi Selatan Bidang Studi Bahasa Arab pada MTsN Gowa Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2021	21	4	Institut Agama Islam Negeri ( IAIN ) Makassar	2001	S-1/Sarjana	16/01/1977	01/02/2037	
257	PUTRIANI S.Ag
230001893 / 197504252009102003	III/d	01/06/2024	Penyuluh Agama Ahli Muda KUA Kec. Bontomarannu Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2018	21	4	IAIN ALAUDDIN	1998	S-1/Sarjana	25/04/1975	01/05/2033	
258	RUSLAN S.Ag
150340088 / 197106042005011018	III/d	01/10/2017	Penghulu Hakli Muda pada KUA Kec. Tombolopao Kabupaten Gowa Provinsi Sulawesi Selatan	26/03/2025	21	4	IAIN Alauddin Ujung Pandang	1997	S-1/Sarjana	04/08/1971	01/09/2029	
259	MUHAMMAD ARSYAD S SH
150379351 / 197102122006041011	III/d	01/04/2020	Kepala Urusan Tata Usaha (MAN/MTsN) pada MAN Insan Cendekia Kabupaten Gowa Provinsi Sulawesi Selatan	23/01/2026	20	1	UNIVERSITAS HASANUDDIN	1997	S-1/Sarjana	12/02/1971	01/03/2029	
260	ST NAFSAH S.Ag
150318270 / 197307052001122002	III/d	01/04/2014	Penata Layanan Operasional (Jabatan Pelaksana) pada Seksi Pendidikan Diniyah dan Pondok Pesantren Kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	31/07/2025	24	5	IAIN Alauddin	1996	S-1/Sarjana	05/07/1973	01/08/2031	
261	JUMIATI S.Pd
150410306 / 198201032007102001	III/d	01/04/2021	Guru Ahli Muda Bidang Studi Bahasa Inggris pada MTsN Gowa Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2021	20	1	UNISMUH Makassar	2006	S-1/Sarjana	03/01/1982	01/02/2042	
262	MAULIDA S.H
150340139 / 197702272005012004	III/d	01/04/2024	Pengelola Layanan Operasional pada KUA Kecamatan Bajeng Kabupaten Gowa Provinsi Sulawesi Selatan	31/07/2025	16	4	Universitas Satria Makassar	2010	S-1/Sarjana	27/02/1977	01/03/2035	
263	MUH. SUAIB S.Ag.,M.Pd.I
201014846 / 197112182011011001	III/d	01/04/2021	Penghulu Ahli Muda pada KUA Kec. Bajeng Kabupaten Gowa Provinsi Sulawesi Selatan	26/03/2025	28	4	Universitas Muhammadiyah Makassar	2013	S-2/Magister	18/12/1971	01/01/2030	
264	KASIPAH S. Pd. I
150383545 / 196803042006042012	III/d	01/06/2024	Guru Muda / Guru Kelas, pada pada MIS Katinting dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2019	20	5	UNIversitas Muhammadiyah Makassar	2010	S-1/Sarjana	04/03/1968	01/04/2028	
265	RAHMAWATI S. Pd.I
150410022 / 197607182007102002	III/d	01/06/2024	Guru Ahli Muda / Guru Kelas pada MIS Muhammadiyah Pammase dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2019	20	4	Yayasan Perguruan Tinggi Al-Gazali UIM Makassar	2009	S-1/Sarjana	18/07/1976	01/08/2036	
266	SITTI HAJIAH SARRA YUSUF S.Pd.I
150410025 / 197412272007102001	III/d	01/11/2025	Guru Ahli Muda / Guru Kelas pada MIS Para'malengu dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2023	17	4	UIN Alauddin Makassar	2009	S-1/Sarjana	27/12/1974	01/01/2035	
267	SUKMAWATI S.Pd.I., M.Pd.
150327731 / 197808072003122002	III/d	01/04/2022	Guru Ahli Muda Bidang Studi Fiqih pada MIS Ujung Bulo dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2022	20	5	STAI DDI MAKASSAR	2002	S-1/Sarjana	07/08/1978	01/09/2038	
268	SITTI MARYAM S.Ag
150409629 / 197408122007102002	III/d	01/10/2019	Guru Ahli Muda Bidang Studi Al-Qur\`an Hadits pada MAS Muhammadiyah Limbung dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2016	23	4	UNIVERSITAS NEGERI MAKASSAR	2012	S-2/Magister	12/08/1974	01/09/2034	
269	Dr. MASNIATI S.Ag.,M.Pd.I
201003252 / 197104172009012001	III/d	01/10/2018	Penyuluh Agama Ahli Muda pada KUA Kec. Somba Upu Kabupaten Gowa Provinsi Sulawesi Selatan	01/06/2022	21	4	UIN ALAUDDIN MAKASSAR	2017	S-3/Doktor	17/04/1971	01/05/2029	
270	ROSMIYATI S.Pd.I
150410673 / 197108152007102001	III/d	01/10/2022	Guru Ahli Muda / Guru Kelas pada MIS Bonto Te ne dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2022	17	4	STAI DDI MAKASSAR	2010	S-1/Sarjana	15/08/1971	01/09/2031	
271	ABD MALIK S.Pd
150379088 / 197108302006041007	III/d	01/04/2019	Pengawas Sekolah Ahli Muda SLTP/SLTA/MTs/MA pada Kelompok Jabatan Fungsional Kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2020	20	1	UNISMUH	1999	S-1/Sarjana	30/08/1971	01/09/2029	
272	ST. SYARIFAH FATIMAH S. AG
150399386 / 197403102007012033	III/d	01/10/2021	Guru Muda Bidang Studi Bahasa Arab, pada SMK Negeri 3 Gowa dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2018	22	4	IAIN Alauddin	1997	S-1/Sarjana	10/03/1974	01/04/2034	
273	ST. NURJANNAH S.Pd.I
150399389 / 197202182007012010	III/d	01/10/2023	Guru Muda Bidang Studi Pendidikan Agama Islam (PAI), pada pada MIS Tanabangka dilingkungan Kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2019	19	2		2009	S-1/Sarjana	18/02/1972	01/03/2032	
274	SUKAESIH S.HI, M.Pd.
200900575 / 197905122009011011	III/d	01/04/2021	Pranata Keuangan Anggaran Pendapatan dan Belanja Negara Penyelia pada Urusan Tata Usaha MAN Insan Cendekia Gowa Kabupaten Gowa Provinsi Sulawesi Selatan	01/09/2024	17	4	Universitas Negeri Makassar	2016	S-2/Magister	12/05/1979	01/06/2037	
275	NUR ASIA S.Pd.I
150307015 / 197601122000032001	III/d	01/10/2017	Guru Ahli Muda Bidang Studi Pendidikan Agama Islam pada SD Negeri Bocci dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2017	24	2	UMI	2009	S-1/Sarjana	12/01/1976	01/02/2036	
276	TIKA S.Pd.I
150373883 / 196607172005011004	III/d	01/04/2019	Guru Ahli Muda Bidang Studi Bahasa Arab pada MAS Al- Falah Guppi Sapakeke dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/01/2023	24	1	IAIN ALAUDDIN	1993	S-1/Sarjana	17/07/1966	01/08/2026	
277	NUR FADHLY MANSYUR S.Pd
201016032 / 198807082011011003	III/d	01/04/2026	Guru Ahli Muda Bidang Studi Pendidikan Jasmani, Olahraga dan Kesehatan pada MIN 1 Gowa Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2021	14	10	UNM Makassar	2010	S-1/Sarjana	08/07/1988	01/08/2048	
278	ABD MUIN S.Pd.I
150339492 / 198001022005011005	III/d	01/06/2024	Guru Muda pada SD Inpres Sangkarana Kec. Tombolo dilingkungan Kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2017	19	4	UNIVERSITAS MUSLIM INDONESIA	2009	S-1/Sarjana	02/01/1980	01/02/2040	
279	MASHURI S.Pd. M.Pd.I
150339862 / 197312312005011032	III/d	01/10/2022	Analis Sumber Daya Manusia Aparatur Ahli Pertama pada Kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	01/03/2026	16	4	Universitas Islam Makassar	2013	S-2/Magister	31/12/1973	01/01/2032	
280	M SYACHRIR S. HI
150319818 / 197806042003011001	III/d	01/08/2024	Penghulu Ahli Muda/Kepala pada KUA Kec. Parangloe Kabupaten Gowa Provinsi Sulawesi Selatan	26/03/2025	18	5	STAI DDI MAKASSAR	2010	S-1/Sarjana	04/06/1978	01/07/2036	
281	INDRIYANTI S.Pd.I.,M.Pd.i
150400478 / 197504272007012025	III/d	01/04/2021	Pengawas Sekolah Ahli Muda SLTP/SLTA/MTs/MA pada Kelompok Jabatan Fungsional Kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	01/09/2024	17	4	Universitas Muhammadiyah Makassar	2013	S-2/Magister	27/04/1975	01/05/2033	
282	SUARNY S.Pd.
200900550 / 198105272009012008	III/d	01/06/2024	Penata Layanan Operasional (Jabatan Pelaksana) pada Urusan Tata Usaha MTsN Gowa Kabupaten Gowa Provinsi Sulawesi Selatan	31/07/2025	17	4	UNM	2006	S-1/Sarjana	27/05/1981	01/06/2039	
283	FITRIADI S.Ag
150412301 / 197602042007102002	III/d	01/04/2021	Guru Ahli Muda Bidang Studi PPKN pada MAN Gowa Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2021	21	4	IAIN ALAUDDIN MAKASSAR	2001	S-1/Sarjana	04/02/1976	01/03/2036	
284	HASLINDAH S.Pd.I
150410028 / 197605012007102002	III/d	01/08/2025	Guru Ahli Muda Guru Kelas pada MIS Bontobiraeng Kec. Tompobulu dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2021	17	4	STAI DDI Jeneponto	2010	S-1/Sarjana	01/05/1976	01/06/2036	
285	RUSDI AZIS S.AG.
150426961 / 197510062007101002	III/d	01/10/2021	Penyuluh Agama Ahli Muda pada KUA Kec. Bajeng Barat Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2021	24	4	IAIN ALAUDDIN	1999	S-1/Sarjana	06/10/1975	01/11/2033	
286	ARMIN YUSUF S.Pd.I.
150431388 / 197201202007101003	III/d	01/04/2020	Guru Ahli Muda Bidang Studi Sejarah Kebudayaan Islam pada MIS Yapit Lembangbu'ne dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	28/03/2014	21	4	unuversitas muhammadiyah makassar	2004	S-1/Sarjana	20/01/1972	01/02/2032	
287	MULIADIN S.Ag
150381935 / 197001012006041001	III/d	01/12/2024	Penghulu Ahli Muda pada KUA Kec. Palangga Kabupaten Gowa Provinsi Sulawesi Selatan	01/03/2022	24	7	IAIN ALAUDDIN	1994	S-1/Sarjana	01/01/1970	01/02/2028	
288	NURHAYATI S.Pd.I
150383546 / 196905052006042022	III/c	01/10/2022	Guru Ahli Muda Guru Kelas pada MIS Likuboddong dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2022	20	5	UNISMUH	2010	S-1/Sarjana	05/05/1969	01/06/2029	
289	RUSTAN S,Pd
200900579 / 198312312009011032	III/c	01/10/2020	Guru Ahli Muda Bidang Studi Fisika pada MAS Madani Alauddin dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2020	17	4	UIN ALAUDDIN MAKASSAR	2008	S-1/Sarjana	31/12/1983	01/01/2044	
290	ROHANI S.H.I
150339861 / 197303032005012007	III/c	01/04/2024	Penata Layanan Operasional (Jabatan Pelaksana) pada KUA Kecamatan Parigi Kabupaten Gowa Provinsi Sulawesi Selatan	31/07/2025	16	4	STAI DDI Makassar	2013	S-1/Sarjana	03/03/1973	01/04/2031	
291	RIDHAYANI A.Md
230059825 / 198108182007012016	III/c	01/04/2021	Pengelola Layanan Operasional pada Seksi Bimbingan Masyarakat Islam Kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	31/07/2025	20	0	POLITEKNIK NEGERI UJUNG PANDANG	2004	Diploma III/Sarjana Muda	18/08/1981	01/09/2039	
292	HERLINA S.Sos.I
230013847 / 197805022014122006	III/c	01/10/2023	Pengelola Layanan Operasional pada KUA Kecamatan Bontomarannu Kabupaten Gowa Provinsi Sulawesi Selatan	31/07/2025	21	4	IAIN Alauddin	2002	S-1/Sarjana	02/05/1978	01/06/2036	
293	JAZULI ELMAKMURY THAYYEB S.Sos.I
200904363 / 197507252009011010	III/c	01/10/2022	Penyuluh Agama Ahli Muda pada KUA Kec. Bajeng Kabupaten Gowa Provinsi Sulawesi Selatan	01/12/2024	17	4	Univ Islam Makassar	2002	S-1/Sarjana	25/07/1975	01/08/2033	
294	RAHMAT HIDAYAT M YUSUF S.H
150367963 / 197609052005011007	III/c	01/10/2022	Penata Layanan Operasional (Jabatan Pelaksana) pada KUA Kecamatan Bajeng Kabupaten Gowa Provinsi Sulawesi Selatan	31/07/2025	16	4	Universitas Satria Makassar	2012	S-1/Sarjana	05/09/1976	01/10/2034	
295	MUH. RUSDI S.HI., M.Pd.I
230001290 / 197806082009121001	III/c	01/04/2019	Operator Layanan Operasional (Jabatan Pelaksana) pada KUA Kecamatan Pattalassang Kabupaten Gowa Provinsi Sulawesi Selatan	31/07/2025	16	5	UIN Alauddin	2011	S-2/Magister	08/06/1978	01/07/2036	
296	LA TIMU S.Sos
230008747 / 197012312014111009	III/c	01/04/2024	Pengelola Layanan Operasional pada KUA Kecamatan Palangga Kabupaten Gowa Provinsi Sulawesi Selatan	31/07/2025	21	4	UNIVERSITAS MUH. MAKASSAR	1999	S-1/Sarjana	31/12/1970	01/01/2029	
297	SUHAENA S.Pd.I
201011997 / 198509222009122004	III/c	01/04/2021	Guru Ahli Muda / Guru Kelas pada MIS Romanglompoa dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2021	14	4	Unismuh Makassar	2010	S-1/Sarjana	22/09/1985	01/10/2045	
298	Dra. ST. MUSYAWARAH
230013800 / 196706122014122002	III/c	01/10/2022	Guru Ahli Muda Bidang Studi Bahasa Indonesia pada MAS Muh Cambajawaya dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2022	21	4	UNISMUH Makassar	1992	S-1/Sarjana	12/06/1967	01/07/2027	
299	SRI RAHMI S.Pd
201010800 / 198507172009122006	III/c	01/04/2024	Pengolah Data dan Informasi pada KUA Kecamatan Somba Upu Kabupaten Gowa Provinsi Sulawesi Selatan	31/07/2025	16	5	Universitas Negeri Makassar	2007	S-1/Sarjana	17/07/1985	01/08/2043	
300	SUPRIATI S.Pd.I
150399227 / 197212252007012032	III/c	01/10/2022	Guru Ahli Muda / Guru Kelas pada MIN 2 Gowa Kabupaten Gowa Provinsi Sulawesi Selatan	01/10/2022	20	4	UIN Alauddin	2009	S-1/Sarjana	25/12/1972	01/01/2033	
301	RAHMAH SALEH S.Pdi
150295987 / 197211191999032001	III/c	01/10/2022	Penata Layanan Operasional (Jabatan Pelaksana) pada MIN 1 Gowa Kabupaten Gowa Provinsi Sulawesi Selatan	31/07/2025	25	2	UIT Makassar	2008	S-1/Sarjana	19/11/1972	01/12/2030	
302	DIAH OCTARINI SHI
201012069 / 198010242009122004	III/c	01/04/2020	Analis Pengelolaan Keuangan APBN Ahli Pertama pada Urusan Tata Usaha MAN Insan Cendekia Gowa Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2025	16	5	ISID Gontor	2004	S-1/Sarjana	24/10/1980	01/11/2038	
303	DJUSRI S.Sos.
230021942 / 197007201996031005	III/c	01/04/2024	Penata Layanan Operasional (Jabatan Pelaksana) pada Seksi Pendidikan Diniyah dan Pondok Pesantren Kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	31/07/2025	22	2	Universitas Satria Makassar	2012	S-1/Sarjana	20/07/1970	01/08/2028	
304	JUMIATI N A.Md.Rad
230059661 / 197603232006042006	III/c	01/10/2019	Pengolah Data dan Informasi pada KUA Kecamatan Bontomarannu Kabupaten Gowa Provinsi Sulawesi Selatan	31/07/2025	18	1	AKADEMI TEKNIK RADIODIAGNOSTIK DAN RADIOTERAPI MUH	1999	Diploma III/Sarjana Muda	23/03/1976	01/04/2034	
305	MARDIANA ZAINUDDIN S.Pd
230031204 / 198502222019032006	III/b	01/04/2023	Guru Ahli Pertama pada MTsN Gowa Kabupaten Gowa Provinsi Sulawesi Selatan	01/02/2026	7	2	UNIVERSITAS MUHAMMADIYAH MAKASSAR	2012	S-1/Sarjana	22/02/1985	01/03/2045	
306	IBRAHIM S.Pd
230034246 / 198910102019031016	III/b	01/04/2023	Guru Ahli Pertama pada MAN Gowa Kabupaten Gowa Provinsi Sulawesi Selatan	01/02/2026	7	2	UNIVERSITAS MUHAMMADIYAH MAKASSAR	2016	S-1/Sarjana	10/10/1989	01/11/2049	
307	JUSRIADI S.Sos
201023389 / 198711202011011009	III/b	01/04/2014	Penyuluh Agama Pertama KUA Kec. Bajeng Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2016	15	4	Universitas Islam Negeri Alauddin Makassar	2012	S-2/Magister	20/11/1987	01/12/2045	
308	NURSYAMSI S. Pd.I
150399377 / 197405032007012016	III/b	01/04/2024	Guru Ahli Pertama / Guru Kelas MIS Ballatabbua dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2018	17	4	Universitas Islam Negeri Alauddin Makassar	2015	S-1/Sarjana	03/05/1974	01/06/2034	
309	ST. NUR KHOLIDAH S.H
230042244 / 199102092020122013	III/b	01/12/2024	Penyuluh Hukum Ahli Pertama pada Kantor Kementerian Agama Kabupaten Gowa Provinsi Sulawesi Selatan	01/04/2026	5	5	Universitas Muslim Indonesia	2013	S-1/Sarjana	09/02/1991	01/03/2049	
310	MARLINA S. Pd.I
150410006 / 198310012007102001	III/b	01/04/2018	Guru Ahli Muda pada / Guru Kelas pada MIS dilingkungan Kabupaten Gowa Provinsi Sulawesi Selatan	01/12/2025	20	4	UNISMUH MAKASSAR	2011	S-1/Sarjana	01/10/1983	01/11/2043`;

import { RAW_EMPLOYEE_TEXT_PART2 } from './rawInputDataPart2';
import { RAW_EMPLOYEE_TEXT_PART3 } from './rawInputDataPart3';
import { RAW_EMPLOYEE_TEXT_PART4 } from './rawInputDataPart4';
import { RAW_EMPLOYEE_TEXT_PART5 } from './rawInputDataPart5';
import { RAW_EMPLOYEE_TEXT_PART6 } from './rawInputDataPart6';

// Robust runtime parser implementation to unpack text entries safely
export function parseNewEmployees(customText?: string): PegawaiRoster[] {
  const textToParse = customText !== undefined ? customText : RAW_EMPLOYEE_TEXT;
  const lines = textToParse.trim().split('\n').map(l => l.trim()).filter(l => l.length > 0);
  const list: PegawaiRoster[] = [];

  // Start numbering implicitly as index 160, and use parsed indices from label lines
  let currentNo = 160;

  for (let i = 0; i < lines.length; i += 2) {
    if (i + 1 >= lines.length) break;

    const nameLine = lines[i];
    const detailsLine = lines[i + 1];

    // Determine Index and Name
    let nama = nameLine;
    const numberMatch = nameLine.match(/^(\d+)[\s\t]+(.*)$/);
    if (numberMatch) {
      currentNo = parseInt(numberMatch[1], 10);
      nama = numberMatch[2].trim();
    } else {
      nama = nameLine.trim();
    }

    // Split using tab first, with a multi-space regex fallback
    let cols = detailsLine.split('\t').map(c => c.trim());
    if (cols.length < 5) {
      cols = detailsLine.split(/\s{2,}/).map(c => c.trim());
    }

    if (cols.length < 4) continue;

    // Parse NIP (the 18-character digit at the end of col 0)
    const nipParts = cols[0].split('/').map(n => n.trim().replace(/\s+/g, ''));
    const nip = nipParts[nipParts.length - 1] || cols[0];

    const golongan = cols[1] || 'III/b';
    const jabatan = cols[3] || 'Pegawai';
    const pendidikan = cols[9] || 'S-1/Sarjana';

    // Map Jabatan to official Roster Seksi types
    const jabLower = jabatan.toLowerCase();
    let seksi = "Sub Bagian Tata Usaha";

    if (
      jabLower.includes('kua kecamatan') || 
      jabLower.includes('penyuluh agama') || 
      jabLower.includes('penghulu') || 
      jabLower.includes('kua kec') ||
      jabLower.includes('bimbingan masyarakat')
    ) {
      seksi = "Bimbingan Masyarakat Islam (Bimas)";
    } else if (
      jabLower.includes('man ') || 
      jabLower.includes('mis ') || 
      jabLower.includes('mtsn') || 
      jabLower.includes('mtss') || 
      jabLower.includes('madrasah') || 
      jabLower.includes('min ') || 
      jabLower.includes('mas ') ||
      jabLower.includes('guru kelas') ||
      jabLower.includes('guru ahli') ||
      jabLower.includes('guru muda') ||
      jabLower.includes('guru pertama')
    ) {
      if (
        jabLower.includes('sd negeri') || 
        jabLower.includes('sd inpres') || 
        jabLower.includes('smp ') || 
        jabLower.includes('slta ') || 
        (jabLower.includes('pendidikan agama islam') && !jabLower.includes('mis ') && !jabLower.includes('mts') && !jabLower.includes('mas '))
      ) {
        seksi = "Pendidikan Agama Islam (PAIS)";
      } else {
        seksi = "Pendidikan Madrasah (Penmad)";
      }
    } else if (jabLower.includes('pengawas sekolah') || jabLower.includes('kelompok jabatan fungsional')) {
      seksi = "Kelompok Jabatan Fungsional";
    } else if (jabLower.includes('zakat') || jabLower.includes('wakaf') || jabLower.includes('syariah')) {
      seksi = "Penyelenggara Zakat Wakaf";
    } else if (jabLower.includes('diniyah') || jabLower.includes('pondok pesantren') || jabLower.includes('pontren')) {
      seksi = "Pendidikan Diniyah dan Pondok Pesantren";
    }

    list.push({
      no: currentNo,
      nama,
      nip,
      golongan,
      jabatan,
      seksi,
      pendidikan
    });
  }

  return list;
}

export const NEW_PEGAWAI_ROSTER_ITEMS = [
  ...parseNewEmployees(),
  ...parseNewEmployees(RAW_EMPLOYEE_TEXT_PART2),
  ...parseNewEmployees(RAW_EMPLOYEE_TEXT_PART3),
  ...parseNewEmployees(RAW_EMPLOYEE_TEXT_PART4),
  ...parseNewEmployees(RAW_EMPLOYEE_TEXT_PART5),
  ...parseNewEmployees(RAW_EMPLOYEE_TEXT_PART6)
];
