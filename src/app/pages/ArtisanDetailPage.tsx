import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import {
  ArrowLeft, User, Briefcase, Shield, Eye, Link2,
  Receipt, CreditCard, Zap, History, Phone, Mail,
  MapPin, Calendar, CheckCircle, Globe, EyeOff,
  AlertTriangle, FileText, Building2, Wifi, WifiOff,
  ExternalLink, Clock, XCircle, Wallet, TrendingDown, TrendingUp,
  Coins, FileSpreadsheet
} from 'lucide-react';
import { Topbar } from '../components/layout/Topbar';
import { StatusBadge } from '../components/ui/StatusBadge';
import {
  artisans, cotisations, cartesArtisan, rattachements,
  structures, auditLogs, enterprises
} from '../data/mockData';
import type { ProStatus } from '../types';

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
      <div style={{ padding: '9px 14px', backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8' }}>
        <span style={{ fontSize: '11px', fontWeight: 700, color: '#8b5e3c', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{title}</span>
      </div>
      <div style={{ padding: '14px', backgroundColor: accent ? `${accent}10` : 'inherit' }}>{children}</div>
    </div>
  );
}

function ProBadge({ status }: { status: ProStatus }) {
  const cfg = {
    ACTIF: { label: 'Mon Artisan Pro — Actif', bg: '#daf0e6', text: '#1a5c38', dot: '#2d8653', icon: Wifi },
    INACTIF: { label: 'Mon Artisan Pro — Inactif', bg: '#fef3c7', text: '#92400e', dot: '#f59e0b', icon: WifiOff },
    NON_INSCRIT: { label: 'Non inscrit à Mon Artisan Pro', bg: '#f0f2f5', text: '#5a6478', dot: '#a8b0be', icon: WifiOff },
  }[status];
  const Icon = cfg.icon;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 14px', backgroundColor: cfg.bg, border: `1px solid ${cfg.dot}30`, borderRadius: '6px' }}>
      <Icon size={14} style={{ color: cfg.text, flexShrink: 0 }} />
      <span style={{ fontSize: '12px', fontWeight: 600, color: cfg.text }}>{cfg.label}</span>
    </div>
  );
}

// ─── Mock data — Finance (prestations & bulletins) ────────────────────────────

type FinLigne = { id: string; organisme: string; libelle: string; taux: number; montant: number };

type FinPrestation = {
  id: string; reference: string; artisanId: string; clientNom?: string;
  description: string; date: string; montantBrut: number; retenueTotal: number;
  netVerse: number; statutPaiement: string; lignesRetenue: FinLigne[];
};

type FinBulletin = {
  id: string; reference: string; artisanId: string; structureNom: string;
  periode: string; salaireBrut: number; retenuesSalariales: number;
  chargesEmployeur: number; netAPayer: number; statut: string;
};

const MOCK_FIN_PRESTATIONS: FinPrestation[] = [
  { id: 'prest-001', reference: 'PREST-2025-0041', artisanId: 'art-001', clientNom: 'Entreprise BTP Abidjan', description: 'Menuiserie – pose de portes et fenêtres', date: '2025-03-15', montantBrut: 485000, retenueTotal: 58200, netVerse: 426800, statutPaiement: 'VENTILE', lignesRetenue: [
    { id: 'lr1', organisme: 'CNPS', libelle: 'CNPS (3.6%)', taux: 3.6, montant: 17460 },
    { id: 'lr2', organisme: 'CMU', libelle: 'CMU (1.5%)', taux: 1.5, montant: 7275 },
    { id: 'lr3', organisme: 'DGI', libelle: 'ITS (5%)', taux: 5, montant: 24250 },
    { id: 'lr4', organisme: 'FONDS_PREVOYANCE', libelle: 'Prévoyance (0.5%)', taux: 0.5, montant: 2425 },
    { id: 'lr5', organisme: 'PGMA', libelle: 'Frais plateforme (1.4%)', taux: 1.4, montant: 6790 },
  ] },
  { id: 'prest-002', reference: 'PREST-2025-0038', artisanId: 'art-002', clientNom: 'Résidence Les Cocotiers', description: 'Couture – uniformes pro (x45)', date: '2025-03-10', montantBrut: 270000, retenueTotal: 32400, netVerse: 237600, statutPaiement: 'RAPPROCHE', lignesRetenue: [
    { id: 'lr1', organisme: 'CNPS', libelle: 'CNPS (3.6%)', taux: 3.6, montant: 9720 },
    { id: 'lr2', organisme: 'CMU', libelle: 'CMU (1.5%)', taux: 1.5, montant: 4050 },
    { id: 'lr3', organisme: 'DGI', libelle: 'ITS (5%)', taux: 5, montant: 13500 },
  ] },
  { id: 'prest-003', reference: 'PREST-2025-0051', artisanId: 'art-003', clientNom: 'Hôtel Ivoire Palace', description: 'Réparation climatisation – 12 unités', date: '2025-04-02', montantBrut: 360000, retenueTotal: 43200, netVerse: 316800, statutPaiement: 'PAYE', lignesRetenue: [
    { id: 'lr1', organisme: 'CNPS', libelle: 'CNPS (3.6%)', taux: 3.6, montant: 12960 },
    { id: 'lr2', organisme: 'CMU', libelle: 'CMU (1.5%)', taux: 1.5, montant: 5400 },
    { id: 'lr3', organisme: 'DGI', libelle: 'ITS (5%)', taux: 5, montant: 18000 },
  ] },
  { id: 'prest-004', reference: 'PREST-2025-0055', artisanId: 'art-004', clientNom: 'Particulier', description: 'Plomberie – villa complète', date: '2025-04-08', montantBrut: 195000, retenueTotal: 0, netVerse: 0, statutPaiement: 'EN_ATTENTE_PAIEMENT', lignesRetenue: [] },
  { id: 'prest-005', reference: 'PREST-2025-0029', artisanId: 'art-005', clientNom: 'Lycée Technique Marcory', description: 'Broderie – rideaux salle des fêtes', date: '2025-02-20', montantBrut: 125000, retenueTotal: 15000, netVerse: 110000, statutPaiement: 'VENTILE', lignesRetenue: [] },
];

const MOCK_FIN_BULLETINS: FinBulletin[] = [
  { id: 'bull-001', reference: 'BULL-2025-03-001', artisanId: 'art-007', structureNom: "Chambre des Métiers d'Abidjan", periode: '2025-03', salaireBrut: 185000, retenuesSalariales: 31820, chargesEmployeur: 43290, netAPayer: 153180, statut: 'VALIDE' },
  { id: 'bull-002', reference: 'BULL-2025-03-002', artisanId: 'art-008', structureNom: "Chambre des Métiers d'Abidjan", periode: '2025-03', salaireBrut: 145000, retenuesSalariales: 24940, chargesEmployeur: 33930, netAPayer: 120060, statut: 'PAYE' },
  { id: 'bull-003', reference: 'BULL-2025-04-001', artisanId: 'art-007', structureNom: "Chambre des Métiers d'Abidjan", periode: '2025-04', salaireBrut: 185000, retenuesSalariales: 31820, chargesEmployeur: 43290, netAPayer: 153180, statut: 'CALCULE' },
  { id: 'bull-004', reference: 'BULL-2025-04-002', artisanId: 'art-008', structureNom: "Chambre des Métiers d'Abidjan", periode: '2025-04', salaireBrut: 145000, retenuesSalariales: 24940, chargesEmployeur: 33930, netAPayer: 120060, statut: 'EN_ANOMALIE' },
];

function fmtFCFA(n: number) { return n.toLocaleString('fr-CI') + ' FCFA'; }
function fmtPeriode(p: string) {
  const [y, m] = p.split('-');
  const mois = ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'];
  return `${mois[parseInt(m, 10) - 1]} ${y}`;
}

const ORG_COLOR: Record<string, string> = {
  CNPS: '#1a5c38', CMU: '#2563eb', DGI: '#d97706', FONDS_PREVOYANCE: '#7c4a2d', PGMA: '#1e6b40',
};

const PREST_STATUT_COLORS: Record<string, { bg: string; fg: string; label: string }> = {
  EN_ATTENTE_PAIEMENT: { bg: '#f0f2f5', fg: '#5a6478', label: 'En attente' },
  PAYE: { bg: '#f0faf4', fg: '#1a5c38', label: 'Payé' },
  RAPPROCHE: { bg: '#dbeafe', fg: '#1e40af', label: 'Rapproché' },
  VENTILE: { bg: '#fdf6ef', fg: '#7c4a2d', label: 'Ventilé' },
  EN_ANOMALIE: { bg: '#fdecea', fg: '#b91c1c', label: 'Anomalie' },
};

const BULL_STATUT_COLORS: Record<string, { bg: string; fg: string; label: string }> = {
  BROUILLON: { bg: '#f0f2f5', fg: '#5a6478', label: 'Brouillon' },
  CALCULE: { bg: '#fef3c7', fg: '#92400e', label: 'Calculé' },
  VALIDE: { bg: '#dbeafe', fg: '#1e40af', label: 'Validé' },
  PAYE: { bg: '#f0faf4', fg: '#1a5c38', label: 'Payé' },
  PARTIELLEMENT_PAYE: { bg: '#fef3c7', fg: '#92400e', label: 'Partiel' },
  EN_ANOMALIE: { bg: '#fdecea', fg: '#b91c1c', label: 'Anomalie' },
};

// ─── Tab types ────────────────────────────────────────────────────────────────

type TabKey = 'identite' | 'metier' | 'administration' | 'visibilite' | 'structure' | 'finance' | 'carte' | 'ecosysteme' | 'historique';

const TABS: { key: TabKey; label: string; icon: React.ElementType }[] = [
  { key: 'identite', label: 'Identité', icon: User },
  { key: 'metier', label: 'Métier', icon: Briefcase },
  { key: 'administration', label: 'Administration', icon: Shield },
  { key: 'visibilite', label: 'Visibilité', icon: Eye },
  { key: 'structure', label: 'Structure', icon: Link2 },
  { key: 'finance', label: 'Finance & Contributions', icon: Wallet },
  { key: 'carte', label: 'Carte Artisan', icon: CreditCard },
  { key: 'ecosysteme', label: 'Écosystème Pro', icon: Zap },
  { key: 'historique', label: 'Historique', icon: History },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export function ArtisanDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabKey>('identite');

  const artisan = artisans.find(a => a.id === id);
  if (!artisan) {
    return (
      <div style={{ padding: '60px', textAlign: 'center', color: '#5a6478' }}>
        <User size={40} style={{ marginBottom: '12px', opacity: 0.3 }} />
        <div style={{ fontSize: '15px', fontWeight: 600, marginBottom: '6px' }}>Artisan introuvable</div>
        <button onClick={() => navigate('/artisans')} style={{ color: '#1e6b40', border: 'none', background: 'none', cursor: 'pointer', fontSize: '13px', textDecoration: 'underline' }}>
          ← Retour au registre
        </button>
      </div>
    );
  }

  // Related data
  const artisanCotisations = cotisations.filter(c => c.artisanId === artisan.id)
    .sort((a, b) => b.annee - a.annee);
  const artisanCarte = cartesArtisan.find(c => c.artisanId === artisan.id);
  const artisanRattachements = rattachements.filter(r => r.artisanId === artisan.id)
    .sort((a, b) => new Date(b.dateInvitation).getTime() - new Date(a.dateInvitation).getTime());
  const artisanAudit = auditLogs.filter(l => l.entityId === artisan.id);
  const currentRat = artisanRattachements.find(r => r.status === 'ACCEPTE');
  const linkedStructure = artisan.proBusinessStructureId
    ? structures.find(s => s.id === artisan.proBusinessStructureId)
    : null;
  // Find linked enterprise (by matching responsable name)
  const linkedEnterprise = enterprises.find(e =>
    `${artisan.prenom} ${artisan.nom}` === e.responsable
  );

  const formatMoney = (n: number) => new Intl.NumberFormat('fr-FR').format(n) + ' FCFA';
  const formatDate = (d: string) => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

  // Completeness score
  const completenessFields = [
    artisan.nom, artisan.prenom, artisan.dateNaissance, artisan.telephone,
    artisan.cni, artisan.metierPrincipal, artisan.secteurActivite,
    artisan.localisation.commune, artisan.localisation.prefecture,
  ];
  const completeness = Math.round((completenessFields.filter(Boolean).length / completenessFields.length) * 100);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar
        breadcrumb={['PGMA', 'Artisans', `${artisan.prenom} ${artisan.nom}`]}
        actions={
          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              onClick={() => navigate('/artisans')}
              style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '6px 12px', border: '1px solid #e0e3e8', borderRadius: '5px', backgroundColor: '#fff', fontSize: '12px', cursor: 'pointer', color: '#3d4554' }}
            >
              <ArrowLeft size={12} /> Registre
            </button>
            <button
              onClick={() => navigate(`/dossiers/${artisan.id}`)}
              style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '6px 12px', border: '1px solid #a0d8b8', borderRadius: '5px', backgroundColor: '#f0faf4', fontSize: '12px', cursor: 'pointer', color: '#1e6b40', fontWeight: 600 }}
            >
              <FileText size={12} /> Dossier administratif
            </button>
          </div>
        }
      />

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* Header card */}
        <div style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e0e3e8', padding: '16px 24px' }}>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
            {/* Avatar */}
            <div style={{ width: '56px', height: '56px', borderRadius: '10px', backgroundColor: '#0f2d1a', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', fontWeight: 700, flexShrink: 0 }}>
              {artisan.prenom[0]}{artisan.nom[0]}
            </div>

            <div style={{ flex: 1 }}>
              {/* Name + flags */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px', flexWrap: 'wrap' }}>
                <h1 style={{ fontSize: '20px', fontWeight: 700, color: '#1e2329' }}>{artisan.prenom} {artisan.nom}</h1>
                {artisan.prioritaire && (
                  <span style={{ fontSize: '10px', backgroundColor: '#fdecea', color: '#c0392b', padding: '2px 7px', borderRadius: '4px', fontWeight: 700 }}>PRIORITAIRE</span>
                )}
                {artisan.syncStatus === 'ECHEC' && (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '10px', backgroundColor: '#fdecea', color: '#c0392b', padding: '2px 7px', borderRadius: '4px', fontWeight: 600 }}>
                    <WifiOff size={10} /> Sync. en échec
                  </span>
                )}
              </div>

              {/* Status badges row */}
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
                <StatusBadge variant="dossier" value={artisan.dossierStatus} size="md" />
                <StatusBadge variant="public" value={artisan.publicStatus} size="md" />
                <StatusBadge variant="sync" value={artisan.syncStatus} size="md" />
                {artisanCotisations.length > 0 && (
                  <StatusBadge variant="cotisation" value={artisanCotisations[0].status} size="md" />
                )}
                {artisanCarte && (
                  <StatusBadge variant="carte" value={artisanCarte.status} size="md" />
                )}
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: '4px',
                  backgroundColor: artisan.situationType === 'RATTACHE' ? '#dbeafe' : '#f0f2f5',
                  color: artisan.situationType === 'RATTACHE' ? '#1d4ed8' : '#5a6478',
                  padding: '4px 10px', borderRadius: '4px', fontSize: '12px', fontWeight: 500,
                }}>
                  {artisan.situationType === 'RATTACHE' ? 'Rattaché' : 'Indépendant'}
                </span>
              </div>

              {/* Quick info */}
              <div style={{ display: 'flex', gap: '18px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '12px', color: '#5a6478', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Phone size={11} /> {artisan.telephone}
                </span>
                <span style={{ fontSize: '12px', color: '#5a6478', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Briefcase size={11} /> {artisan.metierPrincipal}
                </span>
                <span style={{ fontSize: '12px', color: '#5a6478', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <MapPin size={11} /> {artisan.localisation.commune}, {artisan.localisation.prefecture}
                </span>
                <span style={{ fontSize: '12px', color: '#5a6478', fontFamily: 'monospace', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <FileText size={11} /> {artisan.numeroDossier}
                </span>
                <span style={{ fontSize: '12px', color: '#5a6478', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Calendar size={11} /> Enrôlé le {new Date(artisan.dateCreation).toLocaleDateString('fr-FR')}
                </span>
              </div>
            </div>

            {/* Completeness */}
            <div style={{ flexShrink: 0, textAlign: 'center', backgroundColor: '#f7f8fa', border: '1px solid #e0e3e8', borderRadius: '8px', padding: '12px 16px' }}>
              <div style={{ fontSize: '24px', fontWeight: 700, color: completeness >= 80 ? '#1e6b40' : completeness >= 60 ? '#d97706' : '#c0392b' }}>
                {completeness}%
              </div>
              <div style={{ fontSize: '10px', color: '#5a6478', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Complétude</div>
              <div style={{ height: '4px', backgroundColor: '#e0e3e8', borderRadius: '2px', marginTop: '6px', width: '60px' }}>
                <div style={{ height: '100%', width: `${completeness}%`, backgroundColor: completeness >= 80 ? '#1e6b40' : completeness >= 60 ? '#d97706' : '#c0392b', borderRadius: '2px' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ backgroundColor: '#ffffff', borderBottom: '2px solid #e0e3e8', overflowX: 'auto' }}>
          <div style={{ display: 'flex', padding: '0 24px', gap: '0', width: 'max-content' }}>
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
                    marginBottom: '-2px', transition: 'all 0.12s', whiteSpace: 'nowrap',
                  }}
                >
                  <Icon size={13} /> {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab content */}
        <div style={{ padding: '20px 24px' }}>

          {/* ── Identité ── */}
          {activeTab === 'identite' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <SectionCard title="Informations personnelles">
                <Field label="Nom complet" value={`${artisan.prenom} ${artisan.nom}`} />
                <Field label="Date de naissance" value={formatDate(artisan.dateNaissance)} />
                <Field label="Sexe" value={artisan.sexe === 'M' ? 'Masculin' : 'Féminin'} />
                <Field label="Numéro CNI" value={artisan.cni || '—'} mono />
                <Field label="N° dossier PGMA" value={artisan.numeroDossier} mono />
                <Field label="Identifiant artisan" value={artisan.id.toUpperCase()} mono />
              </SectionCard>
              <SectionCard title="Coordonnées & Contact">
                <Field
                  label="Téléphone"
                  value={
                    <a href={`tel:${artisan.telephone}`} style={{ color: '#1e6b40', textDecoration: 'none' }}>
                      {artisan.telephone}
                    </a>
                  }
                />
                <Field label="Email" value={artisan.email || <span style={{ color: '#a8b0be', fontStyle: 'italic' }}>Non renseigné</span>} />
                <Field label="Commune" value={artisan.localisation.commune} />
                <Field label="Ville / District" value={artisan.localisation.prefecture} />
                <Field label="Région" value={artisan.localisation.region} />
              </SectionCard>
              <SectionCard title="Agents responsables">
                <Field label="Agent enrôlement" value={artisan.agentEnrolement || '—'} />
                <Field label="Agent validation" value={artisan.agentValidation || '—'} />
                <Field label="Date de création" value={formatDate(artisan.dateCreation)} />
                <Field label="Dernière mise à jour" value={formatDate(artisan.dateMaj)} />
              </SectionCard>
            </div>
          )}

          {/* ── Métier ── */}
          {activeTab === 'metier' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <SectionCard title="Activité principale">
                <Field label="Métier principal" value={artisan.metierPrincipal} />
                <Field label="Secteur d'activité" value={artisan.secteurActivite} />
                <Field label="Expérience" value={artisan.experienceAnnees ? `${artisan.experienceAnnees} ans` : '—'} />
                <Field label="Formation / diplôme" value={artisan.niveauFormation || '—'} />
              </SectionCard>
              <SectionCard title="Spécialités">
                {artisan.specialites.length === 0 ? (
                  <p style={{ color: '#a8b0be', fontSize: '12px', fontStyle: 'italic' }}>Aucune spécialité renseignée</p>
                ) : (
                  artisan.specialites.map((s, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 0', borderBottom: '1px solid #f0f2f5' }}>
                      <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#2d8653', flexShrink: 0 }} />
                      <span style={{ fontSize: '12px', color: '#1e2329' }}>{s}</span>
                    </div>
                  ))
                )}
              </SectionCard>
            </div>
          )}

          {/* ── Administration ── */}
          {activeTab === 'administration' && (
            <div>
              {/* Status overview */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '14px' }}>
                {[
                  { label: 'Statut dossier', badge: <StatusBadge variant="dossier" value={artisan.dossierStatus} size="md" /> },
                  { label: 'Statut publiabilité', badge: <StatusBadge variant="public" value={artisan.publicStatus} size="md" /> },
                  { label: 'Synchronisation', badge: <StatusBadge variant="sync" value={artisan.syncStatus} size="md" /> },
                ].map(item => (
                  <div key={item.label} style={{ backgroundColor: '#fff', border: '1px solid #e0e3e8', borderRadius: '6px', padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <span style={{ fontSize: '11px', color: '#5a6478', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{item.label}</span>
                    {item.badge}
                  </div>
                ))}
              </div>

              {/* Motif banners */}
              {artisan.motifCorrection && (
                <div style={{ backgroundColor: '#fff7ed', border: '1px solid #fed7aa', borderRadius: '6px', padding: '12px 14px', marginBottom: '14px', display: 'flex', gap: '10px' }}>
                  <AlertTriangle size={14} style={{ color: '#d97706', marginTop: '1px', flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: '11px', fontWeight: 700, color: '#92400e', marginBottom: '4px' }}>CORRECTION DEMANDÉE</div>
                    <div style={{ fontSize: '12px', color: '#7c2d12' }}>{artisan.motifCorrection}</div>
                  </div>
                </div>
              )}
              {artisan.motifRejet && (
                <div style={{ backgroundColor: '#fdecea', border: '1px solid #f5c6c2', borderRadius: '6px', padding: '12px 14px', marginBottom: '14px', display: 'flex', gap: '10px' }}>
                  <XCircle size={14} style={{ color: '#c0392b', marginTop: '1px', flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: '11px', fontWeight: 700, color: '#9b1c1c', marginBottom: '4px' }}>DOSSIER REJETÉ</div>
                    <div style={{ fontSize: '12px', color: '#7f1d1d' }}>{artisan.motifRejet}</div>
                  </div>
                </div>
              )}

              {/* Timeline */}
              <SectionCard title="Chronologie du dossier">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {[
                    { date: artisan.dateCreation, label: 'Brouillon créé', agent: artisan.agentEnrolement, color: '#a8b0be' },
                    artisan.dateSoumission && { date: artisan.dateSoumission, label: 'Dossier soumis', agent: artisan.agentEnrolement, color: '#3b82f6' },
                    artisan.agentValidation && { date: artisan.dateMaj, label: 'Prise en charge validation', agent: artisan.agentValidation, color: '#f59e0b' },
                    artisan.motifCorrection && { date: artisan.dateMaj, label: 'Correction demandée', agent: artisan.agentValidation, color: '#f97316' },
                    artisan.dossierStatus === 'VALIDE' && { date: artisan.dateMaj, label: 'Dossier validé ✓', agent: artisan.agentValidation, color: '#1e6b40' },
                    artisan.dossierStatus === 'REJETE' && { date: artisan.dateMaj, label: 'Dossier rejeté', agent: artisan.agentValidation, color: '#ef4444' },
                  ].filter(Boolean).map((evt: any, i) => (
                    <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                      <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: `${evt.color}20`, border: `2px solid ${evt.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Clock size={12} style={{ color: evt.color }} />
                      </div>
                      <div>
                        <div style={{ fontSize: '12px', fontWeight: 600, color: '#1e2329' }}>{evt.label}</div>
                        <div style={{ fontSize: '11px', color: '#5a6478' }}>
                          {evt.agent && `Par ${evt.agent} · `}
                          {new Date(evt.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </SectionCard>

              <SectionCard title="Complétude du dossier">
                <div style={{ marginBottom: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <span style={{ fontSize: '12px', color: '#5a6478' }}>Score de complétude</span>
                    <span style={{ fontSize: '14px', fontWeight: 700, color: completeness >= 80 ? '#1e6b40' : '#d97706' }}>{completeness}%</span>
                  </div>
                  <div style={{ height: '6px', backgroundColor: '#f0f2f5', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${completeness}%`, backgroundColor: completeness >= 80 ? '#1e6b40' : '#d97706', borderRadius: '3px', transition: 'width 0.5s' }} />
                  </div>
                </div>
                {[
                  { field: 'Nom et prénom', ok: !!(artisan.nom && artisan.prenom) },
                  { field: 'Date de naissance', ok: !!artisan.dateNaissance },
                  { field: 'Téléphone', ok: !!artisan.telephone },
                  { field: 'Pièce d\'identité (CNI)', ok: !!artisan.cni },
                  { field: 'Métier principal', ok: !!artisan.metierPrincipal },
                  { field: 'Localisation', ok: !!(artisan.localisation.commune && artisan.localisation.prefecture) },
                  { field: 'Email', ok: !!artisan.email },
                  { field: 'Formation / diplôme', ok: !!artisan.niveauFormation },
                ].map(item => (
                  <div key={item.field} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '5px 0', borderBottom: '1px solid #f0f2f5' }}>
                    <span style={{ fontSize: '12px', color: '#5a6478' }}>{item.field}</span>
                    <span style={{ fontSize: '11px', fontWeight: 600, color: item.ok ? '#1e6b40' : '#a8b0be' }}>
                      {item.ok ? '✓ Renseigné' : '— Manquant'}
                    </span>
                  </div>
                ))}
              </SectionCard>
            </div>
          )}

          {/* ── Visibilité ── */}
          {activeTab === 'visibilite' && (
            <div style={{ maxWidth: '600px' }}>
              <SectionCard title="Statut de publication">
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '14px', padding: '12px 14px', backgroundColor: '#f7f8fa', borderRadius: '6px', border: '1px solid #e0e3e8' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '12px', fontWeight: 600, color: '#3d4554', marginBottom: '5px' }}>Statut de visibilité publique</div>
                    <StatusBadge variant="public" value={artisan.publicStatus} size="md" />
                  </div>
                  {artisan.publicStatus !== 'PUBLIE' ? (
                    <button style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 14px', backgroundColor: '#1e6b40', color: '#fff', border: 'none', borderRadius: '5px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>
                      <Globe size={13} /> Publier
                    </button>
                  ) : (
                    <button style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 14px', backgroundColor: '#f0f2f5', color: '#5a6478', border: '1px solid #d0d5de', borderRadius: '5px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>
                      <EyeOff size={13} /> Suspendre
                    </button>
                  )}
                </div>
                <Field label="Publiable" value={artisan.dossierStatus === 'VALIDE' ? '✓ Oui — dossier validé' : '✗ Non — dossier non validé'} />
                <Field label="Visible sur Mon Artisan" value={artisan.publicStatus === 'PUBLIE' ? 'Oui' : 'Non'} />
                <Field label="Cause blocage" value={
                  artisan.dossierStatus !== 'VALIDE' ? 'Dossier non validé' :
                  artisan.syncStatus === 'ECHEC' ? 'Synchronisation en échec' :
                  artisan.publicStatus === 'SUSPENDU' ? 'Suspension manuelle par un superviseur' :
                  '—'
                } />
              </SectionCard>

              <SectionCard title="Conditions de publiabilité">
                {[
                  { label: 'Dossier validé', ok: artisan.dossierStatus === 'VALIDE' },
                  { label: 'Synchronisation OK', ok: artisan.syncStatus === 'OK' },
                  { label: 'Non suspendu manuellement', ok: artisan.publicStatus !== 'SUSPENDU' },
                  { label: 'CNI fournie', ok: !!artisan.cni },
                ].map(c => (
                  <div key={c.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderBottom: '1px solid #f0f2f5' }}>
                    <span style={{ fontSize: '12px', color: '#5a6478' }}>{c.label}</span>
                    <span style={{ fontSize: '11px', fontWeight: 600, color: c.ok ? '#1e6b40' : '#c0392b' }}>
                      {c.ok ? '✓ Satisfait' : '✗ Non satisfait'}
                    </span>
                  </div>
                ))}
              </SectionCard>
            </div>
          )}

          {/* ── Structure ── */}
          {activeTab === 'structure' && (
            <div>
              {/* Current status */}
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', padding: '14px', marginBottom: '14px', display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: '#8b5e3c', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px' }}>Situation actuelle</div>
                  {currentRat ? (
                    <>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '10px 0', borderBottom: '1px solid #f0f2f5' }}>
                        <div>
                          <div style={{ fontSize: '13px', fontWeight: 700, color: '#1e2329', marginBottom: '4px' }}>{currentRat.structureNom}</div>
                          <div style={{ fontSize: '11px', color: '#8b5e3c' }}>{currentRat.structureType.replace('_', ' ')}</div>
                        </div>
                        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                          <StatusBadge variant="rattachement" value={currentRat.status} />
                          <button
                            onClick={() => navigate(`/structures/${currentRat.structureId}`)}
                            style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '4px 9px', border: '1px solid #a0d8b8', borderRadius: '4px', backgroundColor: '#f0faf4', fontSize: '11px', cursor: 'pointer', color: '#1e6b40', fontWeight: 500 }}
                          >
                            <ExternalLink size={10} /> Fiche structure
                          </button>
                        </div>
                      </div>
                      {[
                        { label: 'Rattachement actif depuis', value: currentRat.dateReponse ? new Date(currentRat.dateReponse).toLocaleDateString('fr-FR') : '—' },
                        { label: 'Agent invitation', value: currentRat.agentInvitation },
                      ].map(f => <Field key={f.label} label={f.label} value={f.value} />)}
                    </>
                  ) : (
                    <div>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', backgroundColor: '#f0f2f5', color: '#5a6478', padding: '4px 10px', borderRadius: '4px', fontSize: '12px', fontWeight: 500 }}>
                        Artisan indépendant — aucun rattachement actif
                      </span>
                    </div>
                  )}
                </div>
                <button style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 14px', backgroundColor: '#1e6b40', color: '#fff', border: 'none', borderRadius: '5px', fontSize: '12px', fontWeight: 600, cursor: 'pointer', flexShrink: 0 }}>
                  <Link2 size={12} /> Inviter à une structure
                </button>
              </div>

              {/* Rattachements history */}
              <SectionCard title={`Historique des rattachements (${artisanRattachements.length})`}>
                {artisanRattachements.length === 0 ? (
                  <p style={{ color: '#a8b0be', fontSize: '12px', fontStyle: 'italic' }}>Aucun historique de rattachement</p>
                ) : (
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                    <thead>
                      <tr style={{ backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8' }}>
                        {['Structure', 'Type', 'Invitation', 'Expiration', 'Réponse', 'Statut'].map(h => (
                          <th key={h} style={{ padding: '6px 10px', textAlign: 'left', fontWeight: 600, color: '#5a6478', fontSize: '11px', whiteSpace: 'nowrap' }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {artisanRattachements.map((r, i) => (
                        <tr key={r.id} style={{ borderBottom: i < artisanRattachements.length - 1 ? '1px solid #f0f2f5' : 'none' }}>
                          <td style={{ padding: '7px 10px', fontWeight: 600, color: '#1e2329' }}>{r.structureNom}</td>
                          <td style={{ padding: '7px 10px' }}>
                            <span style={{ fontSize: '10px', backgroundColor: '#faf3eb', color: '#7c4a2d', padding: '2px 6px', borderRadius: '4px', border: '1px solid #d4a882' }}>
                              {r.structureType.replace('_', ' ')}
                            </span>
                          </td>
                          <td style={{ padding: '7px 10px', color: '#5a6478' }}>{new Date(r.dateInvitation).toLocaleDateString('fr-FR')}</td>
                          <td style={{ padding: '7px 10px', color: '#5a6478' }}>{r.dateExpiration ? new Date(r.dateExpiration).toLocaleDateString('fr-FR') : '—'}</td>
                          <td style={{ padding: '7px 10px', color: '#5a6478' }}>{r.dateReponse ? new Date(r.dateReponse).toLocaleDateString('fr-FR') : '—'}</td>
                          <td style={{ padding: '7px 10px' }}><StatusBadge variant="rattachement" value={r.status} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </SectionCard>
            </div>
          )}

          {/* ── Finance & Contributions ── */}
          {activeTab === 'finance' && (() => {
            const prestations = MOCK_FIN_PRESTATIONS.filter(p => p.artisanId === artisan.id);
            const bulletins = MOCK_FIN_BULLETINS.filter(b => b.artisanId === artisan.id);
            const hasPrest = prestations.length > 0;
            const hasBull = bulletins.length > 0;

            // Determine type artisan (explicit → inferred)
            const typeArt: 'PRESTATAIRE' | 'SALARIE' | 'MIXTE' =
              artisan.typeArtisan
              ?? (hasPrest && hasBull ? 'MIXTE'
                 : hasBull ? 'SALARIE'
                 : hasPrest ? 'PRESTATAIRE'
                 : (artisan.situationType === 'RATTACHE' && artisan.proBusinessStructureId ? 'SALARIE' : 'PRESTATAIRE'));

            const typeCfg: Record<string, { label: string; bg: string; fg: string; icon: React.ElementType }> = {
              PRESTATAIRE: { label: 'Artisan prestataire / indépendant', bg: '#f0faf4', fg: '#1a5c38', icon: Briefcase },
              SALARIE: { label: 'Artisan salarié / rémunéré mensuellement', bg: '#dbeafe', fg: '#1e40af', icon: FileSpreadsheet },
              MIXTE: { label: 'Artisan mixte (prestations + salarié)', bg: '#fdf6ef', fg: '#7c4a2d', icon: Coins },
            };
            const TypeIcon = typeCfg[typeArt].icon;

            // KPI computations
            const prestTotal = prestations.reduce((s, p) => s + p.montantBrut, 0);
            const prestRetenues = prestations.reduce((s, p) => s + p.retenueTotal, 0);
            const prestNet = prestations.reduce((s, p) => s + p.netVerse, 0);

            const bullTotal = bulletins.reduce((s, b) => s + b.salaireBrut, 0);
            const bullRetenues = bulletins.reduce((s, b) => s + b.retenuesSalariales, 0);
            const bullCharges = bulletins.reduce((s, b) => s + b.chargesEmployeur, 0);
            const bullNet = bulletins.reduce((s, b) => s + b.netAPayer, 0);

            return (
              <div>
                {/* Type artisan banner */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 14px', backgroundColor: typeCfg[typeArt].bg, border: `1px solid ${typeCfg[typeArt].fg}30`, borderRadius: '6px', marginBottom: '14px' }}>
                  <TypeIcon size={18} style={{ color: typeCfg[typeArt].fg, flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '12px', fontWeight: 700, color: typeCfg[typeArt].fg, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{typeCfg[typeArt].label}</div>
                    <div style={{ fontSize: '11px', color: typeCfg[typeArt].fg, opacity: 0.8, marginTop: '2px' }}>
                      {typeArt === 'PRESTATAIRE' && 'Retenues appliquées sur chaque paiement de prestation.'}
                      {typeArt === 'SALARIE' && 'Retenues salariales + charges employeur calculées mensuellement.'}
                      {typeArt === 'MIXTE' && 'Double flux : prestations (prélèvements) + bulletins de paie (retenues mensuelles).'}
                    </div>
                  </div>
                </div>

                {/* KPI row */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginBottom: '14px' }}>
                  {[
                    { label: 'Flux brut cumulé', value: fmtFCFA(prestTotal + bullTotal), color: '#1e2329', icon: TrendingUp },
                    { label: 'Total retenues', value: fmtFCFA(prestRetenues + bullRetenues), color: '#c0392b', icon: TrendingDown },
                    { label: 'Charges employeur', value: fmtFCFA(bullCharges), color: '#d97706', icon: Coins },
                    { label: 'Net perçu artisan', value: fmtFCFA(prestNet + bullNet), color: '#1e6b40', icon: Wallet },
                  ].map(k => {
                    const Icon = k.icon;
                    return (
                      <div key={k.label} style={{ backgroundColor: '#fff', border: '1px solid #e0e3e8', borderRadius: '6px', padding: '10px 12px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                          <Icon size={12} style={{ color: k.color }} />
                          <span style={{ fontSize: '10px', color: '#5a6478', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{k.label}</span>
                        </div>
                        <div style={{ fontSize: '14px', fontWeight: 700, color: k.color }}>{k.value}</div>
                      </div>
                    );
                  })}
                </div>

                {/* Section Prestations */}
                {(typeArt === 'PRESTATAIRE' || typeArt === 'MIXTE') && (
                  <SectionCard title={`Historique des prestations (${prestations.length})`}>
                    {prestations.length === 0 ? (
                      <div style={{ padding: '18px', textAlign: 'center', color: '#8490a0', fontSize: '13px' }}>
                        Aucune prestation enregistrée
                      </div>
                    ) : (
                      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                        <thead>
                          <tr style={{ backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8' }}>
                            {['Référence', 'Date', 'Client', 'Description', 'Brut', 'Retenues', 'Net versé', 'Statut', ''].map(h => (
                              <th key={h} style={{ padding: '6px 10px', textAlign: 'left', fontWeight: 600, color: '#5a6478', fontSize: '11px', whiteSpace: 'nowrap' }}>{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {prestations.map((p, i) => {
                            const s = PREST_STATUT_COLORS[p.statutPaiement] || PREST_STATUT_COLORS.EN_ATTENTE_PAIEMENT;
                            return (
                              <tr key={p.id} style={{ borderBottom: i < prestations.length - 1 ? '1px solid #f0f2f5' : 'none' }}>
                                <td style={{ padding: '7px 10px', fontWeight: 600, color: '#1e2329', fontFamily: 'monospace' }}>{p.reference}</td>
                                <td style={{ padding: '7px 10px', color: '#5a6478' }}>{new Date(p.date).toLocaleDateString('fr-FR')}</td>
                                <td style={{ padding: '7px 10px', color: '#1e2329' }}>{p.clientNom || '—'}</td>
                                <td style={{ padding: '7px 10px', color: '#5a6478', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={p.description}>{p.description}</td>
                                <td style={{ padding: '7px 10px', fontWeight: 600, color: '#1e2329', textAlign: 'right' }}>{fmtFCFA(p.montantBrut)}</td>
                                <td style={{ padding: '7px 10px', color: '#c0392b', textAlign: 'right' }}>{p.retenueTotal > 0 ? '− ' + fmtFCFA(p.retenueTotal) : '—'}</td>
                                <td style={{ padding: '7px 10px', color: '#1e6b40', fontWeight: 600, textAlign: 'right' }}>{p.netVerse > 0 ? fmtFCFA(p.netVerse) : '—'}</td>
                                <td style={{ padding: '7px 10px' }}>
                                  <span style={{ display: 'inline-block', padding: '2px 8px', borderRadius: '10px', fontSize: '10px', fontWeight: 600, color: s.fg, backgroundColor: s.bg }}>{s.label}</span>
                                </td>
                                <td style={{ padding: '7px 10px' }}>
                                  <Link to={`/cotisations/prestation/${p.id}`} style={{ color: '#1e6b40', fontSize: '11px', fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '2px' }}>
                                    Détail <ExternalLink size={10} />
                                  </Link>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    )}

                    {/* Retenues détaillées (par organisme) — sur la dernière prestation */}
                    {prestations.length > 0 && prestations[0].lignesRetenue.length > 0 && (
                      <div style={{ marginTop: '14px', padding: '12px', backgroundColor: '#f7f8fa', borderRadius: '6px' }}>
                        <div style={{ fontSize: '11px', fontWeight: 700, color: '#8b5e3c', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
                          Détail des retenues — {prestations[0].reference}
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '8px' }}>
                          {prestations[0].lignesRetenue.map(l => (
                            <div key={l.id} style={{ padding: '8px 10px', backgroundColor: '#fff', borderLeft: `3px solid ${ORG_COLOR[l.organisme] || '#8490a0'}`, borderRadius: '3px' }}>
                              <div style={{ fontSize: '10px', color: '#5a6478', fontWeight: 600, textTransform: 'uppercase' }}>{l.organisme}</div>
                              <div style={{ fontSize: '11px', color: '#1e2329', marginTop: '2px' }}>{l.libelle}</div>
                              <div style={{ fontSize: '13px', fontWeight: 700, color: ORG_COLOR[l.organisme] || '#1e2329', marginTop: '4px' }}>{fmtFCFA(l.montant)}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </SectionCard>
                )}

                {/* Section Bulletins de paie */}
                {(typeArt === 'SALARIE' || typeArt === 'MIXTE') && (
                  <SectionCard title={`Historique des bulletins de paie (${bulletins.length})`}>
                    {bulletins.length === 0 ? (
                      <div style={{ padding: '18px', textAlign: 'center', color: '#8490a0', fontSize: '13px' }}>
                        Aucun bulletin de paie émis
                      </div>
                    ) : (
                      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                        <thead>
                          <tr style={{ backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8' }}>
                            {['Référence', 'Période', 'Structure', 'Brut', 'Ret. salariales', 'Charges empl.', 'Net payé', 'Statut', ''].map(h => (
                              <th key={h} style={{ padding: '6px 10px', textAlign: 'left', fontWeight: 600, color: '#5a6478', fontSize: '11px', whiteSpace: 'nowrap' }}>{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {bulletins.map((b, i) => {
                            const s = BULL_STATUT_COLORS[b.statut] || BULL_STATUT_COLORS.BROUILLON;
                            return (
                              <tr key={b.id} style={{ borderBottom: i < bulletins.length - 1 ? '1px solid #f0f2f5' : 'none' }}>
                                <td style={{ padding: '7px 10px', fontWeight: 600, color: '#1e2329', fontFamily: 'monospace' }}>{b.reference}</td>
                                <td style={{ padding: '7px 10px', color: '#1e2329', fontWeight: 600 }}>{fmtPeriode(b.periode)}</td>
                                <td style={{ padding: '7px 10px', color: '#5a6478' }}>{b.structureNom}</td>
                                <td style={{ padding: '7px 10px', fontWeight: 600, color: '#1e2329', textAlign: 'right' }}>{fmtFCFA(b.salaireBrut)}</td>
                                <td style={{ padding: '7px 10px', color: '#c0392b', textAlign: 'right' }}>− {fmtFCFA(b.retenuesSalariales)}</td>
                                <td style={{ padding: '7px 10px', color: '#d97706', textAlign: 'right' }}>+ {fmtFCFA(b.chargesEmployeur)}</td>
                                <td style={{ padding: '7px 10px', color: '#1e6b40', fontWeight: 700, textAlign: 'right' }}>{fmtFCFA(b.netAPayer)}</td>
                                <td style={{ padding: '7px 10px' }}>
                                  <span style={{ display: 'inline-block', padding: '2px 8px', borderRadius: '10px', fontSize: '10px', fontWeight: 600, color: s.fg, backgroundColor: s.bg }}>{s.label}</span>
                                </td>
                                <td style={{ padding: '7px 10px' }}>
                                  <Link to={`/cotisations/bulletin/${b.id}`} style={{ color: '#1e6b40', fontSize: '11px', fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '2px' }}>
                                    Détail <ExternalLink size={10} />
                                  </Link>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    )}
                  </SectionCard>
                )}

                {/* Historique cotisations (ancien système conservé) */}
                {artisanCotisations.length > 0 && (
                  <SectionCard title={`Cotisations annuelles (${artisanCotisations.length})`}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                      <thead>
                        <tr style={{ backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8' }}>
                          {['Période', 'Montant dû', 'Payé', 'Échéance', 'Statut'].map(h => (
                            <th key={h} style={{ padding: '6px 10px', textAlign: 'left', fontWeight: 600, color: '#5a6478', fontSize: '11px', whiteSpace: 'nowrap' }}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {artisanCotisations.map((c, i) => (
                          <tr key={c.id} style={{ borderBottom: i < artisanCotisations.length - 1 ? '1px solid #f0f2f5' : 'none' }}>
                            <td style={{ padding: '7px 10px', fontWeight: 600, color: '#1e2329' }}>{c.periode} <span style={{ color: '#8490a0', fontWeight: 400 }}>({c.annee})</span></td>
                            <td style={{ padding: '7px 10px', fontWeight: 600, color: '#1e2329' }}>{formatMoney(c.montant)}</td>
                            <td style={{ padding: '7px 10px', color: c.montantPaye ? '#1e6b40' : '#8490a0' }}>{c.montantPaye ? formatMoney(c.montantPaye) : '—'}</td>
                            <td style={{ padding: '7px 10px', color: c.status !== 'A_JOUR' && new Date(c.echeance) < new Date() ? '#c0392b' : '#5a6478' }}>
                              {new Date(c.echeance).toLocaleDateString('fr-FR')}
                            </td>
                            <td style={{ padding: '7px 10px' }}><StatusBadge variant="cotisation" value={c.status} /></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </SectionCard>
                )}
              </div>
            );
          })()}

          {/* ── Carte Artisan ── */}
          {activeTab === 'carte' && (
            <div style={{ maxWidth: '600px' }}>
              {artisanCarte ? (
                <>
                  {/* Card visual */}
                  <div style={{
                    background: 'linear-gradient(135deg, #0f2d1a 0%, #1e6b40 60%, #2d8653 100%)',
                    borderRadius: '12px', padding: '20px 24px', marginBottom: '16px',
                    color: '#fff', position: 'relative', overflow: 'hidden',
                  }}>
                    <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '120px', height: '120px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.05)' }} />
                    <div style={{ position: 'absolute', bottom: '-30px', left: '30%', width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.03)' }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                      <div>
                        <div style={{ fontSize: '9px', letterSpacing: '0.1em', color: '#52b87a', marginBottom: '4px' }}>PGMA — CARTE ARTISAN</div>
                        <div style={{ fontSize: '10px', color: '#9abfaa' }}>République de Côte d'Ivoire</div>
                      </div>
                      <StatusBadge variant="carte" value={artisanCarte.status} />
                    </div>
                    <div style={{ fontSize: '18px', fontWeight: 700, letterSpacing: '0.04em', marginBottom: '6px' }}>
                      {artisanCarte.numeroCarte || <span style={{ opacity: 0.5, fontStyle: 'italic' }}>En attente d'attribution</span>}
                    </div>
                    <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '4px' }}>{artisan.prenom.toUpperCase()} {artisan.nom.toUpperCase()}</div>
                    <div style={{ fontSize: '11px', color: '#9abfaa' }}>{artisan.metierPrincipal}</div>
                  </div>

                  <SectionCard title="Informations carte">
                    <Field label="N° de carte" value={artisanCarte.numeroCarte || '—'} mono />
                    <Field label="Statut" value={<StatusBadge variant="carte" value={artisanCarte.status} />} />
                    <Field label="Date de demande" value={new Date(artisanCarte.dateDemande).toLocaleDateString('fr-FR')} />
                    <Field label="Date d'émission" value={artisanCarte.dateEmission ? new Date(artisanCarte.dateEmission).toLocaleDateString('fr-FR') : '—'} />
                    <Field label="Date d'expiration" value={artisanCarte.dateExpiration ? new Date(artisanCarte.dateExpiration).toLocaleDateString('fr-FR') : '—'} />
                    <Field label="Lieu de retrait" value={artisanCarte.lieuRetrait || '—'} />
                  </SectionCard>

                  {/* Actions */}
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {artisanCarte.status === 'DEMANDEE' && (
                      <button style={{ padding: '7px 14px', fontSize: '12px', backgroundColor: '#fef3c7', border: '1px solid #fed7aa', borderRadius: '5px', cursor: 'pointer', color: '#92400e', fontWeight: 600 }}>
                        Envoyer en production
                      </button>
                    )}
                    {artisanCarte.status === 'EN_PRODUCTION' && (
                      <button style={{ padding: '7px 14px', fontSize: '12px', backgroundColor: '#f0faf4', border: '1px solid #a0d8b8', borderRadius: '5px', cursor: 'pointer', color: '#1e6b40', fontWeight: 600 }}>
                        Activer la carte
                      </button>
                    )}
                    {artisanCarte.status === 'ACTIVE' && (
                      <button style={{ padding: '7px 14px', fontSize: '12px', backgroundColor: '#fdecea', border: '1px solid #f5c6c2', borderRadius: '5px', cursor: 'pointer', color: '#c0392b', fontWeight: 600 }}>
                        Suspendre
                      </button>
                    )}
                  </div>
                </>
              ) : (
                <div style={{ backgroundColor: '#f7f8fa', border: '1px solid #e0e3e8', borderRadius: '6px', padding: '32px', textAlign: 'center' }}>
                  <CreditCard size={32} style={{ color: '#a8b0be', marginBottom: '12px' }} />
                  <div style={{ fontSize: '14px', fontWeight: 600, color: '#3d4554', marginBottom: '6px' }}>Aucune carte demandée</div>
                  <p style={{ fontSize: '12px', color: '#8490a0', marginBottom: '16px' }}>
                    L'artisan n'a pas encore effectué de demande de Carte Artisan.
                    {artisan.dossierStatus !== 'VALIDE' && <><br /><strong>Condition préalable :</strong> le dossier doit être validé.</>}
                  </p>
                  {artisan.dossierStatus === 'VALIDE' && (
                    <button style={{ padding: '7px 16px', fontSize: '12px', backgroundColor: '#1e6b40', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 600 }}>
                      Initier une demande
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {/* ── Écosystème Pro ── */}
          {activeTab === 'ecosysteme' && (
            <div style={{ maxWidth: '640px' }}>
              <SectionCard title="Mon Artisan Pro">
                <div style={{ marginBottom: '14px' }}>
                  <ProBadge status={artisan.proStatus} />
                </div>
                {[
                  { label: 'Compte Mon Artisan Pro', value: artisan.proStatus === 'ACTIF' ? 'Compte actif' : artisan.proStatus === 'INACTIF' ? 'Compte inactif' : 'Non inscrit' },
                  { label: 'Visibilité Mon Artisan', value: artisan.proStatus === 'ACTIF' && artisan.publicStatus === 'PUBLIE' ? 'Visible publiquement' : 'Non visible' },
                  { label: 'Cohérence des statuts', value: artisan.dossierStatus === 'VALIDE' && artisan.proStatus === 'ACTIF' ? '✓ Cohérent' : 'À vérifier' },
                ].map(f => (
                  <Field key={f.label} label={f.label} value={f.value} />
                ))}
              </SectionCard>

              {/* Entreprise artisanale liée */}
              {linkedEnterprise && (
                <SectionCard title="Entreprise artisanale liée" accent="#1e6b40">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '10px 0', borderBottom: '1px solid #f0f2f5', marginBottom: '8px' }}>
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 700, color: '#1e2329', marginBottom: '4px' }}>{linkedEnterprise.nom}</div>
                      <div style={{ fontSize: '11px', color: '#5a6478' }}>{linkedEnterprise.raisonSociale} · {linkedEnterprise.formeJuridique}</div>
                    </div>
                    <button
                      onClick={() => navigate(`/entreprises/${linkedEnterprise.id}`)}
                      style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '5px 10px', border: '1px solid #a0d8b8', borderRadius: '4px', backgroundColor: '#f0faf4', fontSize: '11px', cursor: 'pointer', color: '#1e6b40', fontWeight: 600, flexShrink: 0 }}
                    >
                      <ExternalLink size={10} /> Fiche entreprise
                    </button>
                  </div>
                  <Field label="Secteur" value={linkedEnterprise.secteurActivite} />
                  <Field label="Localisation" value={`${linkedEnterprise.commune}, ${linkedEnterprise.prefecture}`} />
                  <Field label="Statut entreprise" value={
                    <span style={{ fontSize: '11px', fontWeight: 600, color: linkedEnterprise.status === 'ACTIVE' ? '#1e6b40' : '#c0392b' }}>
                      {linkedEnterprise.status}
                    </span>
                  } />
                  <Field label="Artisans déclarés" value={`${linkedEnterprise.artisansRattaches} artisans`} />
                </SectionCard>
              )}

              <SectionCard title="Mon Artisan Pro Business">
                {linkedStructure ? (
                  <>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '10px 0', borderBottom: '1px solid #f0f2f5' }}>
                      <div>
                        <div style={{ fontSize: '13px', fontWeight: 700, color: '#1e2329', marginBottom: '4px' }}>{linkedStructure.nom}</div>
                        <div style={{ fontSize: '11px', color: '#8b5e3c' }}>{linkedStructure.sigle} · {linkedStructure.type.replace('_', ' ')}</div>
                      </div>
                      <StatusBadge variant="rattachement" value={linkedStructure.status === 'ACTIVE' ? 'ACCEPTE' : 'REFUSE'} />
                    </div>
                    {[
                      { label: 'Responsable', value: linkedStructure.responsable },
                      { label: 'Localisation', value: `${linkedStructure.prefecture} — ${linkedStructure.region}` },
                      { label: 'Membres', value: `${linkedStructure.membresCount} membres` },
                    ].map(f => (
                      <Field key={f.label} label={f.label} value={f.value} />
                    ))}
                  </>
                ) : (
                  <div style={{ textAlign: 'center', padding: '20px', backgroundColor: '#f7f8fa', borderRadius: '5px', color: '#8490a0', fontSize: '12px' }}>
                    <Building2 size={24} style={{ marginBottom: '8px', opacity: 0.4 }} />
                    <div>Cet artisan n'est pas rattaché à une structure Pro Business</div>
                    <div style={{ fontSize: '11px', marginTop: '4px' }}>L'artisan opère de manière indépendante</div>
                  </div>
                )}
              </SectionCard>

              <SectionCard title="Points d'extension écosystème">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {[
                    { label: 'Synchronisation PGMA → Mon Artisan', status: artisan.syncStatus, desc: 'Mise à jour des données vers la plateforme publique' },
                    { label: 'Cohérence cotisation ↔ accès Pro', status: artisan.proStatus === 'ACTIF' ? 'OK' : 'EN_ATTENTE', desc: 'L\'accès Pro est conditionné à une cotisation à jour' },
                    { label: 'Carte Artisan ↔ Adhésion Pro', status: artisanCarte?.status === 'ACTIVE' ? 'OK' : 'EN_ATTENTE', desc: 'La carte active renforce la crédibilité du profil Pro' },
                  ].map(item => (
                    <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '9px 12px', backgroundColor: '#f7f8fa', borderRadius: '5px', border: '1px solid #e0e3e8' }}>
                      <div>
                        <div style={{ fontSize: '12px', fontWeight: 500, color: '#1e2329' }}>{item.label}</div>
                        <div style={{ fontSize: '10px', color: '#8490a0', marginTop: '2px' }}>{item.desc}</div>
                      </div>
                      <StatusBadge variant="sync" value={item.status} />
                    </div>
                  ))}
                </div>
              </SectionCard>
            </div>
          )}

          {/* ── Historique ── */}
          {activeTab === 'historique' && (
            <div>
              <SectionCard title={`Journal d'audit — actions sur cet artisan (${artisanAudit.length})`}>
                {artisanAudit.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '24px', color: '#8490a0', fontSize: '12px' }}>
                    Aucune entrée d'audit spécifique à cet artisan
                  </div>
                ) : (
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                    <thead>
                      <tr style={{ backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8' }}>
                        {['Horodatage', 'Agent', 'Action', 'Détails', 'Niveau'].map(h => (
                          <th key={h} style={{ padding: '6px 10px', textAlign: 'left', fontWeight: 600, color: '#5a6478', fontSize: '11px' }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {artisanAudit.map((log, i) => {
                        const nc = {
                          INFO: { bg: '#f0faf4', text: '#1a5c38', border: '#a0d8b8', dot: '#2d8653' },
                          WARN: { bg: '#fff7ed', text: '#92400e', border: '#fed7aa', dot: '#f59e0b' },
                          CRITICAL: { bg: '#fdecea', text: '#9b1c1c', border: '#f5c6c2', dot: '#ef4444' },
                        }[log.niveau];
                        return (
                          <tr key={log.id} style={{ borderBottom: i < artisanAudit.length - 1 ? '1px solid #f0f2f5' : 'none' }}>
                            <td style={{ padding: '7px 10px', color: '#5a6478', fontFamily: 'monospace', fontSize: '11px', whiteSpace: 'nowrap' }}>
                              {new Date(log.timestamp).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}
                            </td>
                            <td style={{ padding: '7px 10px', fontWeight: 600, color: '#1e2329' }}>{log.userName}</td>
                            <td style={{ padding: '7px 10px', color: '#1e2329', fontWeight: 500, fontSize: '11px', whiteSpace: 'nowrap' }}>
                              {log.action.replace(/_/g, ' ')}
                            </td>
                            <td style={{ padding: '7px 10px', color: '#5a6478', maxWidth: '300px' }}>
                              <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: '11px' }} title={log.details}>
                                {log.details}
                              </div>
                            </td>
                            <td style={{ padding: '7px 10px' }}>
                              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', backgroundColor: nc.bg, color: nc.text, border: `1px solid ${nc.border}`, padding: '2px 7px', borderRadius: '4px', fontSize: '10px', fontWeight: 700 }}>
                                <span style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: nc.dot }} />
                                {log.niveau}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </SectionCard>

              {/* General history */}
              <SectionCard title="Chronologie générale">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {[
                    { date: artisan.dateCreation, label: 'Création du dossier en brouillon', agent: artisan.agentEnrolement, color: '#a8b0be', icon: FileText },
                    artisan.dateSoumission && { date: artisan.dateSoumission, label: 'Soumission pour validation', agent: artisan.agentEnrolement, color: '#3b82f6', icon: CheckCircle },
                    artisan.agentValidation && { date: artisan.dateMaj, label: 'Prise en charge par l\'agent de validation', agent: artisan.agentValidation, color: '#f59e0b', icon: Shield },
                    artisan.dossierStatus === 'VALIDE' && { date: artisan.dateMaj, label: 'Dossier validé', agent: artisan.agentValidation, color: '#1e6b40', icon: CheckCircle },
                    artisan.dossierStatus === 'REJETE' && { date: artisan.dateMaj, label: 'Dossier rejeté', agent: artisan.agentValidation, color: '#ef4444', icon: XCircle },
                    artisan.publicStatus === 'PUBLIE' && { date: artisan.dateMaj, label: 'Publication sur Mon Artisan', agent: artisan.agentValidation || artisan.agentEnrolement, color: '#2d8653', icon: Globe },
                  ].filter(Boolean).map((evt: any, i) => {
                    const Icon = evt.icon;
                    return (
                      <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                        <div style={{ width: '30px', height: '30px', borderRadius: '50%', backgroundColor: `${evt.color}20`, border: `2px solid ${evt.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <Icon size={13} style={{ color: evt.color }} />
                        </div>
                        <div>
                          <div style={{ fontSize: '12px', fontWeight: 600, color: '#1e2329' }}>{evt.label}</div>
                          <div style={{ fontSize: '11px', color: '#5a6478' }}>
                            {evt.agent && `Par ${evt.agent} · `}
                            {new Date(evt.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </SectionCard>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}