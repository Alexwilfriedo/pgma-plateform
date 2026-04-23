import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Search, Plus, Eye, Building2, Users } from 'lucide-react';
import { Topbar } from '../components/layout/Topbar';
import { StatusBadge } from '../components/ui/StatusBadge';
import { enterprises } from '../data/mockData';

export function EnterprisesPage() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const filtered = enterprises.filter(e =>
    !search ||
    e.nom.toLowerCase().includes(search.toLowerCase()) ||
    e.responsable.toLowerCase().includes(search.toLowerCase()) ||
    e.secteurActivite.toLowerCase().includes(search.toLowerCase()) ||
    e.prefecture.toLowerCase().includes(search.toLowerCase())
  );

  const statusConfig: Record<string, { bg: string; text: string; dot: string; label: string }> = {
    ACTIVE:    { bg: '#daf0e6', text: '#1a5c38', dot: '#2d8653', label: 'Active' },
    INACTIVE:  { bg: '#f0f2f5', text: '#5a6478', dot: '#a8b0be', label: 'Inactive' },
    SUSPENDUE: { bg: '#fdecea', text: '#9b1c1c', dot: '#ef4444', label: 'Suspendue' },
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar
        breadcrumb={['PGMA', 'Gestion', 'Entreprises artisanales']}
        actions={
          <button style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 14px', backgroundColor: '#1e6b40', color: '#ffffff', border: 'none', borderRadius: '5px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>
            <Plus size={13} /> Nouvelle entreprise
          </button>
        }
      />
      <div style={{ flex: 1, padding: '20px 24px', overflowY: 'auto' }}>
        <div style={{ marginBottom: '16px' }}>
          <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#1e2329', marginBottom: '4px' }}>Entreprises artisanales</h1>
          <p style={{ fontSize: '12px', color: '#5a6478' }}>Vitrine marché – structures commerciales des artisans</p>
        </div>

        {/* Info card */}
        <div style={{ backgroundColor: '#f0faf4', border: '1px solid #a0d8b8', borderRadius: '6px', padding: '10px 14px', marginBottom: '16px', display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
          <Building2 size={14} style={{ color: '#1e6b40', marginTop: '1px', flexShrink: 0 }} />
          <div style={{ fontSize: '12px', color: '#1a5c38' }}>
            <strong>Entreprise artisanale = Vitrine marché</strong> — Distinct des structures de gestion interne. Représente l'activité commerciale visible de l'artisan.
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginBottom: '16px' }}>
          {[
            { label: 'Total entreprises', count: enterprises.length, color: '#1e6b40' },
            { label: 'Actives', count: enterprises.filter(e => e.status === 'ACTIVE').length, color: '#2d8653' },
            { label: 'Suspendues', count: enterprises.filter(e => e.status === 'SUSPENDUE').length, color: '#c0392b' },
            { label: 'Artisans rattachés', count: enterprises.reduce((s, e) => s + e.artisansRattaches, 0), color: '#7c4a2d' },
          ].map(s => (
            <div key={s.label} style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', padding: '12px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '11px', fontWeight: 500, color: '#5a6478' }}>{s.label}</span>
              <span style={{ fontSize: '20px', fontWeight: 700, color: s.color }}>{s.count}</span>
            </div>
          ))}
        </div>

        {/* Search */}
        <div style={{ display: 'flex', marginBottom: '12px' }}>
          <div style={{ position: 'relative' }}>
            <Search size={13} style={{ position: 'absolute', left: '9px', top: '50%', transform: 'translateY(-50%)', color: '#8490a0' }} />
            <input
              type="text"
              placeholder="Rechercher une entreprise…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ padding: '7px 10px 7px 28px', border: '1px solid #d0d5de', borderRadius: '5px', fontSize: '12px', width: '260px', outline: 'none', backgroundColor: '#ffffff' }}
            />
          </div>
        </div>

        {/* Table */}
        <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8' }}>
                {['Entreprise', 'Secteur d\'activité', 'Localisation', 'Responsable', 'Forme juridique', 'Artisans', 'Statut', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '8px 12px', textAlign: 'left', fontWeight: 600, color: '#5a6478', fontSize: '11px', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((e, i) => {
                const sc = statusConfig[e.status];
                return (
                  <tr key={e.id} style={{ borderBottom: i < filtered.length - 1 ? '1px solid #f0f2f5' : 'none' }}
                    onMouseEnter={ev => (ev.currentTarget as HTMLElement).style.backgroundColor = '#f7f8fa'}
                    onMouseLeave={ev => (ev.currentTarget as HTMLElement).style.backgroundColor = ''}
                  >
                    <td style={{ padding: '10px 12px' }}>
                      <div style={{ fontWeight: 600, color: '#1e2329' }}>{e.nom}</div>
                      <div style={{ fontSize: '10px', color: '#8490a0' }}>{e.raisonSociale} · créée le {new Date(e.dateCreation).toLocaleDateString('fr-FR')}</div>
                    </td>
                    <td style={{ padding: '10px 12px', color: '#5a6478' }}>{e.secteurActivite}</td>
                    <td style={{ padding: '10px 12px' }}>
                      <div style={{ color: '#1e2329' }}>{e.commune}</div>
                      <div style={{ fontSize: '10px', color: '#8490a0' }}>{e.prefecture} — {e.region}</div>
                    </td>
                    <td style={{ padding: '10px 12px', color: '#5a6478' }}>{e.responsable}</td>
                    <td style={{ padding: '10px 12px', color: '#5a6478', fontSize: '11px' }}>{e.formeJuridique}</td>
                    <td style={{ padding: '10px 12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Users size={11} style={{ color: '#8490a0' }} />
                        <span style={{ color: '#1e2329', fontWeight: 600 }}>{e.artisansRattaches}</span>
                      </div>
                    </td>
                    <td style={{ padding: '10px 12px' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', backgroundColor: sc.bg, color: sc.text, padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 500 }}>
                        <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: sc.dot }} />
                        {sc.label}
                      </span>
                    </td>
                    <td style={{ padding: '10px 12px' }}>
                      <button
                        onClick={() => navigate(`/entreprises/${e.id}`)}
                        style={{ width: '26px', height: '26px', border: '1px solid #a0d8b8', borderRadius: '4px', backgroundColor: '#f0faf4', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        title="Voir la fiche entreprise"
                      >
                        <Eye size={12} color="#1e6b40" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}