import React, { useState } from 'react';
import {
  Upload, Download, FileText, CheckCircle,
  AlertTriangle, Clock, X, Eye, RefreshCw, File
} from 'lucide-react';
import { Topbar } from '../components/layout/Topbar';
import { importHistorique, exportHistorique } from '../data/mockData';
import type { ImportStatus, ExportStatus, ExportFormat } from '../types';

const IMP_STATUS_CFG: Record<ImportStatus, { bg: string; text: string; dot: string; label: string }> = {
  EN_COURS:  { bg: '#fef3c7', text: '#92400e', dot: '#f59e0b', label: 'En cours' },
  TERMINE:   { bg: '#daf0e6', text: '#1a5c38', dot: '#2d8653', label: 'Terminé' },
  ERREUR:    { bg: '#fdecea', text: '#9b1c1c', dot: '#ef4444', label: 'Erreur' },
  ANNULE:    { bg: '#f0f2f5', text: '#5a6478', dot: '#a8b0be', label: 'Annulé' },
};

const EXP_STATUS_CFG: Record<ExportStatus, { bg: string; text: string; dot: string; label: string }> = {
  EN_COURS: { bg: '#fef3c7', text: '#92400e', dot: '#f59e0b', label: 'En cours' },
  GENERE:   { bg: '#daf0e6', text: '#1a5c38', dot: '#2d8653', label: 'Généré ✓' },
  ERREUR:   { bg: '#fdecea', text: '#9b1c1c', dot: '#ef4444', label: 'Erreur' },
};

function StatusTag({ status, cfg }: { status: string; cfg: Record<string, any> }) {
  const c = cfg[status];
  if (!c) return <span style={{ fontSize: '11px', color: '#8490a0' }}>{status}</span>;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', backgroundColor: c.bg, color: c.text, padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 500 }}>
      <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: c.dot }} />
      {c.label}
    </span>
  );
}

type Tab = 'imports' | 'exports';

const IMPORT_TYPES = ['Artisans', 'Structures', 'Entreprises artisanales', 'Référentiel métiers', 'Cotisations', 'Utilisateurs'];
const EXPORT_TYPES = ['Artisans validés', 'Dossiers artisans', 'Structures', 'Cotisations', 'Cartes Artisan', "Journal d'audit", 'Reporting', 'Utilisateurs'];
const EXPORT_FORMATS: ExportFormat[] = ['CSV', 'XLSX', 'PDF', 'JSON'];

