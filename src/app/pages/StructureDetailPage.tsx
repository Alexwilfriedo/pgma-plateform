import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import {
  ArrowLeft, Landmark, Users, ShieldCheck, Activity,
  History, MapPin, Phone, Mail, Calendar, ExternalLink,
  CheckCircle, AlertTriangle, Clock, XCircle,
  UserPlus, UserMinus
} from 'lucide-react';
import { Topbar } from '../components/layout/Topbar';
import { StatusBadge } from '../components/ui/StatusBadge';
import { structures, artisans, rattachements, cotisations, cartesArtisan } from '../data/mockData';

// ─── Helpers ──────────────────────────────────────────────────────────────────

function Field({ label, value, mono }: { label: string; value: string | React.ReactNode; mono?: boolean }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderBottom: '1px solid #f0f2f5' }}>
      <span style={{ fontSize: '12px', color: '#5a6478', flexShrink: 0 }}>{label}</span>
      <span style={{ fontSize: '12px', fontWeight: 500, color: '#1e2329', textAlign: 'right', fontFamily: mono ? 'monospace' : 'inherit' }}>
        {value}
      </span>
    </div>
  );
}

function SectionCard({ title, children, accent }: { title: string; children: React.ReactNode; accent?: string }) {
  return (
    <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', overflow: 'hidden', marginBottom: '14px' }}>
      <div style={{ padding: '9px 14px', backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8', borderLeft: `3px solid ${accent || '#8b5e3c'}` }}>
        <span style={{ fontSize: '11px', fontWeight: 700, color: accent ? '#1a5c38' : '#8b5e3c', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{title}</span>
      </div>
      <div style={{ padding: '14px' }}>{children}</div>
    </div>
  );
}

const TYPE_LABELS: Record<string, string> = {
  CHAMBRE_METIERS: 'Chambre des métiers',
  GROUPEMENT: 'Groupement',
  FEDERATION: 'Fédération',
  COOPERATIVE: 'Coopérative',
  ASSOCIATION: 'Association',
};

type TabKey = 'informations' | 'membres' | 'conformite' | 'activite' | 'historique';

const TABS: { key: TabKey; label: string; icon: React.ElementType }[] = [
  { key: 'informations', label: 'Informations', icon: Landmark },
  { key: 'membres', label: 'Membres / Artisans', icon: Users },
  { key: 'conformite', label: 'Vue conformité', icon: ShieldCheck },
  { key: 'activite', label: 'Activité admin.', icon: Activity },
  { key: 'historique', label: 'Historique', icon: History },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export function StructureDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabKey>('informations');
  const [membresStatusFilter, setMembresStatusFilter] = useState<string>('TOUS');

  const structure = structures.find(s => s.id === id);
  if (!structure) {
    return (
      <div style={{ padding: '60px', textAlign: 'center', color: '#5a6478' }}>
        <Landmark size={40} style={{ marginBottom: '12px', opacity: 0.3 }} />
        <div style={{ fontSize: '15px', fontWeight: 600 }}>Structure introuvable</div>
        <button onClick={() => navigate('/structures')} style={{ marginTop: '12px', color: '#1e6b40', border: 'none', background: 'none', cursor: 'pointer', fontSize: '13px', textDecoration: 'underline' }}>
          ← Retour aux structures
        </button>
      </div>
    );
  }

  // All rattachements for this structure
  const structureRattachements = rattachements.filter(r => r.structureId === structure.id)
    .sort((a, b) => new Date(b.dateInvitation).getTime() - new Date(a.dateInvitation).getTime());

  // Active (ACCEPTE) members
  const activeRattachements = structureRattachements.filter(r => r.status === 'ACCEPTE');
  const pendingRattachements = structureRattachements.filter(r => r.status === 'EN_ATTENTE');
  const refusedRattachements = structureRattachements.filter(r => r.status === 'REFUSE');
  const expiredRattachements = structureRattachements.filter(r => r.status === 'EXPIRE');

  // Active artisans with their full data
  const activeArtisans = activeRattachements.map(r => {
    const artisan = artisans.find(a => a.id === r.artisanId);
    const cot = cotisations.filter(c => c.artisanId === r.artisanId)
      .sort((a, b) => b.annee - a.annee)[0];
    const carte = cartesArtisan.find(c => c.artisanId === r.artisanId);
    return { rattachement: r, artisan, cot, carte };
  }).filter(item => item.artisan);

  const formatDate = (d: string) => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

  // Conformity metrics from active members
  const conformityStats = {
    total: activeArtisans.length,
    dossiersValides: activeArtisans.filter(m => m.artisan?.dossierStatus === 'VALIDE').length,
    cotisationsAJour: activeArtisans.filter(m => m.cot?.status === 'A_JOUR').length,
    cartesActives: activeArtisans.filter(m => m.carte?.status === 'ACTIVE').length,
    dossierEnAnomalic: activeArtisans.filter(m =>
      m.artisan?.dossierStatus === 'A_CORRIGER' || m.artisan?.dossierStatus === 'REJETE'
    ).length,
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar
        breadcrumb={['PGMA', 'Gestion', 'Structures', structure.nom]}
        actions={
          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              onClick={() => navigate('/structures')}
              style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '6px 12px', border: '1px solid #e0e3e8', borderRadius: '5px', backgroundColor: '#fff', fontSize: '12px', cursor: 'pointer', color: '#3d4554' }}
            >
              <ArrowLeft size={12} /> Structures
            </button>
            <button
              style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '6px 12px', border: '1px solid #a0d8b8', borderRadius: '5px', backgroundColor: '#f0faf4', fontSize: '12px', cursor: 'pointer', color: '#1e6b40', fontWeight: 600 }}
            >
              <UserPlus size={12} /> Inviter un artisan
            </button>
          </div>
        }
      />

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* Header card */}
        <div style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e0e3e8', padding: '16px 24px' }}>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
            <div style={{
              width: '52px', height: '52px', borderRadius: '10px',
              backgroundColor: '#3d2205', color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <Landmark size={24} color="#d4a882" />
            </div>

            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px', flexWrap: 'wrap' }}>
                <h1 style={{ fontSize: '19px', fontWeight: 700, color: '#1e2329' }}>{structure.nom}</h1>
                {structure.sigle && (
                  <span style={{ fontSize: '11px', backgroundColor: '#faf3eb', color: '#7c4a2d', padding: '2px 8px', borderRadius: '4px', border: '1px solid #d4a882', fontWeight: 600 }}>
                    {structure.sigle}
                  </span>
                )}
                <span style={{
                  fontSize: '10px', padding: '2px 8px', borderRadius: '4px', fontWeight: 700,
                  backgroundColor: structure.status === 'ACTIVE' ? '#daf0e6' : '#f0f2f5',
                  color: structure.status === 'ACTIVE' ? '#1a5c38' : '#5a6478',
                }}>
                  {structure.status === 'ACTIVE' ? 'ACTIVE' : 'INACTIVE'}
                </span>
                <span style={{ fontSize: '10px', backgroundColor: '#faf3eb', color: '#7c4a2d', padding: '2px 8px', borderRadius: '4px', border: '1px solid #d4a882', fontWeight: 600 }}>
                  GESTION INTERNE
                </span>
              </div>
              <div style={{ fontSize: '12px', color: '#8b5e3c', marginBottom: '10px', fontWeight: 500 }}>
                {TYPE_LABELS[structure.type]}
              </div>
              <div style={{ display: 'flex', gap: '18px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '12px', color: '#5a6478', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <MapPin size={11} /> {structure.prefecture} — {structure.region}
                </span>
                <span style={{ fontSize: '12px', color: '#5a6478', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Phone size={11} /> {structure.telephone}
                </span>
                {structure.email && (
                  <span style={{ fontSize: '12px', color: '#5a6478', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Mail size={11} /> {structure.email}
                  </span>
                )}
                <span style={{ fontSize: '12px', color: '#8b5e3c', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Users size={11} /> {structure.membresCount} membres déclarés · {activeArtisans.length} dans le registre PGMA
                </span>
              </div>
            </div>

            {/* Conformity score */}
            <div style={{ flexShrink: 0, backgroundColor: '#f7f8fa', border: '1px solid #e0e3e8', borderRadius: '8px', padding: '10px 14px', textAlign: 'center', minWidth: '100px' }}>
              <div style={{ fontSize: '22px', fontWeight: 700, color: conformityStats.total > 0 && conformityStats.dossiersValides / conformityStats.total > 0.7 ? '#1e6b40' : '#d97706' }}>
                {conformityStats.total > 0 ? Math.round((conformityStats.dossiersValides / conformityStats.total) * 100) : 0}%
              </div>
              <div style={{ fontSize: '10px', color: '#5a6478', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', lineHeight: 1.3 }}>Conformité<br />dossiers</div>
            </div>
          </div>

          {/* KPI strip */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px', marginTop: '14px' }}>
            {[
              { label: 'Membres actifs', value: activeArtisans.length, color: '#1e6b40', sub: 'rattachés ACCEPTE' },
              { label: 'En attente', value: pendingRattachements.length, color: '#d97706', sub: 'invitations' },
              { label: 'Dossiers validés', value: conformityStats.dossiersValides, color: '#2d8653', sub: 'parmi actifs' },
              { label: 'Cotisations à jour', value: conformityStats.cotisationsAJour, color: '#7c4a2d', sub: 'parmi actifs' },
              { label: 'Cartes actives', value: conformityStats.cartesActives, color: '#1a5c38', sub: 'parmi actifs' },
            ].map(k => (
              <div key={k.label} style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '5px', padding: '8px 10px', borderTop: `2px solid ${k.color}` }}>
                <div style={{ fontSize: '20px', fontWeight: 700, color: k.color }}>{k.value}</div>
                <div style={{ fontSize: '11px', fontWeight: 600, color: '#3d4554' }}>{k.label}</div>
                <div style={{ fontSize: '10px', color: '#a8b0be' }}>{k.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div style={{ backgroundColor: '#ffffff', borderBottom: '2px solid #e0e3e8', overflowX: 'auto' }}>
          <div style={{ display: 'flex', padding: '0 24px', width: 'max-content' }}>
            {TABS.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '6px',
                    padding: '10px 14px', border: 'none', backgroundColor: 'transparent',
                    cursor: 'pointer', fontSize: '12px',
                    fontWeight: activeTab === tab.key ? 600 : 400,
                    color: activeTab === tab.key ? '#1e6b40' : '#5a6478',
                    borderBottom: activeTab === tab.key ? '2px solid #1e6b40' : '2px solid transparent',
                    marginBottom: '-2px', whiteSpace: 'nowrap',
                  }}
                >
                  <Icon size={13} /> {tab.label}
                  {tab.key === 'membres' && pendingRattachements.length > 0 && (
                    <span style={{ backgroundColor: '#d97706', color: '#fff', fontSize: '9px', fontWeight: 700, padding: '1px 5px', borderRadius: '8px' }}>
                      {pendingRattachements.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: '20px 24px' }}>

          {/* ── Informations ── */}
          {activeTab === 'informations' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <SectionCard title="Identification">
                <Field label="Nom complet" value={structure.nom} />
                {structure.sigle && <Field label="Sigle" value={structure.sigle} />}
                <Field label="Identifiant système" value={structure.id.toUpperCase()} mono />
                <Field label="Type de structure" value={TYPE_LABELS[structure.type]} />
                <Field label="Date de création" value={formatDate(structure.dateCreation)} />
                <Field label="Statut" value={
                  <span style={{ fontSize: '11px', fontWeight: 600, color: structure.status === 'ACTIVE' ? '#1e6b40' : '#5a6478' }}>
                    {structure.status === 'ACTIVE' ? '● Active' : '● Inactive'}
                  </span>
                } />
              </SectionCard>

              <SectionCard title="Localisation & Contact">
                <Field label="Ville / Préfecture" value={structure.prefecture} />
                <Field label="Région" value={structure.region} />
                <Field label="Responsable" value={structure.responsable} />
                <Field label="Téléphone" value={
                  <a href={`tel:${structure.telephone}`} style={{ color: '#1e6b40', textDecoration: 'none' }}>{structure.telephone}</a>
                } />
                {structure.email && (
                  <Field label="Email" value={
                    <a href={`mailto:${structure.email}`} style={{ color: '#1e6b40', textDecoration: 'none' }}>{structure.email}</a>
                  } />
                )}
              </SectionCard>

              <SectionCard title="Membres — vue globale">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '10px' }}>
                  {[
                    { label: 'Membres déclarés', value: structure.membresCount, color: '#1e6b40' },
                    { label: 'Dans PGMA', value: activeArtisans.length, color: '#2d8653' },
                    { label: 'Invitations en attente', value: pendingRattachements.length, color: '#d97706' },
                    { label: 'Rattachements totaux', value: structureRattachements.length, color: '#8b5e3c' },
                  ].map(k => (
                    <div key={k.label} style={{ backgroundColor: '#f7f8fa', borderRadius: '5px', padding: '8px 10px', border: '1px solid #e0e3e8' }}>
                      <div style={{ fontSize: '18px', fontWeight: 700, color: k.color }}>{k.value}</div>
                      <div style={{ fontSize: '10px', color: '#5a6478' }}>{k.label}</div>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setActiveTab('membres')}
                  style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '6px', width: '100%', padding: '7px', border: '1px solid #a0d8b8', borderRadius: '5px', backgroundColor: '#f0faf4', fontSize: '11px', cursor: 'pointer', color: '#1e6b40', fontWeight: 600 }}
                >
                  <Users size={12} /> Voir tous les membres →
                </button>
              </SectionCard>

              <SectionCard title="Message métier">
                <div style={{ backgroundColor: '#faf3eb', border: '1px solid #d4a882', borderRadius: '5px', padding: '12px', display: 'flex', gap: '10px' }}>
                  <Landmark size={16} style={{ color: '#8b5e3c', flexShrink: 0, marginTop: '1px' }} />
                  <div style={{ fontSize: '12px', color: '#5c3317', lineHeight: 1.5 }}>
                    <strong>Structure artisanale = Gestion interne / Conformité / Encadrement</strong>
                    <br />
                    Distinct des entreprises commerciales (vitrines marché). Les structures servent à encadrer les artisans, gérer la conformité et faciliter l'accès aux droits collectifs.
                  </div>
                </div>
              </SectionCard>
            </div>
          )}

          {/* ── Membres / Artisans ── */}
          {activeTab === 'membres' && (
            <div>
              {/* Pending invitations */}
              {pendingRattachements.length > 0 && (
                <div style={{ backgroundColor: '#fff7ed', border: '1px solid #fed7aa', borderRadius: '6px', padding: '12px 14px', marginBottom: '14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                    <Clock size={14} style={{ color: '#d97706' }} />
                    <span style={{ fontSize: '12px', fontWeight: 700, color: '#92400e', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      {pendingRattachements.length} invitation(s) en attente de réponse
                    </span>
                  </div>
                  {pendingRattachements.map(r => (
                    <div key={r.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid #fed7aa' }}>
                      <span style={{ fontSize: '12px', fontWeight: 500, color: '#7c2d12' }}>{r.artisanNom}</span>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <span style={{ fontSize: '10px', color: '#92400e' }}>
                          Expire le {r.dateExpiration ? new Date(r.dateExpiration).toLocaleDateString('fr-FR') : '—'}
                        </span>
                        <StatusBadge variant="rattachement" value={r.status} />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Filter */}
              <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', color: '#5a6478' }}>Filtrer :</span>
                {['TOUS', 'ACCEPTE', 'EN_ATTENTE', 'REFUSE', 'EXPIRE'].map(s => (
                  <button
                    key={s}
                    onClick={() => setMembresStatusFilter(s)}
                    style={{
                      padding: '4px 10px', border: '1px solid',
                      borderColor: membresStatusFilter === s ? '#1e6b40' : '#d0d5de',
                      borderRadius: '4px', fontSize: '11px', cursor: 'pointer', fontWeight: membresStatusFilter === s ? 600 : 400,
                      backgroundColor: membresStatusFilter === s ? '#f0faf4' : '#fff',
                      color: membresStatusFilter === s ? '#1e6b40' : '#5a6478',
                    }}
                  >
                    {s === 'TOUS' ? `Tous (${structureRattachements.length})` :
                     s === 'ACCEPTE' ? `Actifs (${activeRattachements.length})` :
                     s === 'EN_ATTENTE' ? `En attente (${pendingRattachements.length})` :
                     s === 'REFUSE' ? `Refusés (${refusedRattachements.length})` :
                     `Expirés (${expiredRattachements.length})`}
                  </button>
                ))}
              </div>

              {/* Table */}
              {structureRattachements.filter(r => membresStatusFilter === 'TOUS' || r.status === membresStatusFilter).length === 0 ? (
                <div style={{ textAlign: 'center', padding: '32px', backgroundColor: '#f7f8fa', border: '1px solid #e0e3e8', borderRadius: '6px', color: '#8490a0', fontSize: '12px' }}>
                  <Users size={24} style={{ marginBottom: '8px', opacity: 0.4 }} />
                  <div>Aucun rattachement dans cette catégorie</div>
                </div>
              ) : (
                <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', overflow: 'hidden' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                    <thead>
                      <tr style={{ backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8' }}>
                        {['Artisan', 'Métier', 'Statut rattachement', 'Cotisation', 'Carte', 'Date invitation', 'Réponse', 'Actions'].map(h => (
                          <th key={h} style={{ padding: '7px 12px', textAlign: 'left', fontWeight: 600, color: '#5a6478', fontSize: '11px', whiteSpace: 'nowrap' }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {structureRattachements
                        .filter(r => membresStatusFilter === 'TOUS' || r.status === membresStatusFilter)
                        .map((r, i, arr) => {
                          const artisan = artisans.find(a => a.id === r.artisanId);
                          const cot = cotisations.filter(c => c.artisanId === r.artisanId)
                            .sort((a, b) => b.annee - a.annee)[0];
                          const carte = cartesArtisan.find(c => c.artisanId === r.artisanId);
                          return (
                            <tr key={r.id}
                              style={{ borderBottom: i < arr.length - 1 ? '1px solid #f0f2f5' : 'none' }}
                              onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#f9fafb'}
                              onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = ''}
                            >
                              <td style={{ padding: '8px 12px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                  <div style={{ width: '28px', height: '28px', borderRadius: '5px', backgroundColor: r.status === 'ACCEPTE' ? '#1a5c38' : '#8490a0', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 700, flexShrink: 0 }}>
                                    {r.artisanNom.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                  </div>
                                  <div>
                                    <div style={{ fontWeight: 600, color: '#1e2329' }}>{r.artisanNom}</div>
                                    {artisan && <div style={{ fontSize: '10px', color: '#8490a0', fontFamily: 'monospace' }}>{artisan.numeroDossier}</div>}
                                  </div>
                                </div>
                              </td>
                              <td style={{ padding: '8px 12px', fontSize: '11px', color: '#5a6478' }}>
                                {artisan?.metierPrincipal || '—'}
                              </td>
                              <td style={{ padding: '8px 12px' }}>
                                <StatusBadge variant="rattachement" value={r.status} />
                                {r.motifRefus && (
                                  <div style={{ fontSize: '10px', color: '#c0392b', marginTop: '2px', maxWidth: '140px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={r.motifRefus}>
                                    {r.motifRefus}
                                  </div>
                                )}
                              </td>
                              <td style={{ padding: '8px 12px' }}>
                                {cot ? <StatusBadge variant="cotisation" value={cot.status} /> : <span style={{ fontSize: '11px', color: '#a8b0be' }}>—</span>}
                              </td>
                              <td style={{ padding: '8px 12px' }}>
                                {carte ? <StatusBadge variant="carte" value={carte.status} /> : <span style={{ fontSize: '11px', color: '#a8b0be' }}>Non dem.</span>}
                              </td>
                              <td style={{ padding: '8px 12px', color: '#5a6478', fontSize: '11px', whiteSpace: 'nowrap' }}>
                                {new Date(r.dateInvitation).toLocaleDateString('fr-FR')}
                              </td>
                              <td style={{ padding: '8px 12px', color: '#5a6478', fontSize: '11px', whiteSpace: 'nowrap' }}>
                                {r.dateReponse ? new Date(r.dateReponse).toLocaleDateString('fr-FR') : '—'}
                              </td>
                              <td style={{ padding: '8px 12px' }}>
                                {artisan && (
                                  <button
                                    onClick={() => navigate(`/artisans/${artisan.id}`)}
                                    style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '4px 9px', border: '1px solid #a0d8b8', borderRadius: '4px', backgroundColor: '#f0faf4', fontSize: '11px', cursor: 'pointer', color: '#1e6b40', fontWeight: 500, whiteSpace: 'nowrap' }}
                                  >
                                    <ExternalLink size={10} /> Fiche
                                  </button>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* ── Conformité ── */}
          {activeTab === 'conformite' && (
            <div>
              {/* Overview gauges */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '16px' }}>
                {[
                  { label: 'Dossiers validés', value: conformityStats.dossiersValides, total: conformityStats.total, color: '#1e6b40', icon: CheckCircle },
                  { label: 'Cotisations à jour', value: conformityStats.cotisationsAJour, total: conformityStats.total, color: '#7c4a2d', icon: CheckCircle },
                  { label: 'Cartes actives', value: conformityStats.cartesActives, total: conformityStats.total, color: '#2563eb', icon: CheckCircle },
                  { label: 'Dossiers en anomalie', value: conformityStats.dossierEnAnomalic, total: conformityStats.total, color: '#ef4444', icon: AlertTriangle },
                ].map(k => {
                  const Icon = k.icon;
                  const pct = conformityStats.total > 0 ? Math.round((k.value / conformityStats.total) * 100) : 0;
                  return (
                    <div key={k.label} style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', padding: '14px', borderTop: `3px solid ${k.color}` }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                        <span style={{ fontSize: '11px', color: '#5a6478', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', lineHeight: 1.3 }}>{k.label}</span>
                        <Icon size={14} style={{ color: k.color, flexShrink: 0 }} />
                      </div>
                      <div style={{ fontSize: '28px', fontWeight: 700, color: k.color, marginBottom: '6px' }}>
                        {k.value}<span style={{ fontSize: '14px', color: '#a8b0be' }}>/{k.total}</span>
                      </div>
                      <div style={{ height: '4px', backgroundColor: '#f0f2f5', borderRadius: '2px', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${pct}%`, backgroundColor: k.color, borderRadius: '2px', transition: 'width 0.4s' }} />
                      </div>
                      <div style={{ fontSize: '10px', color: '#a8b0be', marginTop: '4px' }}>{pct}% des membres actifs</div>
                    </div>
                  );
                })}
              </div>

              {/* Detailed list */}
              {activeArtisans.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '28px', backgroundColor: '#f7f8fa', border: '1px solid #e0e3e8', borderRadius: '6px', color: '#8490a0', fontSize: '12px' }}>
                  Aucun artisan actif dans la structure
                </div>
              ) : (
                <SectionCard title="Détail conformité par artisan">
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                    <thead>
                      <tr style={{ backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8' }}>
                        {['Artisan', 'Métier', 'Dossier', 'Publiabilité', 'Cotisation', 'Carte', 'Anomalie', ''].map(h => (
                          <th key={h} style={{ padding: '6px 10px', textAlign: 'left', fontWeight: 600, color: '#5a6478', fontSize: '10px', whiteSpace: 'nowrap', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {activeArtisans.map(({ artisan: a, cot, carte }, i) => {
                        if (!a) return null;
                        const hasAnomaly = a.dossierStatus === 'A_CORRIGER' || a.dossierStatus === 'REJETE' ||
                          cot?.status === 'IMPAYEE' || carte?.status === 'SUSPENDUE';
                        return (
                          <tr key={a.id} style={{ borderBottom: i < activeArtisans.length - 1 ? '1px solid #f0f2f5' : 'none' }}
                            onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#f9fafb'}
                            onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = ''}
                          >
                            <td style={{ padding: '7px 10px', fontWeight: 600, color: '#1e2329' }}>{a.prenom} {a.nom}</td>
                            <td style={{ padding: '7px 10px', fontSize: '11px', color: '#5a6478' }}>{a.metierPrincipal}</td>
                            <td style={{ padding: '7px 10px' }}><StatusBadge variant="dossier" value={a.dossierStatus} /></td>
                            <td style={{ padding: '7px 10px' }}><StatusBadge variant="public" value={a.publicStatus} /></td>
                            <td style={{ padding: '7px 10px' }}>
                              {cot ? <StatusBadge variant="cotisation" value={cot.status} /> : <span style={{ fontSize: '11px', color: '#a8b0be' }}>—</span>}
                            </td>
                            <td style={{ padding: '7px 10px' }}>
                              {carte ? <StatusBadge variant="carte" value={carte.status} /> : <span style={{ fontSize: '11px', color: '#a8b0be' }}>Non dem.</span>}
                            </td>
                            <td style={{ padding: '7px 10px' }}>
                              {hasAnomaly ? (
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', backgroundColor: '#fdecea', color: '#c0392b', padding: '2px 7px', borderRadius: '4px', fontSize: '10px', fontWeight: 700 }}>
                                  <AlertTriangle size={9} /> Anomalie
                                </span>
                              ) : (
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', backgroundColor: '#daf0e6', color: '#1a5c38', padding: '2px 7px', borderRadius: '4px', fontSize: '10px', fontWeight: 700 }}>
                                  <CheckCircle size={9} /> OK
                                </span>
                              )}
                            </td>
                            <td style={{ padding: '7px 10px' }}>
                              <button
                                onClick={() => navigate(`/artisans/${a.id}`)}
                                style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '3px 8px', border: '1px solid #d0d5de', borderRadius: '4px', backgroundColor: '#fff', fontSize: '10px', cursor: 'pointer', color: '#5a6478' }}
                              >
                                <ExternalLink size={9} />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </SectionCard>
              )}
            </div>
          )}

          {/* ── Activité admin ── */}
          {activeTab === 'activite' && (
            <div style={{ maxWidth: '640px' }}>
              <SectionCard title="Tableau des rattachements">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginBottom: '12px' }}>
                  {[
                    { label: 'Rattachements validés', value: activeRattachements.length, color: '#1e6b40', icon: CheckCircle },
                    { label: 'En attente de réponse', value: pendingRattachements.length, color: '#d97706', icon: Clock },
                    { label: 'Refusés', value: refusedRattachements.length, color: '#c0392b', icon: XCircle },
                    { label: 'Expirés sans réponse', value: expiredRattachements.length, color: '#8490a0', icon: AlertTriangle },
                  ].map(k => {
                    const Icon = k.icon;
                    return (
                      <div key={k.label} style={{ backgroundColor: '#f7f8fa', border: '1px solid #e0e3e8', borderRadius: '5px', padding: '10px 12px', display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <Icon size={18} style={{ color: k.color, flexShrink: 0 }} />
                        <div>
                          <div style={{ fontSize: '18px', fontWeight: 700, color: k.color }}>{k.value}</div>
                          <div style={{ fontSize: '10px', color: '#5a6478' }}>{k.label}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </SectionCard>

              <SectionCard title="Anomalies détectées">
                {activeArtisans.filter(m => {
                  const a = m.artisan;
                  return a && (
                    a.dossierStatus === 'A_CORRIGER' || a.dossierStatus === 'REJETE' ||
                    m.cot?.status === 'IMPAYEE' || m.carte?.status === 'SUSPENDUE'
                  );
                }).length === 0 ? (
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', padding: '10px', backgroundColor: '#f0faf4', borderRadius: '5px' }}>
                    <CheckCircle size={16} style={{ color: '#1e6b40', flexShrink: 0 }} />
                    <span style={{ fontSize: '12px', color: '#1a5c38' }}>Aucune anomalie détectée sur les membres actifs</span>
                  </div>
                ) : (
                  activeArtisans.filter(m => {
                    const a = m.artisan;
                    return a && (
                      a.dossierStatus === 'A_CORRIGER' || a.dossierStatus === 'REJETE' ||
                      m.cot?.status === 'IMPAYEE' || m.carte?.status === 'SUSPENDUE'
                    );
                  }).map(({ artisan: a, cot, carte }) => {
                    if (!a) return null;
                    const reasons = [
                      (a.dossierStatus === 'A_CORRIGER') && 'Dossier à corriger',
                      (a.dossierStatus === 'REJETE') && 'Dossier rejeté',
                      (cot?.status === 'IMPAYEE') && 'Cotisation impayée',
                      (carte?.status === 'SUSPENDUE') && 'Carte suspendue',
                    ].filter(Boolean).join(' · ');
                    return (
                      <div key={a.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #f0f2f5' }}>
                        <div>
                          <div style={{ fontSize: '12px', fontWeight: 600, color: '#1e2329' }}>{a.prenom} {a.nom}</div>
                          <div style={{ fontSize: '10px', color: '#c0392b' }}>{reasons}</div>
                        </div>
                        <button
                          onClick={() => navigate(`/artisans/${a.id}`)}
                          style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '4px 9px', border: '1px solid #d0d5de', borderRadius: '4px', backgroundColor: '#fff', fontSize: '11px', cursor: 'pointer', color: '#5a6478' }}
                        >
                          <ExternalLink size={10} />
                        </button>
                      </div>
                    );
                  })
                )}
              </SectionCard>
            </div>
          )}

          {/* ── Historique ── */}
          {activeTab === 'historique' && (
            <div style={{ maxWidth: '640px' }}>
              <SectionCard title="Chronologie administrative">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {[
                    { date: structure.dateCreation, label: 'Création de la structure', detail: `${TYPE_LABELS[structure.type]} — ${structure.sigle || structure.nom}`, color: '#2563eb', icon: Landmark },
                    ...activeRattachements.map(r => ({
                      date: r.dateReponse || r.dateInvitation,
                      label: `Rattachement accepté : ${r.artisanNom}`,
                      detail: `Invité par ${r.agentInvitation}`,
                      color: '#1e6b40',
                      icon: UserPlus,
                    })),
                    ...refusedRattachements.map(r => ({
                      date: r.dateReponse || r.dateInvitation,
                      label: `Rattachement refusé : ${r.artisanNom}`,
                      detail: r.motifRefus || 'Refusé sans motif spécifié',
                      color: '#ef4444',
                      icon: UserMinus,
                    })),
                  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                    .map((evt, i) => {
                      const Icon = evt.icon;
                      return (
                        <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                          <div style={{ width: '30px', height: '30px', borderRadius: '50%', backgroundColor: `${evt.color}15`, border: `2px solid ${evt.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <Icon size={13} style={{ color: evt.color }} />
                          </div>
                          <div>
                            <div style={{ fontSize: '12px', fontWeight: 600, color: '#1e2329' }}>{evt.label}</div>
                            <div style={{ fontSize: '11px', color: '#5a6478', marginTop: '1px' }}>{evt.detail}</div>
                            <div style={{ fontSize: '10px', color: '#a8b0be', marginTop: '2px' }}>
                              {new Date(evt.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                            </div>
                          </div>
                        </div>
                      );
                    })
                  }
                </div>
              </SectionCard>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
