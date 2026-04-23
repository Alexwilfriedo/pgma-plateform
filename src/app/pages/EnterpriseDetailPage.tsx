import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import {
  ArrowLeft, Building2, User, Users, Globe, History,
  MapPin, Phone, Mail, Calendar, ExternalLink,
  CheckCircle, AlertTriangle, Clock, FileText,
  ShieldCheck, Eye, EyeOff
} from 'lucide-react';
import { Topbar } from '../components/layout/Topbar';
import { StatusBadge } from '../components/ui/StatusBadge';
import { enterprises, artisans, cotisations, cartesArtisan } from '../data/mockData';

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

type TabKey = 'informations' | 'responsable' | 'artisans' | 'marche' | 'historique';

const TABS: { key: TabKey; label: string; icon: React.ElementType }[] = [
  { key: 'informations', label: 'Informations générales', icon: Building2 },
  { key: 'responsable', label: 'Responsable', icon: User },
  { key: 'artisans', label: 'Artisans liés', icon: Users },
  { key: 'marche', label: 'Présence marché', icon: Globe },
  { key: 'historique', label: 'Historique', icon: History },
];

const TYPE_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  ACTIVE:    { bg: '#daf0e6', text: '#1a5c38', border: '#a0d8b8' },
  INACTIVE:  { bg: '#f0f2f5', text: '#5a6478', border: '#d0d5de' },
  SUSPENDUE: { bg: '#fdecea', text: '#9b1c1c', border: '#f5c6c2' },
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export function EnterpriseDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabKey>('informations');

  const enterprise = enterprises.find(e => e.id === id);
  if (!enterprise) {
    return (
      <div style={{ padding: '60px', textAlign: 'center', color: '#5a6478' }}>
        <Building2 size={40} style={{ marginBottom: '12px', opacity: 0.3 }} />
        <div style={{ fontSize: '15px', fontWeight: 600 }}>Entreprise introuvable</div>
        <button onClick={() => navigate('/entreprises')} style={{ marginTop: '12px', color: '#1e6b40', border: 'none', background: 'none', cursor: 'pointer', fontSize: '13px', textDecoration: 'underline' }}>
          ← Retour aux entreprises
        </button>
      </div>
    );
  }

  // Find artisans linked to this enterprise
  // Primary link: artisan whose "prenom nom" matches the responsable
  const linkedResponsableArtisan = artisans.find(a =>
    `${a.prenom} ${a.nom}` === enterprise.responsable
  );

  // Additional artisans: same secteur + same commune (simulating linked artisans)
  const linkedArtisans = artisans.filter(a =>
    a.secteurActivite === enterprise.secteurActivite &&
    a.localisation.commune === enterprise.commune
  );

  const sc = TYPE_COLORS[enterprise.status];
  const formatDate = (d: string) => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

  // Completeness
  const completenessFields = [
    enterprise.nom, enterprise.raisonSociale, enterprise.responsable,
    enterprise.telephone, enterprise.secteurActivite, enterprise.commune,
    enterprise.formeJuridique, enterprise.dateCreation,
  ];
  const completeness = Math.round((completenessFields.filter(Boolean).length / completenessFields.length) * 100);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar
        breadcrumb={['PGMA', 'Gestion', 'Entreprises artisanales', enterprise.nom]}
        actions={
          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              onClick={() => navigate('/entreprises')}
              style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '6px 12px', border: '1px solid #e0e3e8', borderRadius: '5px', backgroundColor: '#fff', fontSize: '12px', cursor: 'pointer', color: '#3d4554' }}
            >
              <ArrowLeft size={12} /> Entreprises
            </button>
            {enterprise.status === 'ACTIVE' ? (
              <button style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '6px 12px', border: '1px solid #f5c6c2', borderRadius: '5px', backgroundColor: '#fdecea', fontSize: '12px', cursor: 'pointer', color: '#c0392b', fontWeight: 500 }}>
                <EyeOff size={12} /> Suspendre
              </button>
            ) : enterprise.status === 'SUSPENDUE' ? (
              <button style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '6px 12px', border: '1px solid #a0d8b8', borderRadius: '5px', backgroundColor: '#f0faf4', fontSize: '12px', cursor: 'pointer', color: '#1e6b40', fontWeight: 500 }}>
                <Eye size={12} /> Réactiver
              </button>
            ) : null}
          </div>
        }
      />

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* Header card */}
        <div style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e0e3e8', padding: '16px 24px' }}>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
            {/* Avatar */}
            <div style={{
              width: '52px', height: '52px', borderRadius: '10px',
              backgroundColor: '#0f2d1a', color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '18px', fontWeight: 700, flexShrink: 0,
            }}>
              <Building2 size={24} color="#52b87a" />
            </div>

            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px', flexWrap: 'wrap' }}>
                <h1 style={{ fontSize: '19px', fontWeight: 700, color: '#1e2329' }}>{enterprise.nom}</h1>
                <span style={{
                  fontSize: '10px', padding: '2px 8px', borderRadius: '4px', fontWeight: 700,
                  backgroundColor: sc.bg, color: sc.text, border: `1px solid ${sc.border}`,
                }}>
                  {enterprise.status}
                </span>
                <span style={{ fontSize: '10px', backgroundColor: '#f0faf4', color: '#1a5c38', padding: '2px 8px', borderRadius: '4px', border: '1px solid #a0d8b8', fontWeight: 600 }}>
                  VITRINE MARCHÉ
                </span>
              </div>
              <div style={{ fontSize: '12px', color: '#8490a0', marginBottom: '10px' }}>
                {enterprise.raisonSociale} · {enterprise.formeJuridique}
              </div>
              <div style={{ display: 'flex', gap: '18px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '12px', color: '#5a6478', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <MapPin size={11} /> {enterprise.commune}, {enterprise.prefecture}
                </span>
                <span style={{ fontSize: '12px', color: '#5a6478', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Phone size={11} />
                  <a href={`tel:${enterprise.responsable}`} style={{ color: '#5a6478', textDecoration: 'none' }}>{enterprise.responsable}</a>
                </span>
                <span style={{ fontSize: '12px', color: '#8b5e3c', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Users size={11} /> {enterprise.artisansRattaches} artisan(s) rattaché(s)
                </span>
                <span style={{ fontSize: '12px', color: '#5a6478', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Calendar size={11} /> Créée le {new Date(enterprise.dateCreation).toLocaleDateString('fr-FR')}
                </span>
              </div>
            </div>

            {/* Completeness */}
            <div style={{ flexShrink: 0, textAlign: 'center', backgroundColor: '#f7f8fa', border: '1px solid #e0e3e8', borderRadius: '8px', padding: '10px 16px' }}>
              <div style={{ fontSize: '22px', fontWeight: 700, color: completeness >= 80 ? '#1e6b40' : '#d97706' }}>
                {completeness}%
              </div>
              <div style={{ fontSize: '10px', color: '#5a6478', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Complétude</div>
              <div style={{ height: '4px', backgroundColor: '#e0e3e8', borderRadius: '2px', marginTop: '6px', width: '60px' }}>
                <div style={{ height: '100%', width: `${completeness}%`, backgroundColor: completeness >= 80 ? '#1e6b40' : '#d97706', borderRadius: '2px' }} />
              </div>
            </div>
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
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: '20px 24px' }}>

          {/* ── Informations générales ── */}
          {activeTab === 'informations' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <SectionCard title="Identification">
                <Field label="Nom commercial" value={enterprise.nom} />
                <Field label="Raison sociale" value={enterprise.raisonSociale} />
                <Field label="Identifiant" value={enterprise.id.toUpperCase()} mono />
                <Field label="Forme juridique" value={enterprise.formeJuridique} />
                <Field label="Secteur d'activité" value={enterprise.secteurActivite} />
                <Field label="Date de création" value={formatDate(enterprise.dateCreation)} />
              </SectionCard>

              <SectionCard title="Localisation">
                <Field label="Commune" value={enterprise.commune} />
                <Field label="Ville / District" value={enterprise.prefecture} />
                <Field label="Région" value={enterprise.region} />
              </SectionCard>

              <SectionCard title="Statut & Conformité">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {[
                    { label: 'Statut entreprise', badge: (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', backgroundColor: sc.bg, color: sc.text, padding: '3px 9px', borderRadius: '4px', fontSize: '11px', fontWeight: 600 }}>
                        <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: sc.text }} />
                        {enterprise.status === 'ACTIVE' ? 'Active' : enterprise.status === 'SUSPENDUE' ? 'Suspendue' : 'Inactive'}
                      </span>
                    )},
                    { label: 'Visibilité marché', badge: (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', backgroundColor: enterprise.status === 'ACTIVE' ? '#daf0e6' : '#fdecea', color: enterprise.status === 'ACTIVE' ? '#1a5c38' : '#9b1c1c', padding: '3px 9px', borderRadius: '4px', fontSize: '11px', fontWeight: 500 }}>
                        {enterprise.status === 'ACTIVE' ? <Eye size={11} /> : <EyeOff size={11} />}
                        {enterprise.status === 'ACTIVE' ? 'Visible publiquement' : 'Non visible'}
                      </span>
                    )},
                    { label: 'Complétude dossier', badge: (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ height: '5px', width: '80px', backgroundColor: '#e0e3e8', borderRadius: '3px', overflow: 'hidden' }}>
                          <div style={{ height: '100%', width: `${completeness}%`, backgroundColor: completeness >= 80 ? '#1e6b40' : '#d97706', borderRadius: '3px' }} />
                        </div>
                        <span style={{ fontSize: '12px', fontWeight: 600, color: completeness >= 80 ? '#1e6b40' : '#d97706' }}>{completeness}%</span>
                      </div>
                    )},
                  ].map(item => (
                    <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid #f0f2f5' }}>
                      <span style={{ fontSize: '12px', color: '#5a6478' }}>{item.label}</span>
                      {item.badge}
                    </div>
                  ))}
                </div>
              </SectionCard>

              <SectionCard title="Artisans rattachés (synthèse)">
                <div style={{ textAlign: 'center', padding: '10px 0' }}>
                  <div style={{ fontSize: '36px', fontWeight: 700, color: '#1e6b40' }}>{enterprise.artisansRattaches}</div>
                  <div style={{ fontSize: '11px', color: '#5a6478', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Artisans déclarés</div>
                </div>
                <button
                  onClick={() => setActiveTab('artisans')}
                  style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '6px', width: '100%', marginTop: '8px', padding: '7px', border: '1px solid #a0d8b8', borderRadius: '5px', backgroundColor: '#f0faf4', fontSize: '11px', cursor: 'pointer', color: '#1e6b40', fontWeight: 600 }}
                >
                  <Users size={12} /> Voir les artisans liés →
                </button>
              </SectionCard>
            </div>
          )}

          {/* ── Responsable ── */}
          {activeTab === 'responsable' && (
            <div style={{ maxWidth: '600px' }}>
              <SectionCard title="Contact principal">
                <Field label="Responsable désigné" value={enterprise.responsable} />
                <Field label="Téléphone" value={
                  <a href={`tel:${enterprise.responsable}`} style={{ color: '#1e6b40', textDecoration: 'none' }}>
                    {/* Using a placeholder - in real data, contact phone would be separate */}
                    +225 — voir fiche artisan
                  </a>
                } />
              </SectionCard>

              {linkedResponsableArtisan ? (
                <SectionCard title="Artisan responsable — fiche liée" accent="#1e6b40">
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', marginBottom: '14px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '8px', backgroundColor: '#1a5c38', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 700, flexShrink: 0 }}>
                      {linkedResponsableArtisan.prenom[0]}{linkedResponsableArtisan.nom[0]}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '14px', fontWeight: 700, color: '#1e2329', marginBottom: '4px' }}>
                        {linkedResponsableArtisan.prenom} {linkedResponsableArtisan.nom}
                      </div>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        <StatusBadge variant="dossier" value={linkedResponsableArtisan.dossierStatus} />
                        <StatusBadge variant="public" value={linkedResponsableArtisan.publicStatus} />
                      </div>
                    </div>
                    <button
                      onClick={() => navigate(`/artisans/${linkedResponsableArtisan.id}`)}
                      style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '6px 12px', border: '1px solid #a0d8b8', borderRadius: '5px', backgroundColor: '#f0faf4', fontSize: '11px', cursor: 'pointer', color: '#1e6b40', fontWeight: 600, flexShrink: 0 }}
                    >
                      <ExternalLink size={11} /> Fiche artisan
                    </button>
                  </div>
                  <Field label="Métier principal" value={linkedResponsableArtisan.metierPrincipal} />
                  <Field label="Téléphone" value={linkedResponsableArtisan.telephone} />
                  <Field label="Localisation" value={`${linkedResponsableArtisan.localisation.commune}, ${linkedResponsableArtisan.localisation.prefecture}`} />
                  <Field label="N° dossier" value={linkedResponsableArtisan.numeroDossier} mono />
                </SectionCard>
              ) : (
                <div style={{ textAlign: 'center', padding: '28px', backgroundColor: '#f7f8fa', border: '1px solid #e0e3e8', borderRadius: '6px', color: '#8490a0', fontSize: '12px' }}>
                  <User size={24} style={{ marginBottom: '8px', opacity: 0.4 }} />
                  <div>Aucun artisan enrôlé correspondant à ce responsable dans le système.</div>
                </div>
              )}
            </div>
          )}

          {/* ── Artisans liés ── */}
          {activeTab === 'artisans' && (
            <div>
              <div style={{ marginBottom: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h2 style={{ fontSize: '14px', fontWeight: 700, color: '#1e2329', marginBottom: '2px' }}>Artisans liés à cette entreprise</h2>
                  <p style={{ fontSize: '12px', color: '#5a6478' }}>
                    {enterprise.artisansRattaches} artisan(s) déclaré(s) · {linkedArtisans.length} retrouvé(s) dans le registre (même secteur / même commune)
                  </p>
                </div>
              </div>

              {linkedArtisans.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '32px', backgroundColor: '#f7f8fa', border: '1px solid #e0e3e8', borderRadius: '6px', color: '#8490a0' }}>
                  <Users size={28} style={{ marginBottom: '10px', opacity: 0.4 }} />
                  <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '4px' }}>Aucun artisan retrouvé</div>
                  <div style={{ fontSize: '12px' }}>Aucun artisan enrôlé ne correspond au secteur et à la commune de cette entreprise.</div>
                </div>
              ) : (
                <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', overflow: 'hidden' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                    <thead>
                      <tr style={{ backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8' }}>
                        {['Artisan', 'Métier', 'Localisation', 'Dossier', 'Cotisation', 'Carte', 'Actions'].map(h => (
                          <th key={h} style={{ padding: '7px 12px', textAlign: 'left', fontWeight: 600, color: '#5a6478', fontSize: '11px' }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {linkedArtisans.map((a, i) => {
                        const cot = cotisations.find(c => c.artisanId === a.id);
                        const carte = cartesArtisan.find(c => c.artisanId === a.id);
                        return (
                          <tr key={a.id} style={{ borderBottom: i < linkedArtisans.length - 1 ? '1px solid #f0f2f5' : 'none' }}
                            onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#f9fafb'}
                            onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = ''}
                          >
                            <td style={{ padding: '8px 12px' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <div style={{ width: '28px', height: '28px', borderRadius: '5px', backgroundColor: '#1a5c38', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 700, flexShrink: 0 }}>
                                  {a.prenom[0]}{a.nom[0]}
                                </div>
                                <div>
                                  <div style={{ fontWeight: 600, color: '#1e2329' }}>{a.prenom} {a.nom}</div>
                                  <div style={{ fontSize: '10px', color: '#8490a0', fontFamily: 'monospace' }}>{a.numeroDossier}</div>
                                </div>
                              </div>
                            </td>
                            <td style={{ padding: '8px 12px', color: '#1e2329', fontSize: '11px' }}>{a.metierPrincipal}</td>
                            <td style={{ padding: '8px 12px', color: '#5a6478', fontSize: '11px' }}>{a.localisation.commune}</td>
                            <td style={{ padding: '8px 12px' }}><StatusBadge variant="dossier" value={a.dossierStatus} /></td>
                            <td style={{ padding: '8px 12px' }}>
                              {cot ? <StatusBadge variant="cotisation" value={cot.status} /> : <span style={{ fontSize: '11px', color: '#a8b0be' }}>—</span>}
                            </td>
                            <td style={{ padding: '8px 12px' }}>
                              {carte ? <StatusBadge variant="carte" value={carte.status} /> : <span style={{ fontSize: '11px', color: '#a8b0be' }}>Non dem.</span>}
                            </td>
                            <td style={{ padding: '8px 12px' }}>
                              <button
                                onClick={() => navigate(`/artisans/${a.id}`)}
                                style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '4px 9px', border: '1px solid #a0d8b8', borderRadius: '4px', backgroundColor: '#f0faf4', fontSize: '11px', cursor: 'pointer', color: '#1e6b40', fontWeight: 500 }}
                              >
                                <ExternalLink size={10} /> Fiche
                              </button>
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

          {/* ── Présence marché ── */}
          {activeTab === 'marche' && (
            <div style={{ maxWidth: '640px' }}>
              <SectionCard title="Identité marché">
                <Field label="Nom commercial" value={enterprise.nom} />
                <Field label="Secteur couvert" value={enterprise.secteurActivite} />
                <Field label="Zone d'activité" value={`${enterprise.commune}, ${enterprise.prefecture}`} />
                <Field label="Nombre d'artisans" value={`${enterprise.artisansRattaches} artisans déclarés`} />
              </SectionCard>

              <SectionCard title="Visibilité publique">
                <div style={{
                  display: 'flex', gap: '12px', alignItems: 'center',
                  padding: '12px', backgroundColor: '#f7f8fa', borderRadius: '6px', marginBottom: '12px',
                }}>
                  <div style={{
                    width: '36px', height: '36px', borderRadius: '50%',
                    backgroundColor: enterprise.status === 'ACTIVE' ? '#daf0e6' : '#fdecea',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    {enterprise.status === 'ACTIVE'
                      ? <Globe size={18} color="#1e6b40" />
                      : <EyeOff size={18} color="#c0392b" />
                    }
                  </div>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: '#1e2329', marginBottom: '2px' }}>
                      {enterprise.status === 'ACTIVE' ? 'Visible sur Mon Artisan Pro' : 'Non visible publiquement'}
                    </div>
                    <div style={{ fontSize: '11px', color: '#8490a0' }}>
                      {enterprise.status === 'ACTIVE'
                        ? 'L\'entreprise est accessible dans l\'annuaire public des artisans ivoiriens'
                        : 'La visibilité est suspendue — dépend du statut actif de l\'entreprise'}
                    </div>
                  </div>
                </div>
                {[
                  { label: 'Annuaire Mon Artisan', ok: enterprise.status === 'ACTIVE' },
                  { label: 'Profil artisan principal visible', ok: !!linkedResponsableArtisan && linkedResponsableArtisan.publicStatus === 'PUBLIE' },
                  { label: 'Forme juridique déclarée', ok: !!enterprise.formeJuridique },
                  { label: 'Secteur d\'activité renseigné', ok: !!enterprise.secteurActivite },
                ].map(c => (
                  <div key={c.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid #f0f2f5' }}>
                    <span style={{ fontSize: '12px', color: '#5a6478' }}>{c.label}</span>
                    <span style={{ fontSize: '11px', fontWeight: 600, color: c.ok ? '#1e6b40' : '#c0392b' }}>
                      {c.ok ? '✓ Satisfait' : '✗ Non satisfait'}
                    </span>
                  </div>
                ))}
              </SectionCard>

              <SectionCard title="Éléments de confiance">
                {[
                  { label: 'Responsable enrôlé dans PGMA', ok: !!linkedResponsableArtisan },
                  { label: 'Dossier artisan validé', ok: linkedResponsableArtisan?.dossierStatus === 'VALIDE' },
                  { label: 'Cotisation à jour', ok: cotisations.some(c => c.artisanId === linkedResponsableArtisan?.id && c.status === 'A_JOUR') },
                  { label: 'Carte Artisan active', ok: cartesArtisan.some(c => c.artisanId === linkedResponsableArtisan?.id && c.status === 'ACTIVE') },
                ].map(c => (
                  <div key={c.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid #f0f2f5' }}>
                    <span style={{ fontSize: '12px', color: '#5a6478' }}>{c.label}</span>
                    <span style={{ fontSize: '11px', fontWeight: 600, color: c.ok ? '#1e6b40' : '#8490a0' }}>
                      {c.ok ? '✓ Vérifié' : '— Non vérifié'}
                    </span>
                  </div>
                ))}
              </SectionCard>
            </div>
          )}

          {/* ── Historique ── */}
          {activeTab === 'historique' && (
            <div style={{ maxWidth: '640px' }}>
              <SectionCard title="Chronologie administrative">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {[
                    { date: enterprise.dateCreation, label: 'Création de l\'entreprise', detail: `${enterprise.formeJuridique} — ${enterprise.raisonSociale}`, color: '#2563eb', icon: Building2 },
                    enterprise.status === 'ACTIVE' && { date: enterprise.dateCreation, label: 'Statut actif confirmé', detail: 'Entreprise opérationnelle dans le registre PGMA', color: '#1e6b40', icon: CheckCircle },
                    enterprise.status === 'SUSPENDUE' && { date: new Date().toISOString().slice(0, 10), label: 'Suspension administrative', detail: 'Accès et visibilité suspendus', color: '#ef4444', icon: AlertTriangle },
                  ].filter(Boolean).map((evt: any, i) => {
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
                  })}
                </div>
              </SectionCard>

              <SectionCard title="Données de référence">
                <Field label="Identifiant système" value={enterprise.id.toUpperCase()} mono />
                <Field label="Date d'enregistrement" value={formatDate(enterprise.dateCreation)} />
                <Field label="Statut actuel" value={enterprise.status} />
                <Field label="Artisans déclarés" value={`${enterprise.artisansRattaches} artisans`} />
              </SectionCard>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
