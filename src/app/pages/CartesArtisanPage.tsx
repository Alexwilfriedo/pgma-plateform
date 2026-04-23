import React, { useState } from 'react';
import { Search, CreditCard, Eye } from 'lucide-react';
import { Topbar } from '../components/layout/Topbar';
import { StatusBadge } from '../components/ui/StatusBadge';
import { cartesArtisan } from '../data/mockData';
import type { CarteStatus } from '../types';

export function CartesArtisanPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<CarteStatus | 'TOUS'>('TOUS');

  const filtered = cartesArtisan.filter(c => {
    const matchFilter = filter === 'TOUS' || c.status === filter;
    const matchSearch = !search ||
      c.artisanNom.toLowerCase().includes(search.toLowerCase()) ||
      (c.numeroCarte || '').toLowerCase().includes(search.toLowerCase()) ||
      c.numeroDossier.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const pipeline: { status: CarteStatus; label: string; color: string }[] = [
    { status: 'DEMANDEE', label: 'Demandée', color: '#3b82f6' },
    { status: 'EN_PRODUCTION', label: 'En production', color: '#f59e0b' },
    { status: 'ACTIVE', label: 'Active', color: '#2d8653' },
    { status: 'SUSPENDUE', label: 'Suspendue', color: '#ef4444' },
    { status: 'EXPIREE', label: 'Expirée', color: '#a8b0be' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar
        breadcrumb={['PGMA', 'Financier', 'Cartes Artisan']}
        actions={
          <button style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 14px', backgroundColor: '#1e6b40', color: '#ffffff', border: 'none', borderRadius: '5px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>
            <CreditCard size={13} /> Demander une carte
          </button>
        }
      />
      <div style={{ flex: 1, padding: '20px 24px', overflowY: 'auto' }}>
        <div style={{ marginBottom: '16px' }}>
          <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#1e2329', marginBottom: '4px' }}>Cartes Artisan</h1>
          <p style={{ fontSize: '12px', color: '#5a6478' }}>Éligibilité, demandes, émission et activation — suivi du cycle complet</p>
        </div>

        {/* Pipeline visuel */}
        <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', padding: '14px 16px', marginBottom: '16px' }}>
          <div style={{ fontSize: '11px', fontWeight: 700, color: '#8b5e3c', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '12px' }}>Pipeline des cartes</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0' }}>
            {pipeline.map((step, idx) => {
              const count = cartesArtisan.filter(c => c.status === step.status).length;
              return (
                <React.Fragment key={step.status}>
                  <div
                    style={{
                      flex: 1,
                      backgroundColor: count > 0 ? `${step.color}15` : '#f7f8fa',
                      border: `1px solid ${count > 0 ? step.color + '40' : '#e0e3e8'}`,
                      borderRadius: '5px',
                      padding: '10px 12px',
                      textAlign: 'center',
                      cursor: 'pointer',
                    }}
                    onClick={() => setFilter(step.status)}
                  >
                    <div style={{ fontSize: '22px', fontWeight: 700, color: count > 0 ? step.color : '#a8b0be' }}>{count}</div>
                    <div style={{ fontSize: '11px', color: '#5a6478', marginTop: '2px' }}>{step.label}</div>
                  </div>
                  {idx < pipeline.length - 1 && (
                    <div style={{ padding: '0 6px', color: '#d0d5de', fontSize: '16px', flexShrink: 0 }}>›</div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '12px', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <Search size={13} style={{ position: 'absolute', left: '9px', top: '50%', transform: 'translateY(-50%)', color: '#8490a0' }} />
            <input
              type="text"
              placeholder="Rechercher…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ padding: '7px 10px 7px 28px', border: '1px solid #d0d5de', borderRadius: '5px', fontSize: '12px', width: '220px', outline: 'none', backgroundColor: '#ffffff' }}
            />
          </div>
          <div style={{ display: 'flex', gap: '4px', backgroundColor: '#f4f5f7', padding: '4px', borderRadius: '6px' }}>
            <button
              onClick={() => setFilter('TOUS')}
              style={{ padding: '4px 10px', borderRadius: '4px', border: 'none', cursor: 'pointer', fontSize: '11px', fontWeight: filter === 'TOUS' ? 600 : 400, backgroundColor: filter === 'TOUS' ? '#ffffff' : 'transparent', color: filter === 'TOUS' ? '#1e2329' : '#5a6478', boxShadow: filter === 'TOUS' ? '0 1px 3px rgba(0,0,0,0.08)' : 'none' }}
            >
              Toutes
            </button>
            {pipeline.map(step => (
              <button
                key={step.status}
                onClick={() => setFilter(step.status)}
                style={{ padding: '4px 10px', borderRadius: '4px', border: 'none', cursor: 'pointer', fontSize: '11px', fontWeight: filter === step.status ? 600 : 400, backgroundColor: filter === step.status ? '#ffffff' : 'transparent', color: filter === step.status ? step.color : '#5a6478', boxShadow: filter === step.status ? '0 1px 3px rgba(0,0,0,0.08)' : 'none' }}
              >
                {step.label}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8' }}>
                {['Artisan', 'N° Dossier', 'N° Carte', 'Statut carte', 'Date demande', 'Date émission', 'Expiration', 'Lieu retrait', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '8px 12px', textAlign: 'left', fontWeight: 600, color: '#5a6478', fontSize: '11px', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, i) => (
                <tr key={c.id}
                  style={{ borderBottom: i < filtered.length - 1 ? '1px solid #f0f2f5' : 'none' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#f7f8fa'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = ''}
                >
                  <td style={{ padding: '9px 12px', fontWeight: 600, color: '#1e2329' }}>{c.artisanNom}</td>
                  <td style={{ padding: '9px 12px', color: '#1e6b40', fontFamily: 'monospace', fontSize: '11px' }}>{c.numeroDossier}</td>
                  <td style={{ padding: '9px 12px', color: '#1e2329', fontFamily: 'monospace', fontSize: '11px', fontWeight: 600 }}>
                    {c.numeroCarte || (
                      <span style={{ color: '#8490a0', fontFamily: 'inherit' }}>En attente</span>
                    )}
                  </td>
                  <td style={{ padding: '9px 12px' }}>
                    <StatusBadge variant="carte" value={c.status} />
                  </td>
                  <td style={{ padding: '9px 12px', color: '#5a6478' }}>
                    {new Date(c.dateDemande).toLocaleDateString('fr-FR')}
                  </td>
                  <td style={{ padding: '9px 12px', color: '#5a6478' }}>
                    {c.dateEmission ? new Date(c.dateEmission).toLocaleDateString('fr-FR') : '—'}
                  </td>
                  <td style={{ padding: '9px 12px', color: c.dateExpiration && new Date(c.dateExpiration) < new Date() ? '#c0392b' : '#5a6478' }}>
                    {c.dateExpiration ? new Date(c.dateExpiration).toLocaleDateString('fr-FR') : '—'}
                  </td>
                  <td style={{ padding: '9px 12px', color: '#5a6478', fontSize: '11px' }}>
                    {c.lieuRetrait || '—'}
                  </td>
                  <td style={{ padding: '9px 12px' }}>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <button style={{ width: '26px', height: '26px', border: '1px solid #d0d5de', borderRadius: '4px', backgroundColor: '#ffffff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Eye size={12} color="#5a6478" />
                      </button>
                      {c.status === 'DEMANDEE' && (
                        <button style={{ padding: '3px 7px', fontSize: '10px', backgroundColor: '#fef3c7', border: '1px solid #fed7aa', borderRadius: '4px', cursor: 'pointer', color: '#92400e', fontWeight: 600, whiteSpace: 'nowrap' }}>
                          Envoyer prod.
                        </button>
                      )}
                      {c.status === 'EN_PRODUCTION' && (
                        <button style={{ padding: '3px 7px', fontSize: '10px', backgroundColor: '#f0faf4', border: '1px solid #a0d8b8', borderRadius: '4px', cursor: 'pointer', color: '#1e6b40', fontWeight: 600, whiteSpace: 'nowrap' }}>
                          Activer
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
