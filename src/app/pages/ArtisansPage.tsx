import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router';
import { Search, Eye, FileText, ChevronDown, X, Users, CheckCircle, CreditCard, Wifi } from 'lucide-react';
import { Topbar } from '../components/layout/Topbar';
import { StatusBadge } from '../components/ui/StatusBadge';
import {
  artisans, cotisations, cartesArtisan, rattachements, structures
} from '../data/mockData';
import type { DossierStatus, CotisationStatus, CarteStatus, ProStatus, PublicStatus } from '../types';

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getArtisanCotisationStatus(artisanId: string): CotisationStatus | null {
  const list = cotisations.filter(c => c.artisanId === artisanId);
  if (!list.length) return null;
  const sorted = [...list].sort((a, b) => b.annee - a.annee || b.periode.localeCompare(a.periode));
  return sorted[0].status;
}

function getArtisanCarte(artisanId: string) {
  return cartesArtisan.find(c => c.artisanId === artisanId) || null;
}

function getArtisanStructure(artisanId: string) {
  const rat = rattachements.find(r => r.artisanId === artisanId && r.status === 'ACCEPTE');
  if (!rat) return null;
  return rat;
}

// ─── ProStatus Badge ──────────────────────────────────────────────────────────

function ProBadge({ status }: { status: ProStatus }) {
  const cfg = {
    ACTIF: { label: 'Pro actif', bg: '#daf0e6', text: '#1a5c38', dot: '#2d8653' },
    INACTIF: { label: 'Pro inactif', bg: '#fef3c7', text: '#92400e', dot: '#f59e0b' },
    NON_INSCRIT: { label: 'Non inscrit', bg: '#f0f2f5', text: '#5a6478', dot: '#a8b0be' },
  }[status];
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', backgroundColor: cfg.bg, color: cfg.text, padding: '2px 7px', borderRadius: '4px', fontSize: '11px', fontWeight: 500, whiteSpace: 'nowrap' }}>
      <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: cfg.dot }} />
      {cfg.label}
    </span>
  );
}