export function AdminImportExportPage() {
  const [tab, setTab] = useState<Tab>('imports');
  const [selectedImport, setSelectedImport] = useState<string | null>(null);
  const [impType, setImpType] = useState(IMPORT_TYPES[0]);
  const [expType, setExpType] = useState(EXPORT_TYPES[0]);
  const [expFormat, setExpFormat] = useState<ExportFormat>('XLSX');
  const [dragOver, setDragOver] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  const fd = (d: string) => new Date(d).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' });

  const kpiImp = {
    total: importHistorique.length,
    enCours: importHistorique.filter(i => i.status === 'EN_COURS').length,
    termines: importHistorique.filter(i => i.status === 'TERMINE').length,
    erreurs: importHistorique.filter(i => i.status === 'ERREUR').length,
    totalLignes: importHistorique.reduce((s, i) => s + i.nbLignesTotal, 0),
    totalErreurs: importHistorique.reduce((s, i) => s + i.nbErreurs, 0),
  };

  const selectedImpRecord = importHistorique.find(i => i.id === selectedImport);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar
        breadcrumb={['PGMA', 'Administration', 'Import / Export']}
        actions={
          <div style={{ display: 'flex', gap: '6px' }}>
            <button onClick={() => setTab('imports')}
              style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '6px 12px', border: '1px solid #a0d8b8', borderRadius: '5px', backgroundColor: tab === 'imports' ? '#f0faf4' : '#fff', fontSize: '12px', cursor: 'pointer', color: '#1e6b40', fontWeight: tab === 'imports' ? 600 : 400 }}>
              <Upload size={12} /> Imports
            </button>
            <button onClick={() => setTab('exports')}
              style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '6px 12px', border: '1px solid #d0d5de', borderRadius: '5px', backgroundColor: tab === 'exports' ? '#f7f8fa' : '#fff', fontSize: '12px', cursor: 'pointer', color: '#3d4554', fontWeight: tab === 'exports' ? 600 : 400 }}>
              <Download size={12} /> Exports
            </button>
          </div>
        }
      />

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* Header */}
        <div style={{ padding: '16px 24px', backgroundColor: '#fff', borderBottom: '1px solid #e0e3e8' }}>
          <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#1e2329', marginBottom: '3px' }}>Import / Export administratif</h1>
          <p style={{ fontSize: '12px', color: '#5a6478' }}>Chargement en masse, extraction et suivi des flux de données — PGMA</p>

          {/* Tabs */}
          <div style={{ display: 'flex', marginTop: '12px' }}>
            {[
              { key: 'imports' as Tab, label: 'Gestion des imports', icon: Upload },
              { key: 'exports' as Tab, label: 'Gestion des exports', icon: Download },
            ].map(t => {
              const Icon = t.icon;
              return (
                <button key={t.key} onClick={() => setTab(t.key)}
                  style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '9px 16px', border: 'none', backgroundColor: 'transparent', cursor: 'pointer', fontSize: '12px', fontWeight: tab === t.key ? 700 : 400, color: tab === t.key ? '#1e6b40' : '#5a6478', borderBottom: tab === t.key ? '2px solid #1e6b40' : '2px solid transparent', marginBottom: '-1px' }}>
                  <Icon size={13} /> {t.label}
                  {t.key === 'imports' && kpiImp.enCours > 0 && (
                    <span style={{ backgroundColor: '#d97706', color: '#fff', fontSize: '9px', fontWeight: 700, padding: '1px 5px', borderRadius: '8px' }}>{kpiImp.enCours}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ padding: '16px 24px' }}>

          {/* ═══ IMPORTS ═══════════════════════════════════════════════════ */}
          {tab === 'imports' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '16px', alignItems: 'start' }}>
              {/* Left: KPI + history */}
              <div>
                {/* KPI */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '8px', marginBottom: '14px' }}>
                  {[
                    { label: 'Total imports', value: kpiImp.total, color: '#1e2329' },
                    { label: 'En cours', value: kpiImp.enCours, color: '#d97706' },
                    { label: 'Terminés', value: kpiImp.termines, color: '#1e6b40' },
                    { label: 'En erreur', value: kpiImp.erreurs, color: '#c0392b' },
                    { label: 'Lignes traitées', value: kpiImp.totalLignes.toLocaleString('fr-FR'), color: '#2563eb' },
                    { label: 'Erreurs total', value: kpiImp.totalErreurs, color: '#ef4444' },
                  ].map(k => (
                    <div key={k.label} style={{ backgroundColor: '#fff', border: '1px solid #e0e3e8', borderTop: `2px solid ${k.color}`, borderRadius: '5px', padding: '8px 10px' }}>
                      <div style={{ fontSize: '10px', color: '#8490a0', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '3px', lineHeight: 1.3 }}>{k.label}</div>
                      <div style={{ fontSize: typeof k.value === 'string' ? '12px' : '18px', fontWeight: 700, color: k.color }}>{k.value}</div>
                    </div>
                  ))}
                </div>

                {/* History table */}
                <div style={{ backgroundColor: '#fff', border: '1px solid #e0e3e8', borderRadius: '6px', overflow: 'hidden' }}>
                  <div style={{ padding: '9px 14px', backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#8b5e3c', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Historique des imports</span>
                    <button style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '4px 8px', border: '1px solid #d0d5de', borderRadius: '4px', backgroundColor: '#fff', fontSize: '11px', cursor: 'pointer', color: '#5a6478' }}>
                      <RefreshCw size={10} /> Actualiser
                    </button>
                  </div>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                    <thead>
                      <tr style={{ backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8' }}>
                        {['Type', 'Fichier', 'Date', 'Initié par', 'Lignes', 'Erreurs', 'Durée', 'Statut', 'Actions'].map(h => (
                          <th key={h} style={{ padding: '6px 10px', textAlign: 'left', fontWeight: 600, color: '#5a6478', fontSize: '10px', whiteSpace: 'nowrap', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {importHistorique.map((imp, i) => (
                        <tr key={imp.id}
                          style={{ borderBottom: i < importHistorique.length - 1 ? '1px solid #f0f2f5' : 'none', backgroundColor: selectedImport === imp.id ? '#f0faf4' : 'transparent' }}
                          onMouseEnter={e => { if (selectedImport !== imp.id) (e.currentTarget as HTMLElement).style.backgroundColor = '#f9fafb'; }}
                          onMouseLeave={e => { if (selectedImport !== imp.id) (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent'; }}
                        >
                          <td style={{ padding: '8px 10px' }}>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', backgroundColor: '#faf3eb', color: '#7c4a2d', padding: '2px 6px', borderRadius: '3px', fontSize: '10px', fontWeight: 600, border: '1px solid #d4a882' }}>
                              <FileText size={9} /> {imp.type}
                            </span>
                          </td>
                          <td style={{ padding: '8px 10px', fontSize: '11px', color: '#1e6b40', fontFamily: 'monospace', maxWidth: '140px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={imp.fichier}>
                            {imp.fichier}
                          </td>
                          <td style={{ padding: '8px 10px', fontSize: '11px', color: '#5a6478', whiteSpace: 'nowrap' }}>{fd(imp.date)}</td>
                          <td style={{ padding: '8px 10px', fontSize: '11px', color: '#1e2329', whiteSpace: 'nowrap' }}>{imp.initiePar}</td>
                          <td style={{ padding: '8px 10px', textAlign: 'center' }}>
                            <div style={{ fontSize: '11px' }}>
                              <span style={{ color: '#1e6b40', fontWeight: 600 }}>{imp.nbLignesValides}</span>
                              <span style={{ color: '#a8b0be' }}>/{imp.nbLignesTotal}</span>
                            </div>
                          </td>
                          <td style={{ padding: '8px 10px', textAlign: 'center' }}>
                            <span style={{ fontSize: '11px', fontWeight: 600, color: imp.nbErreurs > 0 ? '#c0392b' : '#1e6b40' }}>
                              {imp.nbErreurs}
                            </span>
                          </td>
                          <td style={{ padding: '8px 10px', fontSize: '11px', color: '#5a6478', whiteSpace: 'nowrap' }}>{imp.duree || '—'}</td>
                          <td style={{ padding: '8px 10px' }}>
                            <StatusTag status={imp.status} cfg={IMP_STATUS_CFG} />
                          </td>
                          <td style={{ padding: '8px 10px' }}>
                            {imp.nbErreurs > 0 && (
                              <button
                                onClick={() => setSelectedImport(selectedImport === imp.id ? null : imp.id)}
                                title="Voir les erreurs"
                                style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '4px 8px', border: '1px solid #f5c6c2', borderRadius: '4px', backgroundColor: '#fdecea', fontSize: '11px', cursor: 'pointer', color: '#c0392b', fontWeight: 500 }}>
                                <AlertTriangle size={10} /> {imp.nbErreurs} err.
                              </button>
                            )}
                            {imp.status === 'EN_COURS' && (
                              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: '#d97706' }}>
                                <Clock size={10} />
                                {Math.round((imp.nbLignesValides / imp.nbLignesTotal) * 100)}%
                              </div>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {/* Error detail panel */}
                  {selectedImpRecord && selectedImpRecord.erreurs && (
                    <div style={{ borderTop: '2px solid #f5c6c2', backgroundColor: '#fffbfb' }}>
                      <div style={{ padding: '8px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fdecea' }}>
                        <span style={{ fontSize: '11px', fontWeight: 700, color: '#9b1c1c', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                          <AlertTriangle size={11} style={{ display: 'inline', marginRight: '5px' }} />
                          Erreurs — {selectedImpRecord.fichier} ({selectedImpRecord.nbErreurs} erreur(s))
                        </span>
                        <button onClick={() => setSelectedImport(null)} style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#c0392b' }}>
                          <X size={14} />
                        </button>
                      </div>
                      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px' }}>
                        <thead>
                          <tr style={{ backgroundColor: '#fdecea', borderBottom: '1px solid #f5c6c2' }}>
                            {['Ligne', 'Champ', 'Message d\'erreur'].map(h => (
                              <th key={h} style={{ padding: '5px 12px', textAlign: 'left', fontWeight: 600, color: '#9b1c1c', fontSize: '10px' }}>{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {selectedImpRecord.erreurs.map((err, i) => (
                            <tr key={i} style={{ borderBottom: i < (selectedImpRecord.erreurs?.length || 0) - 1 ? '1px solid #fce' : 'none' }}>
                              <td style={{ padding: '5px 12px', fontFamily: 'monospace', color: '#c0392b', fontWeight: 700 }}>#{err.ligne}</td>
                              <td style={{ padding: '5px 12px', color: '#7f1d1d', fontFamily: 'monospace', fontSize: '10px' }}>{err.champ}</td>
                              <td style={{ padding: '5px 12px', color: '#1e2329' }}>{err.message}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <div style={{ padding: '8px 12px', borderTop: '1px solid #f5c6c2', display: 'flex', gap: '8px' }}>
                        <button style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '5px 10px', border: '1px solid #f5c6c2', borderRadius: '4px', backgroundColor: '#fff', fontSize: '11px', cursor: 'pointer', color: '#c0392b', fontWeight: 500 }}>
                          <Download size={10} /> Télécharger le rapport d'erreurs
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Right: New import form */}
              <div style={{ position: 'sticky', top: '16px' }}>
                <div style={{ backgroundColor: '#fff', border: '1px solid #e0e3e8', borderRadius: '6px', overflow: 'hidden' }}>
                  <div style={{ padding: '9px 14px', backgroundColor: '#0f2d1a', borderBottom: '1px solid #1a5c38' }}>
                    <div style={{ fontSize: '11px', fontWeight: 700, color: '#52b87a', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Lancer un import</div>
                    <div style={{ fontSize: '10px', color: '#9abfaa', marginTop: '2px' }}>Chargement de données en masse</div>
                  </div>
                  <div style={{ padding: '16px' }}>
                    <div style={{ marginBottom: '12px' }}>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#1e2329', marginBottom: '5px' }}>Type d'import *</label>
                      <select value={impType} onChange={e => setImpType(e.target.value)}
                        style={{ width: '100%', padding: '7px 10px', border: '1px solid #d0d5de', borderRadius: '5px', fontSize: '12px', outline: 'none', cursor: 'pointer', boxSizing: 'border-box' }}>
                        {IMPORT_TYPES.map(t => <option key={t}>{t}</option>)}
                      </select>
                    </div>

                    {/* Drop zone */}
                    <div style={{ marginBottom: '12px' }}>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#1e2329', marginBottom: '5px' }}>Fichier *</label>
                      <div
                        onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                        onDragLeave={() => setDragOver(false)}
                        onDrop={e => {
                          e.preventDefault(); setDragOver(false);
                          if (e.dataTransfer.files[0]) setFileName(e.dataTransfer.files[0].name);
                        }}
                        style={{
                          border: `2px dashed ${dragOver ? '#1e6b40' : '#d0d5de'}`, borderRadius: '6px',
                          padding: '24px 16px', textAlign: 'center', cursor: 'pointer',
                          backgroundColor: dragOver ? '#f0faf4' : '#fafafa', transition: 'all 0.15s',
                        }}
                        onClick={() => {
                          const inp = document.createElement('input');
                          inp.type = 'file'; inp.accept = '.csv,.xlsx,.xls';
                          inp.onchange = e => {
                            const f = (e.target as HTMLInputElement).files?.[0];
                            if (f) setFileName(f.name);
                          };
                          inp.click();
                        }}
                      >
                        {fileName ? (
                          <div>
                            <File size={20} style={{ color: '#1e6b40', marginBottom: '6px' }} />
                            <div style={{ fontSize: '12px', fontWeight: 600, color: '#1e2329' }}>{fileName}</div>
                            <div style={{ fontSize: '11px', color: '#8490a0', marginTop: '3px' }}>Cliquer pour changer</div>
                          </div>
                        ) : (
                          <div>
                            <Upload size={20} style={{ color: '#8490a0', marginBottom: '6px' }} />
                            <div style={{ fontSize: '12px', color: '#5a6478', fontWeight: 500 }}>Glisser-déposer un fichier</div>
                            <div style={{ fontSize: '11px', color: '#a8b0be', marginTop: '3px' }}>ou cliquer pour parcourir</div>
                            <div style={{ fontSize: '10px', color: '#c0c8d4', marginTop: '6px' }}>CSV, XLSX acceptés · Max 10 Mo</div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Format notice */}
                    <div style={{ backgroundColor: '#f0faf4', border: '1px solid #a0d8b8', borderRadius: '5px', padding: '8px 10px', marginBottom: '14px', fontSize: '11px', color: '#1a5c38' }}>
                      <strong>Format attendu pour "{impType}" :</strong>
                      <div style={{ marginTop: '4px', color: '#2d8653', fontFamily: 'monospace', fontSize: '10px' }}>
                        {impType === 'Artisans' ? 'nom, prenom, telephone, dateNaissance, metier, commune' :
                         impType === 'Cotisations' ? 'artisanId, annee, montant, datePaiement, modePaiement' :
                         impType === 'Structures' ? 'nom, type, prefecture, responsable, telephone' :
                         'Voir la documentation technique pour le format complet'}
                      </div>
                    </div>

                    <button
                      style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '6px', width: '100%', padding: '9px', backgroundColor: fileName ? '#1e6b40' : '#d0d5de', color: '#fff', border: 'none', borderRadius: '5px', fontSize: '12px', fontWeight: 600, cursor: fileName ? 'pointer' : 'not-allowed', transition: 'background 0.15s' }}
                      disabled={!fileName}
                    >
                      <Upload size={13} /> {fileName ? `Lancer l'import — ${impType}` : 'Sélectionner un fichier'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ═══ EXPORTS ════════════════════════════════════════════════════ */}
          {tab === 'exports' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '16px', alignItems: 'start' }}>
              {/* Historique exports */}
              <div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', marginBottom: '14px' }}>
                  {[
                    { label: 'Total exports', value: exportHistorique.length, color: '#1e2329' },
                    { label: 'Générés', value: exportHistorique.filter(e => e.status === 'GENERE').length, color: '#1e6b40' },
                    { label: 'En cours', value: exportHistorique.filter(e => e.status === 'EN_COURS').length, color: '#d97706' },
                    { label: 'Total lignes', value: exportHistorique.filter(e => e.status === 'GENERE').reduce((s, e) => s + e.nbLignes, 0).toLocaleString('fr-FR'), color: '#2563eb' },
                  ].map(k => (
                    <div key={k.label} style={{ backgroundColor: '#fff', border: '1px solid #e0e3e8', borderTop: `2px solid ${k.color}`, borderRadius: '5px', padding: '8px 10px' }}>
                      <div style={{ fontSize: '10px', color: '#8490a0', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '3px' }}>{k.label}</div>
                      <div style={{ fontSize: typeof k.value === 'string' ? '13px' : '18px', fontWeight: 700, color: k.color }}>{k.value}</div>
                    </div>
                  ))}
                </div>

                <div style={{ backgroundColor: '#fff', border: '1px solid #e0e3e8', borderRadius: '6px', overflow: 'hidden' }}>
                  <div style={{ padding: '9px 14px', backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8' }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#8b5e3c', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Historique des exports</span>
                  </div>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                    <thead>
                      <tr style={{ backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8' }}>
                        {['Type', 'Format', 'Date', 'Initié par', 'Lignes', 'Taille', 'Statut', 'Télécharger'].map(h => (
                          <th key={h} style={{ padding: '6px 10px', textAlign: 'left', fontWeight: 600, color: '#5a6478', fontSize: '10px', whiteSpace: 'nowrap', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {exportHistorique.map((exp, i) => (
                        <tr key={exp.id} style={{ borderBottom: i < exportHistorique.length - 1 ? '1px solid #f0f2f5' : 'none' }}
                          onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#f9fafb'}
                          onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = ''}
                        >
                          <td style={{ padding: '8px 10px', fontWeight: 600, color: '#1e2329', whiteSpace: 'nowrap' }}>{exp.type}</td>
                          <td style={{ padding: '8px 10px' }}>
                            <span style={{ fontFamily: 'monospace', fontSize: '10px', backgroundColor: '#dbeafe', color: '#1d4ed8', padding: '2px 6px', borderRadius: '3px', fontWeight: 700 }}>{exp.format}</span>
                          </td>
                          <td style={{ padding: '8px 10px', fontSize: '11px', color: '#5a6478', whiteSpace: 'nowrap' }}>{fd(exp.date)}</td>
                          <td style={{ padding: '8px 10px', fontSize: '11px', color: '#1e2329' }}>{exp.initiePar}</td>
                          <td style={{ padding: '8px 10px', fontSize: '11px', color: '#1e2329', textAlign: 'center', fontWeight: 600 }}>
                            {exp.nbLignes > 0 ? exp.nbLignes.toLocaleString('fr-FR') : <span style={{ color: '#a8b0be' }}>—</span>}
                          </td>
                          <td style={{ padding: '8px 10px', fontSize: '11px', color: '#5a6478' }}>{exp.taille}</td>
                          <td style={{ padding: '8px 10px' }}>
                            <StatusTag status={exp.status} cfg={EXP_STATUS_CFG} />
                          </td>
                          <td style={{ padding: '8px 10px' }}>
                            {exp.status === 'GENERE' && exp.fichier ? (
                              <button title={`Télécharger ${exp.fichier}`}
                                style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '4px 9px', border: '1px solid #a0d8b8', borderRadius: '4px', backgroundColor: '#f0faf4', fontSize: '11px', cursor: 'pointer', color: '#1e6b40', fontWeight: 600 }}>
                                <Download size={10} /> .{exp.format}
                              </button>
                            ) : exp.status === 'EN_COURS' ? (
                              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: '#d97706' }}>
                                <Clock size={10} /> Génération…
                              </div>
                            ) : <span style={{ fontSize: '11px', color: '#a8b0be' }}>—</span>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* New export form */}
              <div style={{ position: 'sticky', top: '16px' }}>
                <div style={{ backgroundColor: '#fff', border: '1px solid #e0e3e8', borderRadius: '6px', overflow: 'hidden' }}>
                  <div style={{ padding: '9px 14px', backgroundColor: '#1a1a2e', borderBottom: '1px solid #2d2d4e' }}>
                    <div style={{ fontSize: '11px', fontWeight: 700, color: '#a0b4ff', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Générer un export</div>
                    <div style={{ fontSize: '10px', color: '#7080aa', marginTop: '2px' }}>Extraction de données PGMA</div>
                  </div>
                  <div style={{ padding: '16px' }}>
                    <div style={{ marginBottom: '12px' }}>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#1e2329', marginBottom: '5px' }}>Type d'export *</label>
                      <select value={expType} onChange={e => setExpType(e.target.value)}
                        style={{ width: '100%', padding: '7px 10px', border: '1px solid #d0d5de', borderRadius: '5px', fontSize: '12px', outline: 'none', cursor: 'pointer', boxSizing: 'border-box' }}>
                        {EXPORT_TYPES.map(t => <option key={t}>{t}</option>)}
                      </select>
                    </div>

                    <div style={{ marginBottom: '12px' }}>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#1e2329', marginBottom: '5px' }}>Format *</label>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
                        {EXPORT_FORMATS.map(f => (
                          <button key={f} onClick={() => setExpFormat(f)}
                            style={{ padding: '7px', border: `2px solid ${expFormat === f ? '#1e6b40' : '#e0e3e8'}`, borderRadius: '5px', backgroundColor: expFormat === f ? '#f0faf4' : '#fff', cursor: 'pointer', fontSize: '11px', fontWeight: expFormat === f ? 700 : 400, color: expFormat === f ? '#1e6b40' : '#5a6478', fontFamily: 'monospace' }}>
                            {f}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div style={{ marginBottom: '12px' }}>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#1e2329', marginBottom: '5px' }}>Filtres optionnels</label>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                        <div>
                          <label style={{ fontSize: '10px', color: '#8490a0', display: 'block', marginBottom: '3px' }}>Période début</label>
                          <input type="date" defaultValue="2025-01-01"
                            style={{ width: '100%', padding: '6px 8px', border: '1px solid #d0d5de', borderRadius: '4px', fontSize: '11px', outline: 'none', boxSizing: 'border-box' }} />
                        </div>
                        <div>
                          <label style={{ fontSize: '10px', color: '#8490a0', display: 'block', marginBottom: '3px' }}>Période fin</label>
                          <input type="date" defaultValue="2025-04-22"
                            style={{ width: '100%', padding: '6px 8px', border: '1px solid #d0d5de', borderRadius: '4px', fontSize: '11px', outline: 'none', boxSizing: 'border-box' }} />
                        </div>
                      </div>
                    </div>

                    <button
                      style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '6px', width: '100%', padding: '9px', backgroundColor: '#1e6b40', color: '#fff', border: 'none', borderRadius: '5px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>
                      <Download size={13} /> Générer l'export — {expType}
                    </button>
                    <div style={{ fontSize: '10px', color: '#8490a0', textAlign: 'center', marginTop: '6px' }}>
                      Format : {expFormat} · Initié par l'utilisateur connecté
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
