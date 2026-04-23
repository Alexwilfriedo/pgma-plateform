import React, { useState } from 'react';
import { Search, User, Building2, Landmark, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Topbar } from '../components/layout/Topbar';
import { StatusBadge } from '../components/ui/StatusBadge';
import { artisans, enterprises, structures } from '../data/mockData';

export function GlobalSearchPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const q = query.toLowerCase().trim();

  const artisanResults = q.length >= 2 ? artisans.filter(a =>
    a.nom.toLowerCase().includes(q) ||
    a.prenom.toLowerCase().includes(q) ||
    a.numeroDossier.toLowerCase().includes(q) ||
    a.metierPrincipal.toLowerCase().includes(q) ||
    a.telephone.includes(q) ||
    (a.cni || '').toLowerCase().includes(q)
  ) : [];

  const enterpriseResults = q.length >= 2 ? enterprises.filter(e =>
    e.nom.toLowerCase().includes(q) ||
    e.responsable.toLowerCase().includes(q) ||
    e.prefecture.toLowerCase().includes(q)
  ) : [];

  const structureResults = q.length >= 2 ? structures.filter(s =>
    s.nom.toLowerCase().includes(q) ||
    s.responsable.toLowerCase().includes(q) ||
    (s.sigle || '').toLowerCase().includes(q)
  ) : [];

  const totalResults = artisanResults.length + enterpriseResults.length + structureResults.length;
  const hasResults = totalResults > 0;
  const hasQuery = q.length >= 2;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar breadcrumb={['PGMA', 'Recherche globale']} />
      <div style={{ flex: 1, padding: '20px 24px', overflowY: 'auto', maxWidth: '900px', margin: '0 auto', width: '100%' }}>
        <div style={{ marginBottom: '20px' }}>
          <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#1e2329', marginBottom: '4px' }}>Recherche globale</h1>
          <p style={{ fontSize: '12px', color: '#5a6478' }}>Recherchez dans tous les modules : artisans, entreprises, structures</p>
        </div>

        {/* Search input */}
        <div style={{ position: 'relative', marginBottom: '24px' }}>
          <Search size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#8490a0' }} />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Rechercher par nom, numéro de dossier, CNI, téléphone, métier…"
            autoFocus
            style={{
              width: '100%',
              padding: '14px 16px 14px 48px',
              border: '2px solid #d0d5de',
              borderRadius: '8px',
              fontSize: '14px',
              backgroundColor: '#ffffff',
              outline: 'none',
              boxSizing: 'border-box',
              transition: 'border-color 0.15s',
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
            }}
            onFocus={e => { e.target.style.borderColor = '#1e6b40'; }}
            onBlur={e => { e.target.style.borderColor = '#d0d5de'; }}
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', border: 'none', background: 'none', color: '#8490a0', cursor: 'pointer', fontSize: '18px' }}
            >×</button>
          )}
        </div>

        {/* Quick filters */}
        {!hasQuery && (
          <div>
            <div style={{ fontSize: '11px', fontWeight: 700, color: '#8b5e3c', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '12px' }}>Raccourcis</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
              {[
                { label: 'Dossiers soumis', count: artisans.filter(a => a.dossierStatus === 'SOUMIS').length, path: '/validation', color: '#3b82f6' },
                { label: 'Artisans validés', count: artisans.filter(a => a.dossierStatus === 'VALIDE').length, path: '/enrolement', color: '#1e6b40' },
                { label: 'Cotisations en retard', count: 5, path: '/cotisations', color: '#c0392b' },
                { label: 'Entreprises actives', count: enterprises.filter(e => e.status === 'ACTIVE').length, path: '/entreprises', color: '#7c4a2d' },
                { label: 'Structures actives', count: structures.filter(s => s.status === 'ACTIVE').length, path: '/structures', color: '#8b5e3c' },
                { label: 'Cartes en production', count: 1, path: '/cartes-artisan', color: '#d97706' },
              ].map(item => (
                <button
                  key={item.label}
                  onClick={() => navigate(item.path)}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '12px 14px',
                    backgroundColor: '#ffffff',
                    border: '1px solid #e0e3e8',
                    borderLeft: `3px solid ${item.color}`,
                    borderRadius: '6px',
                    cursor: 'pointer',
                    transition: 'box-shadow 0.12s',
                    textAlign: 'left',
                  }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.boxShadow = 'none'}
                >
                  <span style={{ fontSize: '12px', color: '#3d4554' }}>{item.label}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontSize: '16px', fontWeight: 700, color: item.color }}>{item.count}</span>
                    <ChevronRight size={12} style={{ color: '#d0d5de' }} />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        {hasQuery && (
          <div>
            {!hasResults && (
              <div style={{ textAlign: 'center', padding: '40px', color: '#8490a0' }}>
                <Search size={32} style={{ marginBottom: '12px', opacity: 0.4 }} />
                <div style={{ fontSize: '14px', marginBottom: '4px' }}>Aucun résultat pour "{query}"</div>
                <div style={{ fontSize: '12px' }}>Vérifiez l'orthographe ou essayez un autre terme.</div>
              </div>
            )}

            {hasResults && (
              <div style={{ fontSize: '11px', color: '#5a6478', marginBottom: '16px' }}>
                <strong style={{ color: '#1e2329' }}>{totalResults}</strong> résultat(s) pour "<strong style={{ color: '#1e6b40' }}>{query}</strong>"
              </div>
            )}

            {/* Artisans */}
            {artisanResults.length > 0 && (
              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                  <User size={13} style={{ color: '#1e6b40' }} />
                  <span style={{ fontSize: '12px', fontWeight: 700, color: '#1e2329' }}>Artisans</span>
                  <span style={{ fontSize: '11px', backgroundColor: '#daf0e6', color: '#1a5c38', padding: '1px 6px', borderRadius: '10px' }}>{artisanResults.length}</span>
                </div>
                <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', overflow: 'hidden' }}>
                  {artisanResults.map((a, i) => (
                    <div
                      key={a.id}
                      onClick={() => navigate(`/dossiers/${a.id}`)}
                      style={{
                        padding: '10px 14px',
                        borderBottom: i < artisanResults.length - 1 ? '1px solid #f0f2f5' : 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                      onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#f7f8fa'}
                      onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = ''}
                    >
                      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '5px', backgroundColor: '#1a5c38', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 700, flexShrink: 0 }}>
                          {a.prenom[0]}{a.nom[0]}
                        </div>
                        <div>
                          <div style={{ fontWeight: 600, color: '#1e2329', fontSize: '13px' }}>{a.prenom} {a.nom}</div>
                          <div style={{ fontSize: '11px', color: '#5a6478' }}>
                            {a.numeroDossier} · {a.metierPrincipal} · {a.localisation.prefecture}
                          </div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                        <StatusBadge variant="dossier" value={a.dossierStatus} />
                        <ChevronRight size={13} style={{ color: '#d0d5de' }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Enterprises */}
            {enterpriseResults.length > 0 && (
              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                  <Building2 size={13} style={{ color: '#8b5e3c' }} />
                  <span style={{ fontSize: '12px', fontWeight: 700, color: '#1e2329' }}>Entreprises artisanales</span>
                  <span style={{ fontSize: '11px', backgroundColor: '#eedccc', color: '#6b3515', padding: '1px 6px', borderRadius: '10px' }}>{enterpriseResults.length}</span>
                </div>
                <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', overflow: 'hidden' }}>
                  {enterpriseResults.map((e, i) => (
                    <div
                      key={e.id}
                      style={{ padding: '10px 14px', borderBottom: i < enterpriseResults.length - 1 ? '1px solid #f0f2f5' : 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
                      onMouseEnter={ev => (ev.currentTarget as HTMLElement).style.backgroundColor = '#f7f8fa'}
                      onMouseLeave={ev => (ev.currentTarget as HTMLElement).style.backgroundColor = ''}
                    >
                      <div>
                        <div style={{ fontWeight: 600, color: '#1e2329' }}>{e.nom}</div>
                        <div style={{ fontSize: '11px', color: '#5a6478' }}>{e.secteurActivite} · {e.prefecture} · Resp. {e.responsable}</div>
                      </div>
                      <ChevronRight size={13} style={{ color: '#d0d5de' }} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Structures */}
            {structureResults.length > 0 && (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                  <Landmark size={13} style={{ color: '#7c4a2d' }} />
                  <span style={{ fontSize: '12px', fontWeight: 700, color: '#1e2329' }}>Structures</span>
                  <span style={{ fontSize: '11px', backgroundColor: '#faf3eb', color: '#6b3515', padding: '1px 6px', borderRadius: '10px' }}>{structureResults.length}</span>
                </div>
                <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', overflow: 'hidden' }}>
                  {structureResults.map((s, i) => (
                    <div
                      key={s.id}
                      style={{ padding: '10px 14px', borderBottom: i < structureResults.length - 1 ? '1px solid #f0f2f5' : 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
                      onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#f7f8fa'}
                      onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = ''}
                    >
                      <div>
                        <div style={{ fontWeight: 600, color: '#1e2329' }}>{s.nom} {s.sigle && `(${s.sigle})`}</div>
                        <div style={{ fontSize: '11px', color: '#5a6478' }}>{s.type.replace('_', ' ')} · {s.prefecture} · {s.membresCount} membres</div>
                      </div>
                      <ChevronRight size={13} style={{ color: '#d0d5de' }} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
