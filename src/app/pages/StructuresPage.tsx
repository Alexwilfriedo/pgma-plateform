import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Search, Plus, Eye, Landmark, Users } from 'lucide-react';
import { Topbar } from '../components/layout/Topbar';
import { structures } from '../data/mockData';

const TYPE_LABELS: Record<string, string> = {
  CHAMBRE_METIERS: 'Chambre des métiers',
  GROUPEMENT: 'Groupement',
  FEDERATION: 'Fédération',
  COOPERATIVE: 'Coopérative',
  ASSOCIATION: 'Association',
};

export function StructuresPage() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const filtered = structures.filter(s =>
    !search ||
    s.nom.toLowerCase().includes(search.toLowerCase()) ||
    s.responsable.toLowerCase().includes(search.toLowerCase()) ||
    s.prefecture.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar
        breadcrumb={['PGMA', 'Gestion', 'Structures artisanales']}
        actions={
          <button style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 14px', backgroundColor: '#1e6b40', color: '#ffffff', border: 'none', borderRadius: '5px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>
            <Plus size={13} /> Nouvelle structure
          </button>
        }
      />
      <div style={{ flex: 1, padding: '20px 24px', overflowY: 'auto' }}>
        <div style={{ marginBottom: '16px' }}>
          <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#1e2329', marginBottom: '4px' }}>Structures artisanales</h1>
          <p style={{ fontSize: '12px', color: '#5a6478' }}>Structures de gestion interne et de conformité — distinctes des entreprises commerciales</p>
        </div>

        <div style={{ backgroundColor: '#faf3eb', border: '1px solid #d4a882', borderRadius: '6px', padding: '10px 14px', marginBottom: '16px', display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
          <Landmark size={14} style={{ color: '#8b5e3c', marginTop: '1px', flexShrink: 0 }} />
          <div style={{ fontSize: '12px', color: '#5c3317' }}>
            <strong>Structure artisanale = Gestion interne / Conformité</strong> — Chambres des métiers, fédérations, groupements et coopératives. Distinctes des entreprises commerciales (vitrines marché).
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '10px', marginBottom: '16px' }}>
          {[
            { label: 'Total', count: structures.length, color: '#1e6b40' },
            { label: 'Actives', count: structures.filter(s => s.status === 'ACTIVE').length, color: '#2d8653' },
            { label: 'Inactives', count: structures.filter(s => s.status === 'INACTIVE').length, color: '#8490a0' },
            { label: 'Membres total', count: structures.reduce((s, str) => s + str.membresCount, 0), color: '#8b5e3c' },
            { label: 'Chambres métiers', count: structures.filter(s => s.type === 'CHAMBRE_METIERS').length, color: '#1a5c38' },
          ].map(stat => (
            <div key={stat.label} style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', padding: '12px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '11px', fontWeight: 500, color: '#5a6478' }}>{stat.label}</span>
              <span style={{ fontSize: '18px', fontWeight: 700, color: stat.color }}>{stat.count}</span>
            </div>
          ))}
        </div>

        <div style={{ marginBottom: '12px' }}>
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <Search size={13} style={{ position: 'absolute', left: '9px', top: '50%', transform: 'translateY(-50%)', color: '#8490a0' }} />
            <input
              type="text"
              placeholder="Rechercher une structure…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ padding: '7px 10px 7px 28px', border: '1px solid #d0d5de', borderRadius: '5px', fontSize: '12px', width: '260px', outline: 'none', backgroundColor: '#ffffff' }}
            />
          </div>
        </div>

        <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8' }}>
                {['Structure', 'Type', 'Localisation', 'Responsable', 'Contact', 'Membres', 'Statut', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '8px 12px', textAlign: 'left', fontWeight: 600, color: '#5a6478', fontSize: '11px', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((s, i) => (
                <tr key={s.id}
                  style={{ borderBottom: i < filtered.length - 1 ? '1px solid #f0f2f5' : 'none', cursor: 'pointer' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#f7f8fa'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = ''}
                >
                  <td style={{ padding: '10px 12px' }}>
                    <div style={{ fontWeight: 600, color: '#1e2329' }}>{s.nom}</div>
                    {s.sigle && <div style={{ fontSize: '10px', color: '#8b5e3c', fontWeight: 600 }}>{s.sigle}</div>}
                    <div style={{ fontSize: '10px', color: '#8490a0' }}>Créée le {new Date(s.dateCreation).toLocaleDateString('fr-FR')}</div>
                  </td>
                  <td style={{ padding: '10px 12px' }}>
                    <span style={{ fontSize: '11px', backgroundColor: '#faf3eb', color: '#7c4a2d', padding: '2px 7px', borderRadius: '4px', fontWeight: 500, border: '1px solid #d4a882' }}>
                      {TYPE_LABELS[s.type]}
                    </span>
                  </td>
                  <td style={{ padding: '10px 12px' }}>
                    <div style={{ color: '#1e2329' }}>{s.prefecture}</div>
                    <div style={{ fontSize: '10px', color: '#8490a0' }}>{s.region}</div>
                  </td>
                  <td style={{ padding: '10px 12px', color: '#5a6478' }}>{s.responsable}</td>
                  <td style={{ padding: '10px 12px', color: '#5a6478', fontSize: '11px' }}>
                    <div>{s.telephone}</div>
                    {s.email && <div style={{ color: '#8490a0' }}>{s.email}</div>}
                  </td>
                  <td style={{ padding: '10px 12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Users size={11} style={{ color: '#8490a0' }} />
                      <span style={{ color: '#1e2329', fontWeight: 600 }}>{s.membresCount}</span>
                    </div>
                  </td>
                  <td style={{ padding: '10px 12px' }}>
                    <span style={{
                      display: 'inline-flex', alignItems: 'center', gap: '5px',
                      backgroundColor: s.status === 'ACTIVE' ? '#daf0e6' : '#f0f2f5',
                      color: s.status === 'ACTIVE' ? '#1a5c38' : '#5a6478',
                      padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 500,
                    }}>
                      <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: s.status === 'ACTIVE' ? '#2d8653' : '#a8b0be' }} />
                      {s.status === 'ACTIVE' ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td style={{ padding: '10px 12px' }}>
                    <button
                      onClick={() => navigate(`/structures/${s.id}`)}
                      style={{ width: '26px', height: '26px', border: '1px solid #a0d8b8', borderRadius: '4px', backgroundColor: '#f0faf4', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      title="Voir la fiche structure"
                    >
                      <Eye size={12} color="#1e6b40" />
                    </button>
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