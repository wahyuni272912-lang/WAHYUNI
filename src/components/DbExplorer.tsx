/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { DATABASE_BLUEPRINT } from '../data/dbBlueprint';
import { Database, Server, Cpu, FileText, Check, Copy, Share2 } from 'lucide-react';

export default function DbExplorer() {
  const [activeTableIdx, setActiveTableIdx] = useState(0);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const copyToClipboard = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => {
      setCopiedIdx(null);
    }, 2000);
  };

  return (
    <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm overflow-hidden animate-fade-in" id="db-blueprint-explorer">
      {/* Header Banner */}
      <div className="bg-[#105D38] p-4 text-white text-left">
        <div className="flex items-center space-x-2.5 mb-1">
          <Database className="w-6 h-6 text-emerald-300 animate-pulse" />
          <h2 className="text-base font-bold tracking-tight">Rancangan Arsitektur & Blueprint Database</h2>
        </div>
        <p className="text-emerald-100 max-w-2xl text-[11px] leading-relaxed font-sans">
          Dokumentasi teknis skema tabel relasional (SQL) dan struktur komponen sistem informasi cuti Kemenag Gowa sesuai standar BKN dan Kemenag RI.
        </p>
      </div>

      <div className="p-4">
        {/* Architecture Grid */}
        <div className="mb-5 text-left">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-3 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-[#105D38]" />
            Arsitektur Aplikasi & Engine Regulasi BKN
          </h3>
          <p className="text-[11px] text-slate-600 mb-3 leading-normal">
            {DATABASE_BLUEPRINT.architecture.description}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {DATABASE_BLUEPRINT.architecture.components.map((c, idx) => (
              <div key={idx} className="p-3 rounded border border-[#E2E8F0] hover:border-[#CBD5E1] bg-slate-50/50 transition-colors">
                <div className="flex items-center gap-1.5 mb-1 text-xs">
                  <span className="px-1.5 py-0.5 rounded bg-[#F0FDF4] text-[#105D38] text-[10px] font-bold font-mono">
                    {idx + 1}
                  </span>
                  <h4 className="font-extrabold text-xs text-slate-800">{c.title}</h4>
                </div>
                <div className="text-[10px] font-mono text-[#105D38] mb-1 font-semibold">{c.tech}</div>
                <p className="text-[11px] text-slate-600 leading-normal">{c.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <hr className="border-[#E2E8F0] my-4" />

        {/* Database SQL Blueprints */}
        <div className="text-left">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-3 flex items-center gap-2">
            <Database className="w-4 h-4 text-[#105D38]" />
            Blueprint Database Relasional (SQL Tables)
          </h3>
          <p className="text-[11px] text-slate-600 mb-3">
            Klik tab untuk memeriksa rancangan terperinci masing-masing tabel database dari blueprint:
          </p>

          <div className="flex flex-wrap gap-1.5 mb-3 border-b border-slate-100 pb-2">
            {DATABASE_BLUEPRINT.tables.map((t, idx) => (
              <button
                key={t.name}
                onClick={() => setActiveTableIdx(idx)}
                className={`px-3 py-1 rounded text-[10px] font-semibold font-mono transition-colors cursor-pointer ${
                  activeTableIdx === idx
                    ? 'bg-[#105D38] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>

          {/* Active Table Details */}
          {DATABASE_BLUEPRINT.tables.map((t, idx) => {
            if (idx !== activeTableIdx) return null;
            return (
              <div key={t.name} className="animate-fade-in space-y-3">
                <div className="bg-[#F0FDF4] p-3 rounded border border-emerald-100/50">
                  <h4 className="font-semibold text-[#105D38] text-xs mb-1 font-mono">
                    TABEL: {t.name}
                  </h4>
                  <p className="text-[11px] text-slate-600 leading-normal">
                    {t.description}
                  </p>
                </div>

                {/* SQL Codeblock */}
                <div className="relative rounded bg-slate-900 text-slate-200 p-3 font-mono text-xs leading-relaxed overflow-x-auto shadow-inner max-h-[250px]">
                  <button
                    onClick={() => copyToClipboard(t.sql, idx)}
                    className="absolute top-2 right-2 p-1 rounded bg-slate-800 hover:bg-slate-705 text-slate-400 hover:text-white transition-colors flex items-center gap-1 text-[9px] cursor-pointer"
                    title="Salin SQL"
                  >
                    {copiedIdx === idx ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span className="text-emerald-400 font-semibold">Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Salin SQL</span>
                      </>
                    )}
                  </button>
                  <pre className="whitespace-pre mt-4 text-[10px] leading-normal">{t.sql}</pre>
                </div>

                {/* Referential explanation */}
                {t.name === 'tb_cuti_pengajuan' && (
                  <div className="p-3 bg-emerald-50/20 rounded-lg text-xs text-slate-900 border border-[#E2E8F0] flex items-start gap-2">
                    <Share2 className="w-4 h-4 text-[#105D38] mt-0.5 shrink-0" />
                    <div>
                      <strong className="font-semibold block mb-1 text-[#105D38]">Integritas Relasional & Alur Kerja:</strong>
                      Tabel ini menggunakan foreign key <code className="font-mono bg-white px-1 py-0.5 rounded border border-indigo-100 text-[11px]">nip</code> yang berelasi ke <code className="font-mono bg-white px-1 py-0.5 rounded border border-indigo-100 text-[11px]">tb_pegawai(nip)</code>, memastikan tidak ada surat cuti palsu dari pegawai non-aktif. Atasan tujuan ditargetkan melalui <code className="font-mono bg-white px-1 py-0.5 rounded border border-indigo-100 text-[11px]">atasan_nip</code> demi kerahasiaan telaah.
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
