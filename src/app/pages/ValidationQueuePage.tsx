import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Filter, Eye, CheckCircle, RotateCcw, XCircle, Search } from 'lucide-react';
import { Topbar } from '../components/layout/Topbar';
import { StatusBadge } from '../components/ui/StatusBadge';
import { artisans } from '../data/mockData';

type FilterType = 'TOUS' | 'SOUMIS' | 'EN_VALIDATION' | 'A_CORRIGER';

export function ValidationQueuePage() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<FilterType>('TOUS');
  const [search, setSearch] = useState('');

  const queue = artisans.filter(a =>
    ['SOUMIS', 'EN_VALIDATION', 'A_CORRIGER'].includes(a.dossierStatus)
  );

  const filtered = queue.filter(a => {
    const matchFilter = filter === 'TOUS' || a.dossierStatus === filter;
    const q = search.toLowerCase();
    const matchSearch = !search ||
      a.nom.toLowerCase().includes(q) ||
      a.prenom.toLowerCase().includes(q) ||
      a.numeroDossier.toLowerCase().includes(q) ||
      a.metierPrincipal.toLowerCase().includes(q);
    return matchFilter && matchSearch;
  });

  const counts = {
    TOUS: queue.length,
    SOUMIS: queue.filter(a => a.dossierStatus === 'SOUMIS').length,
    EN_VALIDATION: queue.filter(a => a.dossierStatus === 'EN_VALIDATION').length,
    A_CORRIGER: queue.filter(a => a.dossierStatus === 'A_CORRIGER').length,
  };

  const tabs: { key: FilterType; label: string; color?: string }[] = [
    { key: 'TOUS', label: 'Tous' },
    { key: 'SOUMIS', label: 'Soumis', color: '#3b82f6' },
    { key: 'EN_VALIDATION', label: 'En validation', color: '#f59e0b' },
    { key: 'A_CORRIGER', label: 'À corriger', color: '#f97316' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar
        breadcrumb={['PGMA', 'File de validation']}
        actions={
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <div style={{ position: 'relative' }}>
              <Search size={13} style={{ position: 'absolute', left: '9px', top: '50%', transform: 'translateY(-50%)', color: '#8490a0' }} />
              <input
                type="text"
                placeholder="Rechercher…"
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{
                  padding: '6px 10px 6px 28px',
                  border: '1px solid #d0d5de',
                  borderRadius: '5px',
                  fontSize: '12px',
                  width: '200px',
                  outline: 'none',
                  backgroundColor: '#ffffff',
                }}
              />
            </div>
          </div>
        }
      />
      <div style={{ flex: 1, padding: '20px 24px', overflowY: 'auto' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#1e2329', marginBottom: '4px' }}>File de validation</h1>
            <p style={{ fontSize: '12px', color: '#5a6478' }}>{queue.length} dossier(s) en attente de traitement</p>
          </div>
        </div>

        {/* Stats strip */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginBottom: '16px' }}>
          {[
            { label: 'Soumis', count: counts.SOUMIS, color: '#3b82f6', bg: '#dbeafe' },
            { label: 'En validation', count: counts.EN_VALIDATION, color: '#d97706', bg: '#fef3c7' },
            { label: 'À corriger', count: counts.A_CORRIGER, color: '#f97316', bg: '#fff7ed' },
            { label: 'Prioritaires', count: queue.filter(a => a.prioritaire).length, color: '#c0392b', bg: '#fdecea' },
          ].map(s => (
            <div key={s.label} style={{ backgroundColor: s.bg, border: `1px solid ${s.color}30`, borderRadius: '6px', padding: '10px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '12px', fontWeight: 500, color: '#3d4554' }}>{s.label}</span>
              <span style={{ fontSize: '20px', fontWeight: 700, color: s.color }}>{s.count}</span>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '4px', marginBottom: '12px', backgroundColor: '#f4f5f7', padding: '4px', borderRadius: '6px', width: 'fit-content' }}>
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              style={{
                padding: '5px 14px',
                borderRadius: '4px',
                border: 'none',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: filter === tab.key ? 600 : 400,
                backgroundColor: filter === tab.key ? '#ffffff' : 'transparent',
                color: filter === tab.key ? (tab.color || '#1e2329') : '#5a6478',
                boxShadow: filter === tab.key ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
                transition: 'all 0.12s',
              }}
            >
              {tab.label} ({counts[tab.key]})
            </button>
          ))}
        </div>

        {/* Table */}
        <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8' }}>
                {['N° Dossier', 'Artisan', 'Métier / Secteur', 'Localisation', 'Agent enrôlement', 'Soumis le', 'Statut dossier', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '9px 12px', textAlign: 'left', fontWeight: 600, color: '#5a6478', fontSize: '11px', whiteSpace: 'nowrap', borderRight: '1px solid #f0f2f5' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ padding: '32px', textAlign: 'center', color: '#8490a0', fontSize: '13px' }}>
                    Aucun dossier ne correspond aux critères sélectionnés.
                  </td>
                </tr>
              ) : (
                filtered.map((a, i) => (
                  <tr
                    key={a.id}
                    style={{ borderBottom: i < filtered.length - 1 ? '1px solid #f0f2f5' : 'none', cursor: 'pointer' }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#f7f8fa'}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = ''}
                  >
                    <td style={{ padding: '9px 12px', color: '#1e6b40', fontWeight: 600, fontFamily: 'monospace', fontSize: '11px' }}>
                      {a.numeroDossier}
                      {a.prioritaire && (
                        <div style={{ fontSize: '9px', color: '#c0392b', fontWeight: 700, fontFamily: 'inherit', marginTop: '2px' }}>● PRIORITAIRE</div>
                      )}
                    </td>
                    <td style={{ padding: '9px 12px' }}>
                      <div style={{ fontWeight: 600, color: '#1e2329' }}>{a.prenom} {a.nom}</div>
                      <div style={{ fontSize: '10px', color: '#8490a0' }}>{a.sexe === 'M' ? 'Homme' : 'Femme'} · Né(e) le {new Date(a.dateNaissance).toLocaleDateString('fr-FR')}</div>
                    </td>
                    <td style={{ padding: '9px 12px' }}>
                      <div style={{ color: '#1e2329', fontWeight: 500 }}>{a.metierPrincipal}</div>
                      <div style={{ fontSize: '10px', color: '#8b5e3c' }}>{a.secteurActivite}</div>
                    </td>
                    <td style={{ padding: '9px 12px', color: '#5a6478' }}>
                      <div>{a.localisation.commune}</div>
                      <div style={{ fontSize: '10px', color: '#8490a0' }}>{a.localisation.prefecture} — {a.localisation.region}</div>
                    </td>
                    <td style={{ padding: '9px 12px', color: '#5a6478', fontSize: '11px' }}>{a.agentEnrolement}</td>
                    <td style={{ padding: '9px 12px', color: '#5a6478', whiteSpace: 'nowrap' }}>
                      {a.dateSoumission ? new Date(a.dateSoumission).toLocaleDateString('fr-FR') : '—'}
                    </td>
                    <td style={{ padding: '9px 12px' }}>
                      <StatusBadge variant="dossier" value={a.dossierStatus} />
                    </td>
                    <td style={{ padding: '9px 12px' }}>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        <button
                          onClick={() => navigate(`/dossiers/${a.id}`)}
                          title="Voir le dossier"
                          style={{
                            width: '26px',
                            height: '26px',
                            border: '1px solid #d0d5de',
                            borderRadius: '4px',
                            backgroundColor: '#ffffff',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Eye size={12} color="#5a6478" />
                        </button>
                        <button
                          title="Valider"
                          style={{
                            width: '26px',
                            height: '26px',
                            border: '1px solid #a0d8b8',
                            borderRadius: '4px',
                            backgroundColor: '#f0faf4',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <CheckCircle size={12} color="#1e6b40" />
                        </button>
                        <button
                          title="Demander correction"
                          style={{
                            width: '26px',
                            height: '26px',
                            border: '1px solid #fed7aa',
                            borderRadius: '4px',
                            backgroundColor: '#fff7ed',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <RotateCcw size={12} color="#d97706" />
                        </button>
                        <button
                          title="Rejeter"
                          style={{
                            width: '26px',
                            height: '26px',
                            border: '1px solid #f5c6c2',
                            borderRadius: '4px',
                            backgroundColor: '#fdecea',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <XCircle size={12} color="#c0392b" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
