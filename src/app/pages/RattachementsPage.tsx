import React, { useState } from 'react';
import { Plus, Search, Clock, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import { Topbar } from '../components/layout/Topbar';
import { StatusBadge } from '../components/ui/StatusBadge';
import { rattachements } from '../data/mockData';

export function RattachementsPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'TOUS' | 'EN_ATTENTE' | 'ACCEPTE' | 'REFUSE' | 'EXPIRE'>('TOUS');

  const filtered = rattachements.filter(r => {
    const matchFilter = filter === 'TOUS' || r.status === filter;
    const matchSearch = !search ||
      r.artisanNom.toLowerCase().includes(search.toLowerCase()) ||
      r.structureNom.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar
        breadcrumb={['PGMA', 'Gestion', 'Rattachements']}
        actions={
          <button style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 14px', backgroundColor: '#1e6b40', color: '#ffffff', border: 'none', borderRadius: '5px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>
            <Plus size={13} /> Inviter un artisan
          </button>
        }
      />
      <div style={{ flex: 1, padding: '20px 24px', overflowY: 'auto' }}>
        <div style={{ marginBottom: '16px' }}>
          <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#1e2329', marginBottom: '4px' }}>Rattachements</h1>
          <p style={{ fontSize: '12px', color: '#5a6478' }}>Gestion des affiliations artisans ↔ structures — invitations, consentements, historique</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginBottom: '16px' }}>
          {[
            { label: 'En attente', count: rattachements.filter(r => r.status === 'EN_ATTENTE').length, color: '#f59e0b', icon: Clock },
            { label: 'Acceptés', count: rattachements.filter(r => r.status === 'ACCEPTE').length, color: '#2d8653', icon: CheckCircle },
            { label: 'Refusés', count: rattachements.filter(r => r.status === 'REFUSE').length, color: '#ef4444', icon: XCircle },
            { label: 'Expirés', count: rattachements.filter(r => r.status === 'EXPIRE').length, color: '#8490a0', icon: AlertTriangle },
          ].map(s => {
            const Icon = s.icon;
            return (
              <div key={s.label} style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', padding: '12px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                  <Icon size={14} style={{ color: s.color }} />
                  <span style={{ fontSize: '11px', fontWeight: 500, color: '#5a6478' }}>{s.label}</span>
                </div>
                <span style={{ fontSize: '20px', fontWeight: 700, color: s.color }}>{s.count}</span>
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', gap: '10px', marginBottom: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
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
            {(['TOUS', 'EN_ATTENTE', 'ACCEPTE', 'REFUSE', 'EXPIRE'] as const).map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: '4px 12px',
                  borderRadius: '4px',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '11px',
                  fontWeight: filter === f ? 600 : 400,
                  backgroundColor: filter === f ? '#ffffff' : 'transparent',
                  color: filter === f ? '#1e2329' : '#5a6478',
                  boxShadow: filter === f ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
                }}
              >
                {f === 'TOUS' ? 'Tous' : f === 'EN_ATTENTE' ? 'En attente' : f === 'ACCEPTE' ? 'Accepté' : f === 'REFUSE' ? 'Refusé' : 'Expiré'}
              </button>
            ))}
          </div>
        </div>

        <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8' }}>
                {['Artisan', 'Structure', 'Type structure', 'Date invitation', 'Expiration', 'Agent invitation', 'Statut', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '8px 12px', textAlign: 'left', fontWeight: 600, color: '#5a6478', fontSize: '11px', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((r, i) => (
                <tr key={r.id}
                  style={{ borderBottom: i < filtered.length - 1 ? '1px solid #f0f2f5' : 'none' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#f7f8fa'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = ''}
                >
                  <td style={{ padding: '9px 12px', fontWeight: 600, color: '#1e2329' }}>{r.artisanNom}</td>
                  <td style={{ padding: '9px 12px' }}>
                    <div style={{ color: '#1e2329', fontWeight: 500 }}>{r.structureNom}</div>
                    {r.motifRefus && <div style={{ fontSize: '10px', color: '#c0392b', marginTop: '2px' }}>{r.motifRefus}</div>}
                  </td>
                  <td style={{ padding: '9px 12px' }}>
                    <span style={{ fontSize: '11px', backgroundColor: '#faf3eb', color: '#7c4a2d', padding: '2px 6px', borderRadius: '4px', border: '1px solid #d4a882' }}>
                      {r.structureType.replace('_', ' ')}
                    </span>
                  </td>
                  <td style={{ padding: '9px 12px', color: '#5a6478' }}>
                    {new Date(r.dateInvitation).toLocaleDateString('fr-FR')}
                  </td>
                  <td style={{ padding: '9px 12px', color: r.status === 'EXPIRE' ? '#c0392b' : '#5a6478' }}>
                    {r.dateExpiration ? new Date(r.dateExpiration).toLocaleDateString('fr-FR') : '—'}
                  </td>
                  <td style={{ padding: '9px 12px', color: '#5a6478', fontSize: '11px' }}>{r.agentInvitation}</td>
                  <td style={{ padding: '9px 12px' }}>
                    <StatusBadge variant="rattachement" value={r.status} />
                  </td>
                  <td style={{ padding: '9px 12px' }}>
                    {r.status === 'EN_ATTENTE' && (
                      <div style={{ display: 'flex', gap: '4px' }}>
                        <button style={{ padding: '3px 8px', fontSize: '10px', backgroundColor: '#f0faf4', border: '1px solid #a0d8b8', borderRadius: '4px', cursor: 'pointer', color: '#1e6b40', fontWeight: 600 }}>
                          Accepter
                        </button>
                        <button style={{ padding: '3px 8px', fontSize: '10px', backgroundColor: '#fdecea', border: '1px solid #f5c6c2', borderRadius: '4px', cursor: 'pointer', color: '#c0392b', fontWeight: 600 }}>
                          Refuser
                        </button>
                      </div>
                    )}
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
