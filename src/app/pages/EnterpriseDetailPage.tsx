import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router';
import {
  ArrowLeft, Building2, Users, Globe, History,
  MapPin, Phone, Mail, Calendar, ExternalLink,
  CheckCircle, AlertTriangle, Clock, FileText,
  ShieldCheck, Eye, EyeOff, Briefcase, Receipt,
  TrendingDown, TrendingUp, Wallet, UserCheck,
  HardHat, Home, Award, AlertCircle, User,
} from 'lucide-react';
import { Topbar } from '../components/layout/Topbar';
import { StatusBadge } from '../components/ui/StatusBadge';
import { enterprises, artisans, cotisations, cartesArtisan } from '../data/mockData';

// ─── Types ────────────────────────────────────────────────────────────────────

type TabKey = 'informations' | 'personnel' | 'finances' | 'artisans' | 'marche' | 'historique';

// ─── Constants ────────────────────────────────────────────────────────────────

const TABS: { key: TabKey; label: string; icon: React.ElementType }[] = [
  { key: 'informations', label: 'Informations', icon: Building2 },
  { key: 'personnel',    label: 'Personnel & RH', icon: Users },
  { key: 'finances',    label: 'Finance & Paiements', icon: Receipt },
  { key: 'artisans',    label: 'Artisans liés', icon: UserCheck },
  { key: 'marche',      label: 'Présence marché', icon: Globe },
  { key: 'historique',  label: 'Historique', icon: History },
];

const TYPE_ENTERPRISE_CFG = {
  EMPLOYEUR_RESIDENTIEL: {
    label: 'Employeur résidentiel',
    badgeBg: '#f3e8dc', badgeFg: '#7c4a2d', badgeBorder: '#d4a882',
    bg: '#fdf6ef', border: '#d4a882', fg: '#7c4a2d',
    icon: Home,
    bannerText: 'Cette entreprise emploie du personnel de service à domicile (nounous, jardiniers, vigiles, chauffeurs).',
  },
  BTP_INTERIM: {
    label: "BTP — Main-d'œuvre journalière",
    badgeBg: '#fef3e0', badgeFg: '#92400e', badgeBorder: '#fdba74',
    bg: '#fff7ed', border: '#fdba74', fg: '#c2410c',
    icon: HardHat,
    bannerText: "Cette entreprise recrute des ouvriers intérimaires payés à la journée sur chantiers.",
  },
  STANDARD: {
    label: 'Vitrine marché',
    badgeBg: '#f0faf4', badgeFg: '#1a5c38', badgeBorder: '#a0d8b8',
    bg: '#f0faf4', border: '#a0d8b8', fg: '#1a5c38',
    icon: Building2,
    bannerText: "Entreprise artisanale enregistrée dans l'annuaire PGMA.",
  },
};

const STATUS_COLORS: Record<string, { bg: string; text: string; border: string; dot: string }> = {
  ACTIVE:    { bg: '#daf0e6', text: '#1a5c38', border: '#a0d8b8', dot: '#1e6b40' },
  INACTIVE:  { bg: '#f0f2f5', text: '#5a6478', border: '#d0d5de', dot: '#8490a0' },
  SUSPENDUE: { bg: '#fdecea', text: '#9b1c1c', border: '#f5c6c2', dot: '#ef4444' },
};

const TH_STYLE: React.CSSProperties = {
  padding: '8px 12px',
  textAlign: 'left',
  fontWeight: 600,
  color: '#5a6478',
  fontSize: 11,
  textTransform: 'uppercase',
  letterSpacing: '0.06em',
  backgroundColor: '#f7f8fa',
  borderBottom: '2px solid #e0e3e8',
  whiteSpace: 'nowrap',
};

const TD_STYLE: React.CSSProperties = {
  padding: '9px 12px',
  fontSize: 12,
  color: '#1e2329',
  borderBottom: '1px solid #f0f0f0',
  verticalAlign: 'middle',
};

const TD_R: React.CSSProperties = {
  ...TD_STYLE,
  textAlign: 'right',
  fontFamily: 'monospace',
};

// ─── Helper components ────────────────────────────────────────────────────────

function Field({ label, value, mono }: { label: string; value: string | React.ReactNode; mono?: boolean }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderBottom: '1px solid #f0f2f5' }}>
      <span style={{ fontSize: 12, color: '#5a6478', flexShrink: 0, marginRight: 12 }}>{label}</span>
      <span style={{ fontSize: 12, fontWeight: 500, color: '#1e2329', textAlign: 'right', fontFamily: mono ? 'monospace' : 'inherit' }}>
        {value}
      </span>
    </div>
  );
}

function SectionCard({ title, children, accent }: { title: string; children: React.ReactNode; accent?: string }) {
  const accentColor = accent || '#8b5e3c';
  return (
    <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: 6, overflow: 'hidden', marginBottom: 14 }}>
      <div style={{ padding: '9px 14px', backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8', borderLeft: `3px solid ${accentColor}` }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: accentColor === '#1e6b40' ? '#1a5c38' : accentColor, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{title}</span>
      </div>
      <div style={{ padding: '14px' }}>{children}</div>
    </div>
  );
}

function KpiCard({ label, value, color, sub }: { label: string; value: string; color?: string; sub?: string }) {
  return (
    <div style={{ backgroundColor: '#fff', border: '1px solid #e0e3e8', borderRadius: 7, padding: '12px 16px' }}>
      <div style={{ fontSize: 10, fontWeight: 600, color: '#8490a0', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 20, fontWeight: 700, color: color || '#1e2329' }}>{value}</div>
      {sub && <div style={{ fontSize: 10, color: '#a8b0be', marginTop: 2 }}>{sub}</div>}
    </div>
  );
}