function SituationBadge({ artisanId, situationType }: { artisanId: string; situationType: string }) {
  const rat = getArtisanStructure(artisanId);
  if (situationType === 'RATTACHE' && rat) {
    return (
      <div>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', backgroundColor: '#dbeafe', color: '#1d4ed8', padding: '2px 7px', borderRadius: '4px', fontSize: '11px', fontWeight: 500 }}>
          Rattaché
        </span>
        <div style={{ fontSize: '10px', color: '#5a6478', marginTop: '2px', maxWidth: '140px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {rat.structureNom.length > 26 ? rat.structureNom.slice(0, 26) + '…' : rat.structureNom}
        </div>
      </div>
    );
  }
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', backgroundColor: '#f0f2f5', color: '#5a6478', padding: '2px 7px', borderRadius: '4px', fontSize: '11px', fontWeight: 500 }}>
      Indépendant
    </span>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export function ArtisansPage() {
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [metierFilter, setMetierFilter] = useState('TOUS');
  const [villeFilter, setVilleFilter] = useState('TOUS');
  const [situationFilter, setSituationFilter] = useState<'TOUS' | 'INDEPENDANT' | 'RATTACHE'>('TOUS');
  const [dossierFilter, setDossierFilter] = useState<DossierStatus | 'TOUS'>('TOUS');
  const [cotisationFilter, setCotisationFilter] = useState<CotisationStatus | 'TOUS' | 'NON_ASSUJETTI'>('TOUS');
  const [carteFilter, setCarteFilter] = useState<CarteStatus | 'TOUS' | 'NON_DEMANDEE'>('TOUS');
  const [proFilter, setProFilter] = useState<ProStatus | 'TOUS'>('TOUS');
  const [showAdvanced, setShowAdvanced] = useState(false);

  const metiers = useMemo(() => ['TOUS', ...Array.from(new Set(artisans.map(a => a.metierPrincipal)))], []);
  const villes = useMemo(() => ['TOUS', ...Array.from(new Set(artisans.map(a => a.localisation.prefecture)))], []);

  const filtered = useMemo(() => {
    return artisans.filter(a => {
      const q = search.toLowerCase();
      const matchSearch = !search ||
        a.nom.toLowerCase().includes(q) ||
        a.prenom.toLowerCase().includes(q) ||
        a.numeroDossier.toLowerCase().includes(q) ||
        a.metierPrincipal.toLowerCase().includes(q) ||
        a.telephone.includes(q) ||
        (a.cni || '').toLowerCase().includes(q) ||
        a.localisation.commune.toLowerCase().includes(q) ||
        a.localisation.prefecture.toLowerCase().includes(q);
      const matchMetier = metierFilter === 'TOUS' || a.metierPrincipal === metierFilter;
      const matchVille = villeFilter === 'TOUS' || a.localisation.prefecture === villeFilter;
      const matchSituation = situationFilter === 'TOUS' || a.situationType === situationFilter;
      const matchDossier = dossierFilter === 'TOUS' || a.dossierStatus === dossierFilter;
      const matchPro = proFilter === 'TOUS' || a.proStatus === proFilter;

      let matchCotisation = true;
      if (cotisationFilter !== 'TOUS') {
        const cst = getArtisanCotisationStatus(a.id);
        if (cotisationFilter === 'NON_ASSUJETTI') {
          matchCotisation = cst === null;
        } else {
          matchCotisation = cst === cotisationFilter;
        }
      }

      let matchCarte = true;
      if (carteFilter !== 'TOUS') {
        const carte = getArtisanCarte(a.id);
        if (carteFilter === 'NON_DEMANDEE') {
          matchCarte = !carte;
        } else {
          matchCarte = carte?.status === carteFilter;
        }
      }

      return matchSearch && matchMetier && matchVille && matchSituation && matchDossier && matchCotisation && matchCarte && matchPro;
    });
  }, [search, metierFilter, villeFilter, situationFilter, dossierFilter, cotisationFilter, carteFilter, proFilter]);

  const stats = useMemo(() => ({
    total: artisans.length,
    publies: artisans.filter(a => a.publicStatus === 'PUBLIE').length,
    valides: artisans.filter(a => a.dossierStatus === 'VALIDE').length,
    cotisationsAJour: artisans.filter(a => getArtisanCotisationStatus(a.id) === 'A_JOUR').length,
    cartesActives: artisans.filter(a => getArtisanCarte(a.id)?.status === 'ACTIVE').length,
    rattaches: artisans.filter(a => a.situationType === 'RATTACHE').length,
  }), []);

  const hasActiveFilters = search || metierFilter !== 'TOUS' || villeFilter !== 'TOUS' ||
    situationFilter !== 'TOUS' || dossierFilter !== 'TOUS' || cotisationFilter !== 'TOUS' ||
    carteFilter !== 'TOUS' || proFilter !== 'TOUS';

  const resetFilters = () => {
    setSearch(''); setMetierFilter('TOUS'); setVilleFilter('TOUS');
    setSituationFilter('TOUS'); setDossierFilter('TOUS'); setCotisationFilter('TOUS');
    setCarteFilter('TOUS'); setProFilter('TOUS');
  };

  const SelectFilter = ({ value, onChange, options, label }: {
    value: string;
    onChange: (v: string) => void;
    options: { value: string; label: string }[];
    label: string;
  }) => (
    <div style={{ position: 'relative' }}>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{ padding: '6px 26px 6px 10px', border: `1px solid ${value !== 'TOUS' ? '#1e6b40' : '#d0d5de'}`, borderRadius: '5px', fontSize: '11px', appearance: 'none', backgroundColor: value !== 'TOUS' ? '#f0faf4' : '#fff', cursor: 'pointer', outline: 'none', color: value !== 'TOUS' ? '#1a5c38' : '#3d4554', fontWeight: value !== 'TOUS' ? 600 : 400 }}
      >
        <option value="TOUS">{label}</option>
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      <ChevronDown size={11} style={{ position: 'absolute', right: '7px', top: '50%', transform: 'translateY(-50%)', color: '#8490a0', pointerEvents: 'none' }} />
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar
        breadcrumb={['PGMA', 'Registre', 'Artisans']}
        actions={
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '11px', color: '#8490a0' }}>{artisans.length} artisan(s) dans le registre</span>
          </div>
        }
      />

      <div style={{ flex: 1, padding: '20px 24px', overflowY: 'auto' }}>

        {/* Header */}
        <div style={{ marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
            <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#1e2329' }}>Artisans</h1>
            <span style={{ fontSize: '11px', backgroundColor: '#faf3eb', color: '#7c4a2d', border: '1px solid #d4a882', padding: '2px 8px', borderRadius: '4px', fontWeight: 600 }}>
              REGISTRE OPÉRATIONNEL
            </span>
          </div>
          <p style={{ fontSize: '12px', color: '#5a6478' }}>Vue unifiée du registre vivant — statuts dossier, cotisation, carte, structure et écosystème Pro</p>
        </div>

        {/* KPI strip */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '10px', marginBottom: '16px' }}>
          {[
            { label: 'Total registre', value: stats.total, color: '#1e6b40', icon: Users },
            { label: 'Dossiers validés', value: stats.valides, color: '#2d8653', icon: CheckCircle },
            { label: 'Publiés', value: stats.publies, color: '#1a5c38', icon: CheckCircle },
            { label: 'Cotisations à jour', value: stats.cotisationsAJour, color: '#7c4a2d', icon: CheckCircle },
            { label: 'Cartes actives', value: stats.cartesActives, color: '#8b5e3c', icon: CreditCard },
            { label: 'Rattachés', value: stats.rattaches, color: '#2563eb', icon: Users },
          ].map(k => {
            const Icon = k.icon;
            return (
              <div key={k.label} style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderTop: `3px solid ${k.color}`, borderRadius: '6px', padding: '10px 12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                  <span style={{ fontSize: '10px', fontWeight: 600, color: '#5a6478', textTransform: 'uppercase', letterSpacing: '0.05em', lineHeight: 1.3 }}>{k.label}</span>
                  <div style={{ width: '22px', height: '22px', borderRadius: '4px', backgroundColor: `${k.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={12} style={{ color: k.color }} />
                  </div>
                </div>
                <div style={{ fontSize: '22px', fontWeight: 700, color: k.color, lineHeight: 1 }}>{k.value}</div>
              </div>
            );
          })}
        </div>

        {/* Filter bar */}
        <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', padding: '12px 14px', marginBottom: '14px' }}>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
            {/* Search */}
            <div style={{ position: 'relative', flex: '1', minWidth: '200px' }}>
              <Search size={13} style={{ position: 'absolute', left: '9px', top: '50%', transform: 'translateY(-50%)', color: '#8490a0' }} />
              <input
                type="text"
                placeholder="Rechercher par nom, dossier, CNI, téléphone, commune…"
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{ width: '100%', padding: '6px 10px 6px 28px', border: '1px solid #d0d5de', borderRadius: '5px', fontSize: '12px', outline: 'none', backgroundColor: '#fff', boxSizing: 'border-box' }}
              />
            </div>

            <SelectFilter
              value={metierFilter}
              onChange={setMetierFilter}
              label="Métier"
              options={metiers.filter(m => m !== 'TOUS').map(m => ({ value: m, label: m }))}
            />
            <SelectFilter
              value={villeFilter}
              onChange={setVilleFilter}
              label="Ville / District"
              options={villes.filter(v => v !== 'TOUS').map(v => ({ value: v, label: v }))}
            />
            <SelectFilter
              value={situationFilter}
              onChange={v => setSituationFilter(v as any)}
              label="Situation"
              options={[{ value: 'INDEPENDANT', label: 'Indépendant' }, { value: 'RATTACHE', label: 'Rattaché' }]}
            />
            <SelectFilter
              value={dossierFilter}
              onChange={v => setDossierFilter(v as any)}
              label="Statut dossier"
              options={[
                { value: 'BROUILLON', label: 'Brouillon' },
                { value: 'SOUMIS', label: 'Soumis' },
                { value: 'EN_VALIDATION', label: 'En validation' },
                { value: 'A_CORRIGER', label: 'À corriger' },
                { value: 'VALIDE', label: 'Validé' },
                { value: 'REJETE', label: 'Rejeté' },
              ]}
            />

            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '6px 10px', border: '1px solid #d0d5de', borderRadius: '5px', backgroundColor: showAdvanced ? '#f0faf4' : '#fff', fontSize: '11px', cursor: 'pointer', color: showAdvanced ? '#1e6b40' : '#5a6478', fontWeight: showAdvanced ? 600 : 400, whiteSpace: 'nowrap' }}
            >
              Filtres avancés {showAdvanced ? '▲' : '▼'}
            </button>

            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '5px 9px', border: '1px solid #f5c6c2', borderRadius: '5px', backgroundColor: '#fdecea', fontSize: '11px', cursor: 'pointer', color: '#c0392b', fontWeight: 500, whiteSpace: 'nowrap' }}
              >
                <X size={10} /> Réinitialiser
              </button>
            )}

            <span style={{ fontSize: '11px', color: '#8490a0', marginLeft: 'auto', whiteSpace: 'nowrap' }}>
              {filtered.length} / {artisans.length} artisan(s)
            </span>
          </div>

          {/* Advanced filters */}
          {showAdvanced && (
            <div style={{ display: 'flex', gap: '8px', marginTop: '10px', paddingTop: '10px', borderTop: '1px solid #f0f2f5', flexWrap: 'wrap', alignItems: 'center' }}>
              <span style={{ fontSize: '11px', fontWeight: 600, color: '#8b5e3c', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Filtres avancés</span>
              <SelectFilter
                value={cotisationFilter}
                onChange={v => setCotisationFilter(v as any)}
                label="Cotisation"
                options={[
                  { value: 'A_JOUR', label: 'À jour' },
                  { value: 'EN_RETARD', label: 'En retard' },
                  { value: 'IMPAYEE', label: 'Impayée' },
                  { value: 'NON_ASSUJETTI', label: 'Non assujetti' },
                ]}
              />
              <SelectFilter
                value={carteFilter}
                onChange={v => setCarteFilter(v as any)}
                label="Carte Artisan"
                options={[
                  { value: 'DEMANDEE', label: 'Demandée' },
                  { value: 'EN_PRODUCTION', label: 'En production' },
                  { value: 'ACTIVE', label: 'Active' },
                  { value: 'SUSPENDUE', label: 'Suspendue' },
                  { value: 'EXPIREE', label: 'Expirée' },
                  { value: 'NON_DEMANDEE', label: 'Non demandée' },
                ]}
              />
              <SelectFilter
                value={proFilter}
                onChange={v => setProFilter(v as any)}
                label="Compte Pro"
                options={[
                  { value: 'ACTIF', label: 'Pro actif' },
                  { value: 'INACTIF', label: 'Pro inactif' },
                  { value: 'NON_INSCRIT', label: 'Non inscrit' },
                ]}
              />
            </div>
          )}
        </div>

        {/* Table */}
        <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8' }}>
                {[
                  'Artisan', 'Métier', 'Localisation', 'Situation',
                  'Dossier', 'Visibilité', 'Cotisation', 'Carte', 'Pro', 'Dernière MAJ', 'Actions'
                ].map(h => (
                  <th key={h} style={{ padding: '8px 10px', textAlign: 'left', fontWeight: 600, color: '#5a6478', fontSize: '10px', whiteSpace: 'nowrap', textTransform: 'uppercase', letterSpacing: '0.05em', borderRight: '1px solid #f0f2f5' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={11} style={{ padding: '40px', textAlign: 'center', color: '#8490a0', fontSize: '13px' }}>
                    <Users size={28} style={{ marginBottom: '10px', opacity: 0.4 }} />
                    <div>Aucun artisan ne correspond aux filtres sélectionnés.</div>
                    {hasActiveFilters && (
                      <button onClick={resetFilters} style={{ marginTop: '8px', padding: '5px 12px', border: '1px solid #d0d5de', borderRadius: '5px', backgroundColor: '#fff', fontSize: '11px', cursor: 'pointer', color: '#1e6b40' }}>
                        Réinitialiser les filtres
                      </button>
                    )}
                  </td>
                </tr>
              ) : (
                filtered.map((a, i) => {
                  const cotStatus = getArtisanCotisationStatus(a.id);
                  const carte = getArtisanCarte(a.id);
                  return (
                    <tr
                      key={a.id}
                      style={{ borderBottom: i < filtered.length - 1 ? '1px solid #f0f2f5' : 'none', cursor: 'pointer' }}
                      onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#f9fafb'}
                      onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = ''}
                    >
                      {/* Artisan */}
                      <td style={{ padding: '9px 10px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                          <div style={{ width: '30px', height: '30px', borderRadius: '6px', backgroundColor: '#1a5c38', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700, flexShrink: 0 }}>
                            {a.prenom[0]}{a.nom[0]}
                          </div>
                          <div>
                            <div style={{ fontWeight: 600, color: '#1e2329' }}>{a.prenom} {a.nom}</div>
                            <div style={{ fontSize: '10px', color: '#8490a0', fontFamily: 'monospace' }}>{a.numeroDossier}</div>
                          </div>
                        </div>
                        {a.prioritaire && (
                          <span style={{ fontSize: '9px', backgroundColor: '#fdecea', color: '#c0392b', padding: '1px 5px', borderRadius: '3px', fontWeight: 700, display: 'inline-block', marginTop: '3px', marginLeft: '39px' }}>PRIORITAIRE</span>
                        )}
                      </td>

                      {/* Métier */}
                      <td style={{ padding: '9px 10px', maxWidth: '130px' }}>
                        <div style={{ color: '#1e2329', fontWeight: 500, fontSize: '11px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{a.metierPrincipal}</div>
                        <div style={{ fontSize: '10px', color: '#8b5e3c', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{a.secteurActivite}</div>
                      </td>

                      {/* Localisation */}
                      <td style={{ padding: '9px 10px' }}>
                        <div style={{ color: '#1e2329', fontSize: '11px' }}>{a.localisation.commune}</div>
                        <div style={{ fontSize: '10px', color: '#8490a0' }}>{a.localisation.prefecture}</div>
                      </td>

                      {/* Situation */}
                      <td style={{ padding: '9px 10px' }}>
                        <SituationBadge artisanId={a.id} situationType={a.situationType} />
                      </td>

                      {/* Dossier */}
                      <td style={{ padding: '9px 10px' }}>
                        <StatusBadge variant="dossier" value={a.dossierStatus} />
                      </td>

                      {/* Visibilité */}
                      <td style={{ padding: '9px 10px' }}>
                        <StatusBadge variant="public" value={a.publicStatus} />
                      </td>

                      {/* Cotisation */}
                      <td style={{ padding: '9px 10px' }}>
                        {cotStatus ? (
                          <StatusBadge variant="cotisation" value={cotStatus} />
                        ) : (
                          <span style={{ fontSize: '11px', color: '#a8b0be' }}>—</span>
                        )}
                      </td>

                      {/* Carte */}
                      <td style={{ padding: '9px 10px' }}>
                        {carte ? (
                          <StatusBadge variant="carte" value={carte.status} />
                        ) : (
                          <span style={{ fontSize: '11px', color: '#a8b0be' }}>Non dem.</span>
                        )}
                      </td>

                      {/* Pro */}
                      <td style={{ padding: '9px 10px' }}>
                        <ProBadge status={a.proStatus} />
                      </td>

                      {/* Dernière MAJ */}
                      <td style={{ padding: '9px 10px', color: '#8490a0', fontSize: '10px', whiteSpace: 'nowrap' }}>
                        {new Date(a.dateMaj).toLocaleDateString('fr-FR')}
                      </td>

                      {/* Actions */}
                      <td style={{ padding: '9px 10px' }}>
                        <div style={{ display: 'flex', gap: '4px' }}>
                          <button
                            onClick={() => navigate(`/artisans/${a.id}`)}
                            title="Fiche artisan"
                            style={{ width: '26px', height: '26px', border: '1px solid #a0d8b8', borderRadius: '4px', backgroundColor: '#f0faf4', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                          >
                            <Eye size={12} color="#1e6b40" />
                          </button>
                          <button
                            onClick={() => navigate(`/dossiers/${a.id}`)}
                            title="Dossier administratif"
                            style={{ width: '26px', height: '26px', border: '1px solid #d0d5de', borderRadius: '4px', backgroundColor: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                          >
                            <FileText size={12} color="#5a6478" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>

          {/* Footer */}
          {filtered.length > 0 && (
            <div style={{ padding: '8px 14px', borderTop: '1px solid #e0e3e8', backgroundColor: '#f7f8fa', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '11px', color: '#8490a0' }}>
                {filtered.length} artisan(s) affiché(s) sur {artisans.length} dans le registre
              </span>
              <div style={{ display: 'flex', gap: '12px', fontSize: '11px', color: '#5a6478' }}>
                <span>
                  <strong style={{ color: '#1e6b40' }}>{filtered.filter(a => a.situationType === 'RATTACHE').length}</strong> rattachés
                </span>
                <span>
                  <strong style={{ color: '#1e6b40' }}>{filtered.filter(a => a.proStatus === 'ACTIF').length}</strong> Pro actifs
                </span>
                <span>
                  <strong style={{ color: '#1e6b40' }}>{filtered.filter(a => getArtisanCarte(a.id)?.status === 'ACTIVE').length}</strong> cartes actives
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