function StatusPaieBadge({ statut }: { statut: string }) {
  const cfg: Record<string, { bg: string; fg: string; label: string }> = {
    A_JOUR:      { bg: '#f0faf4', fg: '#1a5c38', label: 'À jour' },
    EN_RETARD:   { bg: '#fdecea', fg: '#b91c1c', label: 'En retard' },
    EN_ATTENTE:  { bg: '#fef3c7', fg: '#92400e', label: 'En attente' },
    PAYE:        { bg: '#f0faf4', fg: '#1a5c38', label: 'Payé' },
    PARTIEL:     { bg: '#dbeafe', fg: '#1e40af', label: 'Partiel' },
    EN_ANOMALIE: { bg: '#fdecea', fg: '#b91c1c', label: 'Anomalie' },
    EN_RETARD_FP: { bg: '#fdecea', fg: '#b91c1c', label: 'En retard' },
  };
  const c = cfg[statut] || cfg.EN_ATTENTE;
  return (
    <span style={{ display: 'inline-block', padding: '2px 8px', borderRadius: 10, fontSize: 10, fontWeight: 600, color: c.fg, backgroundColor: c.bg }}>
      {c.label}
    </span>
  );
}

function ContratBadge({ type }: { type: string }) {
  const cfg: Record<string, { bg: string; fg: string }> = {
    CDI:       { bg: '#dbeafe', fg: '#1e40af' },
    CDD:       { bg: '#fef3c7', fg: '#92400e' },
    JOURNALIER:{ bg: '#f3e8ff', fg: '#6b21a8' },
    INTERIM:   { bg: '#f0fdf4', fg: '#15803d' },
  };
  const c = cfg[type] || { bg: '#f0f2f5', fg: '#5a6478' };
  return (
    <span style={{ display: 'inline-block', padding: '2px 7px', borderRadius: 8, fontSize: 10, fontWeight: 700, color: c.fg, backgroundColor: c.bg }}>
      {type}
    </span>
  );
}

// ─── Formatting helpers ───────────────────────────────────────────────────────

function fcfa(n: number): string {
  return n.toLocaleString('fr-CI') + ' FCFA';
}

function formatDate(d: string): string {
  return new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}

function formatDateShort(d: string): string {
  return new Date(d).toLocaleDateString('fr-FR');
}

function formatPeriode(p: string): string {
  const MOIS: Record<string, string> = {
    '01': 'Janvier', '02': 'Février', '03': 'Mars', '04': 'Avril',
    '05': 'Mai', '06': 'Juin', '07': 'Juillet', '08': 'Août',
    '09': 'Septembre', '10': 'Octobre', '11': 'Novembre', '12': 'Décembre',
  };
  const [year, month] = p.split('-');
  return `${MOIS[month] || month} ${year}`;
}

function avatarInitials(nom: string, prenom: string): string {
  return `${(prenom[0] || '').toUpperCase()}${(nom[0] || '').toUpperCase()}`;
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export function EnterpriseDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabKey>('informations');

  const enterprise = enterprises.find(e => e.id === id);

  // ── Linked artisans via secteur+commune OR artisanId in personnel ──
  const linkedArtisans = useMemo(() => {
    if (!enterprise) return [];
    const byPersonnelIds = new Set<string>(
      (enterprise.personnel || []).map(p => p.artisanId).filter(Boolean) as string[]
    );
    const byPersonnel = artisans.filter(a => byPersonnelIds.has(a.id));
    const bySecteurCommune = artisans.filter(
      a =>
        !byPersonnelIds.has(a.id) &&
        a.secteurActivite === enterprise.secteurActivite &&
        a.localisation.commune === enterprise.commune
    );
    return [...byPersonnel, ...bySecteurCommune];
  }, [enterprise]);

  const linkedResponsableArtisan = useMemo(() => {
    if (!enterprise) return undefined;
    return artisans.find(a => `${a.prenom} ${a.nom}` === enterprise.responsable);
  }, [enterprise]);

  // ── Financial aggregates ──
  const finAgg = useMemo(() => {
    if (!enterprise?.fichesPaie) return null;
    const fp = enterprise.fichesPaie;
    const masseBrute = fp.reduce((s, f) => s + f.montantBrut, 0);
    const totalRetenues = fp.reduce((s, f) => s + f.retenues, 0);
    const netVerse = fp.filter(f => f.statut === 'PAYE').reduce((s, f) => s + f.netPaye, 0);
    const enAttente = fp.filter(f => f.statut !== 'PAYE').length;
    const totalNet = fp.reduce((s, f) => s + f.netPaye, 0);
    return { masseBrute, totalRetenues, netVerse, enAttente, totalNet };
  }, [enterprise]);

  // ── Personnel aggregates ──
  const personnelAgg = useMemo(() => {
    if (!enterprise?.personnel) return null;
    const pers = enterprise.personnel;
    const masseMensuelle = pers.reduce((s, p) => s + (p.salaireMensuel || 0), 0);
    const masseJournaliere = pers.reduce((s, p) => s + (p.salaireJournalier || 0) * 20, 0);
    const enRetardAttente = pers.filter(p => p.statutPaie !== 'A_JOUR').length;
    return { total: pers.length, masseMensuelle, masseJournaliere, enRetardAttente };
  }, [enterprise]);

  // ── Completeness ──
  const completeness = useMemo(() => {
    if (!enterprise) return 0;
    const fields = [
      enterprise.nom, enterprise.raisonSociale, enterprise.responsable,
      enterprise.telephone, enterprise.secteurActivite, enterprise.commune,
      enterprise.formeJuridique, enterprise.dateCreation, enterprise.rccm, enterprise.email,
    ];
    return Math.round((fields.filter(Boolean).length / fields.length) * 100);
  }, [enterprise]);

  if (!enterprise) {
    return (
      <div style={{ padding: '60px', textAlign: 'center', color: '#5a6478' }}>
        <Building2 size={40} style={{ marginBottom: 12, opacity: 0.3 }} />
        <div style={{ fontSize: 15, fontWeight: 600 }}>Entreprise introuvable</div>
        <button
          onClick={() => navigate('/entreprises')}
          style={{ marginTop: 12, color: '#1e6b40', border: 'none', background: 'none', cursor: 'pointer', fontSize: 13, textDecoration: 'underline' }}
        >
          ← Retour aux entreprises
        </button>
      </div>
    );
  }

  const sc = STATUS_COLORS[enterprise.status];
  const typeKey = enterprise.typeEntreprise || 'STANDARD';
  const typeCfg = TYPE_ENTERPRISE_CFG[typeKey];
  const TypeIcon = typeCfg.icon;
  const isEmployeur = typeKey === 'EMPLOYEUR_RESIDENTIEL';
  const isBTP = typeKey === 'BTP_INTERIM';
  const hasPersonnel = (enterprise.personnel?.length ?? 0) > 0;
  const hasFichesPaie = (enterprise.fichesPaie?.length ?? 0) > 0;

  // ─── Header ───────────────────────────────────────────────────────────────

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar
        breadcrumb={['PGMA', 'Gestion', 'Entreprises artisanales', enterprise.nom]}
        actions={
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              onClick={() => navigate('/entreprises')}
              style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '6px 12px', border: '1px solid #e0e3e8', borderRadius: 5, backgroundColor: '#fff', fontSize: 12, cursor: 'pointer', color: '#3d4554' }}
            >
              <ArrowLeft size={12} /> Entreprises
            </button>
            {enterprise.status === 'ACTIVE' ? (
              <button style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '6px 12px', border: '1px solid #f5c6c2', borderRadius: 5, backgroundColor: '#fdecea', fontSize: 12, cursor: 'pointer', color: '#c0392b', fontWeight: 500 }}>
                <EyeOff size={12} /> Suspendre
              </button>
            ) : enterprise.status === 'SUSPENDUE' ? (
              <button style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '6px 12px', border: '1px solid #a0d8b8', borderRadius: 5, backgroundColor: '#f0faf4', fontSize: 12, cursor: 'pointer', color: '#1e6b40', fontWeight: 500 }}>
                <Eye size={12} /> Réactiver
              </button>
            ) : null}
          </div>
        }
      />

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* ── Enterprise Header ── */}
        <div style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e0e3e8', padding: '16px 24px' }}>
          <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
            {/* Avatar */}
            <div style={{
              width: 52, height: 52, borderRadius: 10,
              backgroundColor: '#0f2d1a', color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <TypeIcon size={24} color="#52b87a" />
            </div>

            <div style={{ flex: 1 }}>
              {/* Name row */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4, flexWrap: 'wrap' }}>
                <h1 style={{ fontSize: 19, fontWeight: 700, color: '#1e2329', margin: 0 }}>{enterprise.nom}</h1>
                {/* Status badge */}
                <span style={{
                  fontSize: 10, padding: '2px 8px', borderRadius: 4, fontWeight: 700,
                  backgroundColor: sc.bg, color: sc.text, border: `1px solid ${sc.border}`,
                  display: 'inline-flex', alignItems: 'center', gap: 4,
                }}>
                  <span style={{ width: 5, height: 5, borderRadius: '50%', backgroundColor: sc.dot, display: 'inline-block' }} />
                  {enterprise.status === 'ACTIVE' ? 'Active' : enterprise.status === 'SUSPENDUE' ? 'Suspendue' : 'Inactive'}
                </span>
                {/* Type badge */}
                <span style={{
                  fontSize: 10, padding: '2px 8px', borderRadius: 4, fontWeight: 600,
                  backgroundColor: typeCfg.badgeBg, color: typeCfg.badgeFg, border: `1px solid ${typeCfg.badgeBorder}`,
                  display: 'inline-flex', alignItems: 'center', gap: 4,
                }}>
                  <TypeIcon size={10} /> {typeCfg.label}
                </span>
              </div>

              {/* Subtitle */}
              <div style={{ fontSize: 12, color: '#8490a0', marginBottom: 10 }}>
                {enterprise.raisonSociale} · {enterprise.formeJuridique}
              </div>

              {/* Meta row */}
              <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: '#5a6478', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <MapPin size={11} /> {enterprise.commune}, {enterprise.prefecture}
                </span>
                <span style={{ fontSize: 12, color: '#5a6478', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Phone size={11} />
                  <a href={`tel:${enterprise.telephone}`} style={{ color: '#5a6478', textDecoration: 'none' }}>{enterprise.telephone}</a>
                </span>
                <span style={{ fontSize: 12, color: '#8b5e3c', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <UserCheck size={11} /> {enterprise.artisansRattaches} artisan(s) rattaché(s)
                </span>
                {enterprise.nbSalariesFixes != null && (
                  <span style={{ fontSize: 12, color: '#5a6478', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Briefcase size={11} /> {enterprise.nbSalariesFixes} salarié(s) fixe(s)
                  </span>
                )}
                {enterprise.nbInterimaires != null && enterprise.nbInterimaires > 0 && (
                  <span style={{ fontSize: 12, color: '#5a6478', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <HardHat size={11} /> {enterprise.nbInterimaires} intérimaire(s)
                  </span>
                )}
                <span style={{ fontSize: 12, color: '#5a6478', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Calendar size={11} /> Créée le {new Date(enterprise.dateCreation).toLocaleDateString('fr-FR')}
                </span>
              </div>
            </div>

            {/* Completeness widget */}
            <div style={{ flexShrink: 0, textAlign: 'center', backgroundColor: '#f7f8fa', border: '1px solid #e0e3e8', borderRadius: 8, padding: '10px 16px', minWidth: 80 }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: completeness >= 80 ? '#1e6b40' : '#d97706' }}>
                {completeness}%
              </div>
              <div style={{ fontSize: 10, color: '#5a6478', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Complétude</div>
              <div style={{ height: 4, backgroundColor: '#e0e3e8', borderRadius: 2, marginTop: 6, width: 60 }}>
                <div style={{ height: '100%', width: `${completeness}%`, backgroundColor: completeness >= 80 ? '#1e6b40' : '#d97706', borderRadius: 2 }} />
              </div>
            </div>
          </div>
        </div>

        {/* ── Tabs ── */}
        <div style={{ backgroundColor: '#ffffff', borderBottom: '2px solid #e0e3e8', overflowX: 'auto' }}>
          <div style={{ display: 'flex', padding: '0 24px', width: 'max-content' }}>
            {TABS.map(tab => {
              const Icon = tab.icon;
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 6,
                    padding: '10px 14px', border: 'none', backgroundColor: 'transparent',
                    cursor: 'pointer', fontSize: 12,
                    fontWeight: active ? 600 : 400,
                    color: active ? '#1e6b40' : '#5a6478',
                    borderBottom: active ? '2px solid #1e6b40' : '2px solid transparent',
                    marginBottom: -2, whiteSpace: 'nowrap',
                  }}
                >
                  <Icon size={13} /> {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Content ── */}
        <div style={{ padding: '20px 24px' }}>

          {/* ══════════════════════════════════════════════════════════
              TAB 1 — Informations générales
          ══════════════════════════════════════════════════════════ */}
          {activeTab === 'informations' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>

              {/* Identification */}
              <SectionCard title="Identification" accent="#8b5e3c">
                <Field label="Nom commercial" value={enterprise.nom} />
                <Field label="Raison sociale" value={enterprise.raisonSociale} />
                <Field label="Identifiant" value={enterprise.id.toUpperCase()} mono />
                <Field label="Forme juridique" value={enterprise.formeJuridique} />
                <Field label="RCCM" value={enterprise.rccm || '—'} mono={!!enterprise.rccm} />
                <Field label="Secteur d'activité" value={enterprise.secteurActivite} />
                {enterprise.sousecteur && <Field label="Sous-secteur" value={enterprise.sousecteur} />}
                <Field label="Date de création" value={formatDate(enterprise.dateCreation)} />
              </SectionCard>

              {/* Localisation & Contact */}
              <SectionCard title="Localisation & Contact" accent="#8b5e3c">
                <Field label="Commune" value={enterprise.commune} />
                <Field label="Préfecture / Ville" value={enterprise.prefecture} />
                <Field label="Région" value={enterprise.region} />
                <Field
                  label="Téléphone"
                  value={
                    <a href={`tel:${enterprise.telephone}`} style={{ color: '#1e6b40', textDecoration: 'none' }}>
                      {enterprise.telephone}
                    </a>
                  }
                />
                <Field label="Email" value={enterprise.email || '—'} />
                <Field label="Responsable principal" value={enterprise.responsable} />
              </SectionCard>

              {/* Statut & Conformité */}
              <SectionCard title="Statut & Conformité" accent="#1e6b40">
                {/* Statut */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderBottom: '1px solid #f0f2f5' }}>
                  <span style={{ fontSize: 12, color: '#5a6478' }}>Statut entreprise</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, backgroundColor: sc.bg, color: sc.text, padding: '3px 9px', borderRadius: 4, fontSize: 11, fontWeight: 600 }}>
                    <span style={{ width: 5, height: 5, borderRadius: '50%', backgroundColor: sc.dot, display: 'inline-block' }} />
                    {enterprise.status === 'ACTIVE' ? 'Active' : enterprise.status === 'SUSPENDUE' ? 'Suspendue' : 'Inactive'}
                  </span>
                </div>
                {/* Visibilité */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderBottom: '1px solid #f0f2f5' }}>
                  <span style={{ fontSize: 12, color: '#5a6478' }}>Visibilité marché</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, backgroundColor: enterprise.status === 'ACTIVE' ? '#daf0e6' : '#fdecea', color: enterprise.status === 'ACTIVE' ? '#1a5c38' : '#9b1c1c', padding: '3px 9px', borderRadius: 4, fontSize: 11, fontWeight: 500 }}>
                    {enterprise.status === 'ACTIVE' ? <Eye size={11} /> : <EyeOff size={11} />}
                    {enterprise.status === 'ACTIVE' ? 'Visible publiquement' : 'Non visible'}
                  </span>
                </div>
                {/* Complétude */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderBottom: '1px solid #f0f2f5' }}>
                  <span style={{ fontSize: 12, color: '#5a6478' }}>Complétude dossier</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ height: 5, width: 80, backgroundColor: '#e0e3e8', borderRadius: 3, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${completeness}%`, backgroundColor: completeness >= 80 ? '#1e6b40' : '#d97706', borderRadius: 3 }} />
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 600, color: completeness >= 80 ? '#1e6b40' : '#d97706' }}>{completeness}%</span>
                  </div>
                </div>
                {/* RCCM */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderBottom: '1px solid #f0f2f5' }}>
                  <span style={{ fontSize: 12, color: '#5a6478' }}>RCCM enregistré</span>
                  <span style={{ fontSize: 11, fontWeight: 600, color: enterprise.rccm ? '#1e6b40' : '#c0392b' }}>
                    {enterprise.rccm ? '✓ Enregistré' : '✗ Manquant'}
                  </span>
                </div>
                {/* Email */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0' }}>
                  <span style={{ fontSize: 12, color: '#5a6478' }}>Email renseigné</span>
                  <span style={{ fontSize: 11, fontWeight: 600, color: enterprise.email ? '#1e6b40' : '#8490a0' }}>
                    {enterprise.email ? '✓ Renseigné' : '— Non renseigné'}
                  </span>
                </div>
              </SectionCard>

              {/* Ressources humaines (synthèse) */}
              <SectionCard title="Ressources humaines (synthèse)" accent="#1e6b40">
                {/* Type badge */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderBottom: '1px solid #f0f2f5' }}>
                  <span style={{ fontSize: 12, color: '#5a6478' }}>Type d'entreprise</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 4, backgroundColor: typeCfg.badgeBg, color: typeCfg.badgeFg }}>
                    <TypeIcon size={10} /> {typeCfg.label}
                  </span>
                </div>
                {/* Artisans */}
                <div style={{ textAlign: 'center', padding: '12px 0 8px' }}>
                  <div style={{ fontSize: 36, fontWeight: 700, color: '#1e6b40' }}>{enterprise.artisansRattaches}</div>
                  <div style={{ fontSize: 11, color: '#5a6478', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Artisans déclarés</div>
                </div>
                {enterprise.nbSalariesFixes != null && (
                  <Field label="Salariés fixes" value={`${enterprise.nbSalariesFixes} personne(s)`} />
                )}
                {enterprise.nbInterimaires != null && (
                  <Field label="Intérimaires" value={`${enterprise.nbInterimaires} personne(s)`} />
                )}
                <Field label="Personnel répertorié" value={`${enterprise.personnel?.length ?? 0} enregistré(s)`} />
                <button
                  onClick={() => setActiveTab('personnel')}
                  style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6, width: '100%', marginTop: 10, padding: '7px', border: '1px solid #a0d8b8', borderRadius: 5, backgroundColor: '#f0faf4', fontSize: 11, cursor: 'pointer', color: '#1e6b40', fontWeight: 600 }}
                >
                  <Users size={12} /> Voir le personnel →
                </button>
              </SectionCard>
            </div>
          )}

          {/* ══════════════════════════════════════════════════════════
              TAB 2 — Personnel & RH
          ══════════════════════════════════════════════════════════ */}
          {activeTab === 'personnel' && (
            <div>
              {/* Type enterprise banner */}
              <div style={{
                display: 'flex', alignItems: 'flex-start', gap: 12,
                padding: '12px 16px', borderRadius: 7, marginBottom: 18,
                backgroundColor: typeCfg.bg, border: `1px solid ${typeCfg.border}`,
              }}>
                <div style={{ width: 34, height: 34, borderRadius: '50%', backgroundColor: '#fff', border: `1px solid ${typeCfg.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <TypeIcon size={17} color={typeCfg.fg} />
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: typeCfg.fg, marginBottom: 2 }}>
                    {isEmployeur ? 'Personnel de maison — employés fixes' : isBTP ? "Main-d'œuvre journalière — intérimaires actifs" : 'Vitrine marché — mode standard'}
                  </div>
                  <div style={{ fontSize: 11, color: typeCfg.fg, opacity: 0.8 }}>{typeCfg.bannerText}</div>
                </div>
              </div>

              {!hasPersonnel ? (
                /* Empty state for STANDARD */
                <div style={{ textAlign: 'center', padding: '40px 24px', backgroundColor: '#f7f8fa', border: '1px solid #e0e3e8', borderRadius: 7, color: '#8490a0' }}>
                  <Users size={32} style={{ marginBottom: 10, opacity: 0.3 }} />
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, color: '#5a6478' }}>Aucun personnel répertorié</div>
                  <div style={{ fontSize: 12, maxWidth: 440, margin: '0 auto' }}>
                    Cette entreprise est enregistrée en mode vitrine marché. Le module de gestion du personnel est disponible pour les entreprises de type <strong>Employeur résidentiel</strong> ou <strong>BTP Intérim</strong>.
                  </div>
                </div>
              ) : (
                <>
                  {/* KPI summary row */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 20 }}>
                    <KpiCard
                      label={isBTP ? 'Total intérimaires actifs' : 'Total personnel'}
                      value={String(personnelAgg?.total ?? 0)}
                      color="#1e6b40"
                    />
                    <KpiCard
                      label={isBTP ? 'Masse journalière estimée (×20j)' : 'Masse salariale mensuelle'}
                      value={fcfa(isBTP ? (personnelAgg?.masseJournaliere ?? 0) : (personnelAgg?.masseMensuelle ?? 0))}
                      color="#1e2329"
                      sub={isBTP ? 'Base 20 jours / mois' : 'Brut mensuel total'}
                    />
                    <KpiCard
                      label={isBTP ? 'Paiements en attente' : 'Paie en attente / en retard'}
                      value={String(personnelAgg?.enRetardAttente ?? 0)}
                      color={(personnelAgg?.enRetardAttente ?? 0) > 0 ? '#b91c1c' : '#1a5c38'}
                      sub={(personnelAgg?.enRetardAttente ?? 0) === 0 ? 'Tous à jour' : 'Dossier(s) à régulariser'}
                    />
                  </div>

                  {/* Personnel table */}
                  <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: 7, overflow: 'hidden' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                      <thead>
                        <tr>
                          <th style={TH_STYLE}>Nom & Prénom</th>
                          <th style={TH_STYLE}>Fonction</th>
                          <th style={TH_STYLE}>Contrat</th>
                          {isBTP
                            ? <th style={{ ...TH_STYLE, textAlign: 'right' }}>Tarif/j</th>
                            : <th style={{ ...TH_STYLE, textAlign: 'right' }}>Salaire mensuel</th>
                          }
                          <th style={TH_STYLE}>Tél.</th>
                          <th style={TH_STYLE}>Depuis</th>
                          <th style={TH_STYLE}>Statut paie</th>
                        </tr>
                      </thead>
                      <tbody>
                        {enterprise.personnel!.map(p => (
                          <tr key={p.id}
                            onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#f9fafb'}
                            onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = ''}
                          >
                            <td style={TD_STYLE}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <div style={{
                                  width: 30, height: 30, borderRadius: '50%', backgroundColor: '#1a5c38',
                                  color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                  fontSize: 10, fontWeight: 700, flexShrink: 0,
                                }}>
                                  {avatarInitials(p.nom, p.prenom)}
                                </div>
                                <div>
                                  <div style={{ fontWeight: 600, fontSize: 12 }}>{p.prenom} {p.nom}</div>
                                </div>
                              </div>
                            </td>
                            <td style={{ ...TD_STYLE, color: '#5a6478' }}>{p.fonction}</td>
                            <td style={TD_STYLE}><ContratBadge type={p.typeContrat} /></td>
                            <td style={TD_R}>
                              {isBTP
                                ? (p.salaireJournalier != null ? fcfa(p.salaireJournalier) : '—')
                                : (p.salaireMensuel != null ? fcfa(p.salaireMensuel) : '—')
                              }
                            </td>
                            <td style={{ ...TD_STYLE, fontFamily: 'monospace', fontSize: 11 }}>{p.telephone}</td>
                            <td style={{ ...TD_STYLE, fontSize: 11, color: '#5a6478' }}>{formatDateShort(p.dateDebut)}</td>
                            <td style={TD_STYLE}><StatusPaieBadge statut={p.statutPaie} /></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>
          )}

          {/* ══════════════════════════════════════════════════════════
              TAB 3 — Finance & Paiements
          ══════════════════════════════════════════════════════════ */}
          {activeTab === 'finances' && (
            <div>
              {!hasFichesPaie ? (
                <div style={{ textAlign: 'center', padding: '40px 24px', backgroundColor: '#f7f8fa', border: '1px solid #e0e3e8', borderRadius: 7, color: '#8490a0' }}>
                  <Receipt size={32} style={{ marginBottom: 10, opacity: 0.3 }} />
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, color: '#5a6478' }}>Aucun flux financier déclaré</div>
                  <div style={{ fontSize: 12, maxWidth: 480, margin: '0 auto' }}>
                    Module disponible pour les entreprises avec personnel enregistré. Cette entreprise est actuellement en mode <strong>vitrine marché</strong>.
                  </div>
                </div>
              ) : (
                <>
                  {/* Header */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                    <div>
                      <h2 style={{ fontSize: 15, fontWeight: 700, color: '#1e2329', margin: 0 }}>
                        {isEmployeur ? 'Fiches de paie — Avril 2025' : "Bordereaux de paie journalière — Avril 2025"}
                      </h2>
                      <p style={{ fontSize: 12, color: '#5a6478', marginTop: 3 }}>
                        {enterprise.fichesPaie!.length} fiche(s) · Période&nbsp;: {enterprise.fichesPaie![0]?.periode ? formatPeriode(enterprise.fichesPaie![0].periode) : '—'}
                      </p>
                    </div>
                    <span style={{ fontSize: 11, padding: '4px 10px', borderRadius: 5, backgroundColor: '#f0faf4', color: '#1a5c38', border: '1px solid #a0d8b8', fontWeight: 600 }}>
                      <FileText size={11} style={{ marginRight: 4, verticalAlign: 'middle' }} />
                      Exercice 2025
                    </span>
                  </div>

                  {/* KPI cards */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 20 }}>
                    <KpiCard
                      label={isBTP ? 'Volume brut total' : 'Masse salariale brute'}
                      value={fcfa(finAgg?.masseBrute ?? 0)}
                      color="#1e2329"
                    />
                    <KpiCard
                      label="Total retenues"
                      value={fcfa(finAgg?.totalRetenues ?? 0)}
                      color="#7c3aed"
                      sub="Charges sociales & fiscales"
                    />
                    <KpiCard
                      label="Net total versé"
                      value={fcfa(finAgg?.netVerse ?? 0)}
                      color="#1e6b40"
                      sub="Paiements effectifs PAYE"
                    />
                    <KpiCard
                      label={isBTP ? 'Travailleurs en attente' : 'En attente'}
                      value={String(finAgg?.enAttente ?? 0)}
                      color={(finAgg?.enAttente ?? 0) > 0 ? '#b91c1c' : '#1a5c38'}
                      sub={(finAgg?.enAttente ?? 0) === 0 ? 'Tous réglés' : 'Fiche(s) non payée(s)'}
                    />
                  </div>

                  {/* Table */}
                  <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: 7, overflow: 'hidden' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                      <thead>
                        <tr>
                          <th style={TH_STYLE}>Référence</th>
                          <th style={TH_STYLE}>Employé</th>
                          {isBTP && <th style={TH_STYLE}>Fonction</th>}
                          <th style={TH_STYLE}>Période</th>
                          {isBTP && <th style={{ ...TH_STYLE, textAlign: 'right' }}>Jours</th>}
                          {isBTP && <th style={{ ...TH_STYLE, textAlign: 'right' }}>Tarif/j</th>}
                          <th style={{ ...TH_STYLE, textAlign: 'right' }}>Brut</th>
                          <th style={{ ...TH_STYLE, textAlign: 'right' }}>Retenues</th>
                          <th style={{ ...TH_STYLE, textAlign: 'right' }}>Net payé</th>
                          <th style={TH_STYLE}>Statut</th>
                          <th style={TH_STYLE}>Date paiement</th>
                          <th style={TH_STYLE}>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {enterprise.fichesPaie!.map(fiche => {
                          const pers = enterprise.personnel!.find(p => p.id === fiche.personnelId);
                          return (
                            <tr key={fiche.id}
                              onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#f9fafb'}
                              onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = ''}
                            >
                              <td style={{ ...TD_STYLE, fontFamily: 'monospace', fontSize: 11 }}>{fiche.reference}</td>
                              <td style={TD_STYLE}>
                                {pers ? (
                                  <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                                    <div style={{ width: 26, height: 26, borderRadius: '50%', backgroundColor: '#1a5c38', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 700, flexShrink: 0 }}>
                                      {avatarInitials(pers.nom, pers.prenom)}
                                    </div>
                                    <div>
                                      <div style={{ fontWeight: 600, fontSize: 11 }}>{pers.prenom} {pers.nom}</div>
                                    </div>
                                  </div>
                                ) : <span style={{ color: '#a8b0be', fontSize: 11 }}>—</span>}
                              </td>
                              {isBTP && (
                                <td style={{ ...TD_STYLE, fontSize: 11, color: '#5a6478' }}>{pers?.fonction || '—'}</td>
                              )}
                              <td style={{ ...TD_STYLE, fontSize: 11 }}>{fiche.periode ? formatPeriode(fiche.periode) : '—'}</td>
                              {isBTP && (
                                <td style={TD_R}>{fiche.joursTravailes ?? '—'}</td>
                              )}
                              {isBTP && (
                                <td style={TD_R}>{pers?.salaireJournalier != null ? fcfa(pers.salaireJournalier) : '—'}</td>
                              )}
                              <td style={TD_R}>{fcfa(fiche.montantBrut)}</td>
                              <td style={{ ...TD_R, color: '#7c3aed' }}>{fcfa(fiche.retenues)}</td>
                              <td style={{ ...TD_R, color: '#1e6b40', fontWeight: 600 }}>{fcfa(fiche.netPaye)}</td>
                              <td style={TD_STYLE}><StatusPaieBadge statut={fiche.statut} /></td>
                              <td style={{ ...TD_STYLE, fontSize: 11, color: '#5a6478' }}>
                                {fiche.datePaiement ? formatDateShort(fiche.datePaiement) : '—'}
                              </td>
                              <td style={TD_STYLE}>
                                <button style={{ padding: '3px 9px', border: '1px solid #e0e3e8', borderRadius: 4, backgroundColor: '#f7f8fa', fontSize: 10, cursor: 'pointer', color: '#5a6478', fontWeight: 500 }}>
                                  Voir
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                      {/* Total row */}
                      <tfoot>
                        <tr style={{ backgroundColor: '#f7f8fa', borderTop: '2px solid #e0e3e8' }}>
                          <td style={{ ...TD_STYLE, fontWeight: 700, fontSize: 11 }} colSpan={isBTP ? 6 : 3}>
                            Total
                          </td>
                          <td style={{ ...TD_R, fontWeight: 700, borderTop: '2px solid #e0e3e8' }}>{fcfa(finAgg?.masseBrute ?? 0)}</td>
                          <td style={{ ...TD_R, fontWeight: 700, color: '#7c3aed', borderTop: '2px solid #e0e3e8' }}>{fcfa(finAgg?.totalRetenues ?? 0)}</td>
                          <td style={{ ...TD_R, fontWeight: 700, color: '#1e6b40', borderTop: '2px solid #e0e3e8' }}>{fcfa(finAgg?.totalNet ?? 0)}</td>
                          <td colSpan={3} style={{ ...TD_STYLE, borderTop: '2px solid #e0e3e8' }} />
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </>
              )}
            </div>
          )}

          {/* ══════════════════════════════════════════════════════════
              TAB 4 — Artisans liés
          ══════════════════════════════════════════════════════════ */}
          {activeTab === 'artisans' && (
            <div>
              <div style={{ marginBottom: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h2 style={{ fontSize: 14, fontWeight: 700, color: '#1e2329', marginBottom: 2 }}>Artisans liés à cette entreprise</h2>
                  <p style={{ fontSize: 12, color: '#5a6478' }}>
                    {enterprise.artisansRattaches} artisan(s) déclaré(s) · {linkedArtisans.length} retrouvé(s) dans le registre
                  </p>
                </div>
              </div>

              {linkedArtisans.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '32px', backgroundColor: '#f7f8fa', border: '1px solid #e0e3e8', borderRadius: 6, color: '#8490a0' }}>
                  <Users size={28} style={{ marginBottom: 10, opacity: 0.4 }} />
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>Aucun artisan retrouvé</div>
                  <div style={{ fontSize: 12 }}>Aucun artisan enrôlé ne correspond au secteur et à la commune de cette entreprise.</div>
                </div>
              ) : (
                <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: 6, overflow: 'hidden' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
                    <thead>
                      <tr>
                        {['Artisan', 'Métier', 'Localisation', 'Dossier', 'Cotisation', 'Carte', 'Actions'].map(h => (
                          <th key={h} style={TH_STYLE}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {linkedArtisans.map((a, i) => {
                        const cot = cotisations.find(c => c.artisanId === a.id);
                        const carte = cartesArtisan.find(c => c.artisanId === a.id);
                        return (
                          <tr
                            key={a.id}
                            style={{ borderBottom: i < linkedArtisans.length - 1 ? '1px solid #f0f2f5' : 'none' }}
                            onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#f9fafb'}
                            onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = ''}
                          >
                            <td style={TD_STYLE}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <div style={{ width: 28, height: 28, borderRadius: 5, backgroundColor: '#1a5c38', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, flexShrink: 0 }}>
                                  {a.prenom[0]}{a.nom[0]}
                                </div>
                                <div>
                                  <div style={{ fontWeight: 600, color: '#1e2329' }}>{a.prenom} {a.nom}</div>
                                  <div style={{ fontSize: 10, color: '#8490a0', fontFamily: 'monospace' }}>{a.numeroDossier}</div>
                                </div>
                              </div>
                            </td>
                            <td style={{ ...TD_STYLE, fontSize: 11 }}>{a.metierPrincipal}</td>
                            <td style={{ ...TD_STYLE, fontSize: 11, color: '#5a6478' }}>{a.localisation.commune}</td>
                            <td style={TD_STYLE}><StatusBadge variant="dossier" value={a.dossierStatus} /></td>
                            <td style={TD_STYLE}>
                              {cot
                                ? <StatusBadge variant="cotisation" value={cot.status} />
                                : <span style={{ fontSize: 11, color: '#a8b0be' }}>—</span>}
                            </td>
                            <td style={TD_STYLE}>
                              {carte
                                ? <StatusBadge variant="carte" value={carte.status} />
                                : <span style={{ fontSize: 11, color: '#a8b0be' }}>Non dem.</span>}
                            </td>
                            <td style={TD_STYLE}>
                              <button
                                onClick={() => navigate(`/artisans/${a.id}`)}
                                style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '4px 9px', border: '1px solid #a0d8b8', borderRadius: 4, backgroundColor: '#f0faf4', fontSize: 11, cursor: 'pointer', color: '#1e6b40', fontWeight: 500 }}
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

          {/* ══════════════════════════════════════════════════════════
              TAB 5 — Présence marché
          ══════════════════════════════════════════════════════════ */}
          {activeTab === 'marche' && (
            <div style={{ maxWidth: 640 }}>
              <SectionCard title="Identité marché" accent="#8b5e3c">
                <Field label="Nom commercial" value={enterprise.nom} />
                <Field label="Raison sociale" value={enterprise.raisonSociale} />
                <Field label="Secteur couvert" value={enterprise.secteurActivite} />
                {enterprise.sousecteur && <Field label="Sous-secteur" value={enterprise.sousecteur} />}
                <Field label="Zone d'activité" value={`${enterprise.commune}, ${enterprise.prefecture}`} />
                <Field label="RCCM" value={enterprise.rccm || '—'} mono={!!enterprise.rccm} />
                <Field label="Email professionnel" value={enterprise.email || '—'} />
                <Field label="Nombre d'artisans déclarés" value={`${enterprise.artisansRattaches} artisan(s)`} />
              </SectionCard>

              <SectionCard title="Visibilité publique" accent="#1e6b40">
                <div style={{ display: 'flex', gap: 12, alignItems: 'center', padding: 12, backgroundColor: '#f7f8fa', borderRadius: 6, marginBottom: 12 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: '50%',
                    backgroundColor: enterprise.status === 'ACTIVE' ? '#daf0e6' : '#fdecea',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    {enterprise.status === 'ACTIVE'
                      ? <Globe size={18} color="#1e6b40" />
                      : <EyeOff size={18} color="#c0392b" />
                    }
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#1e2329', marginBottom: 2 }}>
                      {enterprise.status === 'ACTIVE' ? 'Visible sur Mon Artisan Pro' : 'Non visible publiquement'}
                    </div>
                    <div style={{ fontSize: 11, color: '#8490a0' }}>
                      {enterprise.status === 'ACTIVE'
                        ? "L'entreprise est accessible dans l'annuaire public des artisans ivoiriens"
                        : "La visibilité est suspendue — dépend du statut actif de l'entreprise"}
                    </div>
                  </div>
                </div>
                {[
                  { label: 'Annuaire Mon Artisan', ok: enterprise.status === 'ACTIVE' },
                  { label: 'Profil artisan principal visible', ok: !!linkedResponsableArtisan && linkedResponsableArtisan.publicStatus === 'PUBLIE' },
                  { label: 'Forme juridique déclarée', ok: !!enterprise.formeJuridique },
                  { label: "Secteur d'activité renseigné", ok: !!enterprise.secteurActivite },
                  { label: 'RCCM enregistré', ok: !!enterprise.rccm },
                  { label: 'Email professionnel renseigné', ok: !!enterprise.email },
                ].map(c => (
                  <div key={c.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid #f0f2f5' }}>
                    <span style={{ fontSize: 12, color: '#5a6478' }}>{c.label}</span>
                    <span style={{ fontSize: 11, fontWeight: 600, color: c.ok ? '#1e6b40' : '#c0392b' }}>
                      {c.ok ? '✓ Satisfait' : '✗ Non satisfait'}
                    </span>
                  </div>
                ))}
              </SectionCard>

              <SectionCard title="Éléments de confiance" accent="#8b5e3c">
                {[
                  { label: 'Responsable enrôlé dans PGMA', ok: !!linkedResponsableArtisan },
                  { label: 'Dossier artisan validé', ok: linkedResponsableArtisan?.dossierStatus === 'VALIDE' },
                  { label: 'Cotisation à jour', ok: cotisations.some(c => c.artisanId === linkedResponsableArtisan?.id && c.status === 'A_JOUR') },
                  { label: 'Carte Artisan active', ok: cartesArtisan.some(c => c.artisanId === linkedResponsableArtisan?.id && c.status === 'ACTIVE') },
                ].map(c => (
                  <div key={c.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid #f0f2f5' }}>
                    <span style={{ fontSize: 12, color: '#5a6478' }}>{c.label}</span>
                    <span style={{ fontSize: 11, fontWeight: 600, color: c.ok ? '#1e6b40' : '#8490a0' }}>
                      {c.ok ? '✓ Vérifié' : '— Non vérifié'}
                    </span>
                  </div>
                ))}
              </SectionCard>
            </div>
          )}

          {/* ══════════════════════════════════════════════════════════
              TAB 6 — Historique
          ══════════════════════════════════════════════════════════ */}
          {activeTab === 'historique' && (
            <div style={{ maxWidth: 640 }}>
              <SectionCard title="Chronologie administrative" accent="#1e6b40">
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {[
                    {
                      date: enterprise.dateCreation,
                      label: 'Création de l\'entreprise',
                      detail: `${enterprise.formeJuridique} — ${enterprise.raisonSociale}`,
                      color: '#2563eb', icon: Building2,
                    },
                    enterprise.status === 'ACTIVE' && {
                      date: enterprise.dateCreation,
                      label: 'Statut actif confirmé',
                      detail: 'Entreprise opérationnelle dans le registre PGMA',
                      color: '#1e6b40', icon: CheckCircle,
                    },
                    enterprise.rccm && {
                      date: enterprise.dateCreation,
                      label: 'RCCM enregistré',
                      detail: enterprise.rccm,
                      color: '#7c4a2d', icon: ShieldCheck,
                    },
                    isEmployeur && hasPersonnel && {
                      date: enterprise.dateCreation,
                      label: 'Personnel de maison enregistré',
                      detail: `${enterprise.personnel!.length} employé(s) déclaré(s)`,
                      color: '#7c4a2d', icon: Home,
                    },
                    isBTP && hasPersonnel && {
                      date: enterprise.dateCreation,
                      label: "Main-d'œuvre journalière enregistrée",
                      detail: `${enterprise.personnel!.length} intérimaire(s) actif(s)`,
                      color: '#c2410c', icon: HardHat,
                    },
                    hasFichesPaie && {
                      date: '2025-05-05',
                      label: 'Fiches de paie — Avril 2025',
                      detail: `${enterprise.fichesPaie!.length} fiche(s) générée(s)`,
                      color: '#0f766e', icon: Receipt,
                    },
                    enterprise.status === 'SUSPENDUE' && {
                      date: new Date().toISOString().slice(0, 10),
                      label: 'Suspension administrative',
                      detail: 'Accès et visibilité suspendus',
                      color: '#ef4444', icon: AlertTriangle,
                    },
                    enterprise.status === 'INACTIVE' && {
                      date: new Date().toISOString().slice(0, 10),
                      label: 'Entreprise marquée inactive',
                      detail: 'En attente de réactivation',
                      color: '#8490a0', icon: Clock,
                    },
                  ].filter(Boolean).map((evt: any, i) => {
                    const Icon = evt.icon;
                    return (
                      <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                        <div style={{ width: 30, height: 30, borderRadius: '50%', backgroundColor: `${evt.color}18`, border: `2px solid ${evt.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <Icon size={13} color={evt.color} />
                        </div>
                        <div style={{ flex: 1, paddingBottom: 14, borderBottom: '1px solid #f0f2f5' }}>
                          <div style={{ fontSize: 12, fontWeight: 600, color: '#1e2329' }}>{evt.label}</div>
                          <div style={{ fontSize: 11, color: '#5a6478', marginTop: 1 }}>{evt.detail}</div>
                          <div style={{ fontSize: 10, color: '#a8b0be', marginTop: 3 }}>
                            {formatDate(evt.date)}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </SectionCard>

              <SectionCard title="Données de référence" accent="#8b5e3c">
                <Field label="Identifiant système" value={enterprise.id.toUpperCase()} mono />
                <Field label="Date d'enregistrement" value={formatDate(enterprise.dateCreation)} />
                <Field label="Statut actuel" value={enterprise.status} />
                <Field label="Type d'entreprise" value={typeCfg.label} />
                <Field label="Artisans déclarés" value={`${enterprise.artisansRattaches} artisan(s)`} />
                {enterprise.nbSalariesFixes != null && (
                  <Field label="Salariés fixes enregistrés" value={`${enterprise.nbSalariesFixes}`} />
                )}
                {enterprise.nbInterimaires != null && (
                  <Field label="Intérimaires enregistrés" value={`${enterprise.nbInterimaires}`} />
                )}
                {enterprise.rccm && <Field label="RCCM" value={enterprise.rccm} mono />}
                {enterprise.email && <Field label="Email" value={enterprise.email} />}
              </SectionCard>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
