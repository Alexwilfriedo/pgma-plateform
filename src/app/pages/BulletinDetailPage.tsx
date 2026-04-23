import React from 'react';
import { useParams, useNavigate } from 'react-router';
import {
  ArrowLeft, User, Building2, Clock, FileText,
  CheckCircle, AlertTriangle, ExternalLink
} from 'lucide-react';

// ─── Types ───────────────────────────────────────────────────────────────────

interface LigneRetenue {
  id: string;
  organisme: string;
  libelle: string;
  taux: number;
  montant: number;
}

interface HistoriqueStatut {
  date: string;
  statut: string;
  agent: string;
}

interface Bulletin {
  id: string;
  reference: string;
  artisanId: string;
  artisanNom: string;
  artisanMetier: string;
  artisanTelephone: string;
  structureId: string;
  structureNom: string;
  structureTelephone: string;
  periode: string;
  salaireBrut: number;
  lignesRetenueSalariale: LigneRetenue[];
  retenuesSalariales: number;
  lignesChargeEmployeur: LigneRetenue[];
  chargesEmployeur: number;
  netAPayer: number;
  totalAReversement: number;
  statut: string;
  dateCreation: string;
  dateValidation?: string;
  datePaiement?: string;
  historiqueStatuts: HistoriqueStatut[];
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const MOCK_BULLETINS: Bulletin[] = [
  { id: 'bull-001', reference: 'BULL-2025-03-001', artisanId: 'art-007', artisanNom: 'Yao Pierre-Marie', artisanMetier: 'Électricien', artisanTelephone: '+225 07 89 01 23', structureId: 'str-001', structureNom: "Chambre des Métiers d'Abidjan", structureTelephone: '+225 27 20 21 22 23', periode: '2025-03', salaireBrut: 185000, lignesRetenueSalariale: [{id:'rs-001-1',organisme:'CNPS',libelle:'CNPS salarial',taux:6.3,montant:11655},{id:'rs-001-2',organisme:'CMU',libelle:'AMU salarial',taux:3,montant:5550},{id:'rs-001-3',organisme:'DGI',libelle:'ITS (impôt sur traitement et salaire)',taux:7.5,montant:13875},{id:'rs-001-4',organisme:'FONDS_PREVOYANCE',libelle:'Fonds de prévoyance salarial',taux:0.4,montant:740}], retenuesSalariales: 31820, lignesChargeEmployeur: [{id:'re-001-1',organisme:'CNPS',libelle:'CNPS patronal',taux:16,montant:29600},{id:'re-001-2',organisme:'CMU',libelle:'AMU patronal',taux:5,montant:9250},{id:'re-001-3',organisme:'FONDS_PREVOYANCE',libelle:'Fonds de prévoyance patronal',taux:2.4,montant:4440}], chargesEmployeur: 43290, netAPayer: 153180, totalAReversement: 75110, statut: 'VALIDE', dateCreation: '2025-04-01', dateValidation: '2025-04-03', datePaiement: '2025-04-05', historiqueStatuts: [{date:'2025-04-01',statut:'BROUILLON',agent:'Système'},{date:'2025-04-02',statut:'CALCULE',agent:'Système'},{date:'2025-04-03',statut:'VALIDE',agent:'Superviseur - Kra A.'},{date:'2025-04-05',statut:'PAYE',agent:'Agent Financier - Bamba K.'}] },
  { id: 'bull-002', reference: 'BULL-2025-03-002', artisanId: 'art-008', artisanNom: 'Coulibaly Mariam', artisanMetier: 'Couturière', artisanTelephone: '+225 05 45 67 89', structureId: 'str-001', structureNom: "Chambre des Métiers d'Abidjan", structureTelephone: '+225 27 20 21 22 23', periode: '2025-03', salaireBrut: 145000, lignesRetenueSalariale: [{id:'rs-002-1',organisme:'CNPS',libelle:'CNPS salarial',taux:6.3,montant:9135},{id:'rs-002-2',organisme:'CMU',libelle:'AMU salarial',taux:3,montant:4350},{id:'rs-002-3',organisme:'DGI',libelle:'ITS',taux:7.5,montant:10875},{id:'rs-002-4',organisme:'FONDS_PREVOYANCE',libelle:'Fonds de prévoyance salarial',taux:0.4,montant:580}], retenuesSalariales: 24940, lignesChargeEmployeur: [{id:'re-002-1',organisme:'CNPS',libelle:'CNPS patronal',taux:16,montant:23200},{id:'re-002-2',organisme:'CMU',libelle:'AMU patronal',taux:5,montant:7250},{id:'re-002-3',organisme:'FONDS_PREVOYANCE',libelle:'Fonds de prévoyance patronal',taux:2.4,montant:3480}], chargesEmployeur: 33930, netAPayer: 120060, totalAReversement: 58870, statut: 'PAYE', dateCreation: '2025-04-01', dateValidation: '2025-04-03', datePaiement: '2025-04-05', historiqueStatuts: [{date:'2025-04-01',statut:'BROUILLON',agent:'Système'},{date:'2025-04-02',statut:'CALCULE',agent:'Système'},{date:'2025-04-03',statut:'VALIDE',agent:'Superviseur - Kra A.'},{date:'2025-04-05',statut:'PAYE',agent:'Agent Financier - Bamba K.'}] },
  { id: 'bull-003', reference: 'BULL-2025-04-001', artisanId: 'art-007', artisanNom: 'Yao Pierre-Marie', artisanMetier: 'Électricien', artisanTelephone: '+225 07 89 01 23', structureId: 'str-001', structureNom: "Chambre des Métiers d'Abidjan", structureTelephone: '+225 27 20 21 22 23', periode: '2025-04', salaireBrut: 185000, lignesRetenueSalariale: [{id:'rs-003-1',organisme:'CNPS',libelle:'CNPS salarial',taux:6.3,montant:11655},{id:'rs-003-2',organisme:'CMU',libelle:'AMU salarial',taux:3,montant:5550},{id:'rs-003-3',organisme:'DGI',libelle:'ITS',taux:7.5,montant:13875},{id:'rs-003-4',organisme:'FONDS_PREVOYANCE',libelle:'Fonds de prévoyance salarial',taux:0.4,montant:740}], retenuesSalariales: 31820, lignesChargeEmployeur: [{id:'re-003-1',organisme:'CNPS',libelle:'CNPS patronal',taux:16,montant:29600},{id:'re-003-2',organisme:'CMU',libelle:'AMU patronal',taux:5,montant:9250},{id:'re-003-3',organisme:'FONDS_PREVOYANCE',libelle:'Fonds de prévoyance patronal',taux:2.4,montant:4440}], chargesEmployeur: 43290, netAPayer: 153180, totalAReversement: 75110, statut: 'CALCULE', dateCreation: '2025-04-30', historiqueStatuts: [{date:'2025-04-30',statut:'BROUILLON',agent:'Système'},{date:'2025-04-30',statut:'CALCULE',agent:'Système'}] },
  { id: 'bull-004', reference: 'BULL-2025-04-002', artisanId: 'art-008', artisanNom: 'Coulibaly Mariam', artisanMetier: 'Couturière', artisanTelephone: '+225 05 45 67 89', structureId: 'str-001', structureNom: "Chambre des Métiers d'Abidjan", structureTelephone: '+225 27 20 21 22 23', periode: '2025-04', salaireBrut: 145000, lignesRetenueSalariale: [{id:'rs-004-1',organisme:'CNPS',libelle:'CNPS salarial',taux:6.3,montant:9135},{id:'rs-004-2',organisme:'CMU',libelle:'AMU salarial',taux:3,montant:4350},{id:'rs-004-3',organisme:'DGI',libelle:'ITS',taux:7.5,montant:10875},{id:'rs-004-4',organisme:'FONDS_PREVOYANCE',libelle:'Fonds de prévoyance salarial',taux:0.4,montant:580}], retenuesSalariales: 24940, lignesChargeEmployeur: [{id:'re-004-1',organisme:'CNPS',libelle:'CNPS patronal',taux:16,montant:23200},{id:'re-004-2',organisme:'CMU',libelle:'AMU patronal',taux:5,montant:7250},{id:'re-004-3',organisme:'FONDS_PREVOYANCE',libelle:'Fonds de prévoyance patronal',taux:2.4,montant:3480}], chargesEmployeur: 33930, netAPayer: 120060, totalAReversement: 58870, statut: 'EN_ANOMALIE', dateCreation: '2025-04-30', historiqueStatuts: [{date:'2025-04-30',statut:'BROUILLON',agent:'Système'},{date:'2025-04-30',statut:'CALCULE',agent:'Système'},{date:'2025-04-30',statut:'EN_ANOMALIE',agent:'Système – écart détecté'}] },
];

// ─── Style Constants ──────────────────────────────────────────────────────────

const CARD: React.CSSProperties = { backgroundColor: '#fff', border: '1px solid #e0e3e8', borderRadius: 8, padding: '20px 24px', marginBottom: 16 };
const TH: React.CSSProperties = { padding: '9px 12px', fontSize: 11, fontWeight: 600, color: '#5a6478', textTransform: 'uppercase' as const, letterSpacing: '0.06em', backgroundColor: '#f7f8fa', borderBottom: '2px solid #e0e3e8', textAlign: 'left' as const };
const TD: React.CSSProperties = { padding: '10px 12px', fontSize: 13, color: '#1e2329', borderBottom: '1px solid #f0f0f0' };

// ─── Helpers ──────────────────────────────────────────────────────────────────

const fm = (n: number) => n.toLocaleString('fr-CI') + ' FCFA';
const fd = (d: string) => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

function formatPeriode(periode: string): string {
  const [year, month] = periode.split('-');
  const date = new Date(parseInt(year), parseInt(month) - 1, 1);
  return date.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
}

const STATUT_BULLETIN_COLORS: Record<string, { bg: string; color: string; label: string }> = {
  BROUILLON:          { bg: '#f7f8fa', color: '#5a6478', label: 'Brouillon' },
  CALCULE:            { bg: '#fef3c7', color: '#d97706', label: 'Calculé' },
  VALIDE:             { bg: '#dbeafe', color: '#2563eb', label: 'Validé' },
  PAYE:               { bg: '#f0faf4', color: '#1e6b40', label: 'Payé' },
  PARTIELLEMENT_PAYE: { bg: '#fef3c7', color: '#d97706', label: 'Part. payé' },
  EN_ANOMALIE:        { bg: '#fdecea', color: '#c0392b', label: 'En anomalie' },
};

const ORGANISME_COLORS: Record<string, { bg: string; color: string }> = {
  CNPS:             { bg: '#e8f5ee', color: '#1a5c38' },
  CMU:              { bg: '#dbeafe', color: '#2563eb' },
  DGI:              { bg: '#fef3c7', color: '#d97706' },
  FONDS_PREVOYANCE: { bg: '#f5ede8', color: '#7c4a2d' },
  PGMA:             { bg: '#e8f5ee', color: '#1e6b40' },
};

function StatusPill({ bg, color, label }: { bg: string; color: string; label: string }) {
  return (
    <span style={{ display: 'inline-block', backgroundColor: bg, color, borderRadius: 4, padding: '3px 9px', fontSize: 11, fontWeight: 600, letterSpacing: '0.04em' }}>
      {label}
    </span>
  );
}

function OrganismeBadge({ organisme }: { organisme: string }) {
  const c = ORGANISME_COLORS[organisme] ?? { bg: '#f0f2f5', color: '#5a6478' };
  return (
    <span style={{ display: 'inline-block', backgroundColor: c.bg, color: c.color, borderRadius: 4, padding: '2px 8px', fontSize: 11, fontWeight: 700 }}>
      {organisme}
    </span>
  );
}

function SectionTitle({ children, accent = '#8b5e3c' }: { children: React.ReactNode; accent?: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
      <div style={{ width: 3, height: 16, backgroundColor: accent, borderRadius: 2, flexShrink: 0 }} />
      <span style={{ fontSize: 12, fontWeight: 700, color: '#1e2329', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
        {children}
      </span>
    </div>
  );
}

// Table section header with accent background
function TableSectionHeader({ label, color, bg }: { label: string; color: string; bg: string }) {
  return (
    <tr>
      <td
        colSpan={4}
        style={{ padding: '7px 12px', fontSize: 11, fontWeight: 700, color, backgroundColor: bg, textTransform: 'uppercase', letterSpacing: '0.07em', borderBottom: `1px solid ${color}30` }}
      >
        {label}
      </td>
    </tr>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function BulletinDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const bulletin = MOCK_BULLETINS.find(b => b.id === id);

  if (!bulletin) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#f4f5f7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 12 }}>
        <FileText size={40} color="#d0d4dc" />
        <div style={{ fontSize: 15, fontWeight: 600, color: '#5a6478' }}>Bulletin introuvable</div>
        <button
          onClick={() => navigate('/cotisations')}
          style={{ color: '#1e6b40', border: 'none', background: 'none', cursor: 'pointer', fontSize: 13, textDecoration: 'underline' }}
        >
          ← Retour aux prélèvements
        </button>
      </div>
    );
  }

  const statutInfo = STATUT_BULLETIN_COLORS[bulletin.statut] ?? { bg: '#f7f8fa', color: '#5a6478', label: bulletin.statut };
  const coutTotalEmployeur = bulletin.salaireBrut + bulletin.chargesEmployeur;
  const periodeLabel = formatPeriode(bulletin.periode);

  // Compute per-organisme totals from both retenues salariales + charges employeur
  const allLignes = [...bulletin.lignesRetenueSalariale, ...bulletin.lignesChargeEmployeur];
  const repartitionOrganismes = allLignes.reduce<Record<string, number>>((acc, l) => {
    acc[l.organisme] = (acc[l.organisme] ?? 0) + l.montant;
    return acc;
  }, {});
  const repartitionEntries = Object.entries(repartitionOrganismes).sort((a, b) => b[1] - a[1]);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f4f5f7', fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif" }}>
      {/* ── Page Header ── */}
      <div style={{ backgroundColor: '#fff', borderBottom: '1px solid #e0e3e8', padding: '0 32px' }}>
        <div style={{ padding: '10px 0 0' }}>
          <button
            onClick={() => navigate('/cotisations')}
            style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', cursor: 'pointer', color: '#5a6478', fontSize: 12, padding: 0 }}
          >
            <ArrowLeft size={14} />
            Prélèvements &amp; Reversements
          </button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0 14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: '#fdf6ef', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FileText size={18} color="#8b5e3c" />
            </div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#1e2329', letterSpacing: '-0.01em' }}>
                Bulletin de Paie <span style={{ color: '#5a6478', fontWeight: 400 }}>–</span> {bulletin.reference}
              </div>
              <div style={{ fontSize: 12, color: '#5a6478', marginTop: 2, textTransform: 'capitalize' }}>
                Période : {periodeLabel}
              </div>
            </div>
          </div>
          <StatusPill {...statutInfo} />
        </div>
      </div>

      {/* ── Body ── */}
      <div style={{ padding: '24px 32px', display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20, maxWidth: 1400, margin: '0 auto', alignItems: 'start' }}>

        {/* ═══ Left — Payslip body ═══ */}
        <div>
          {/* Employer / Employee info */}
          <div style={{ ...CARD, padding: 0, overflow: 'hidden' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderBottom: '1px solid #e0e3e8' }}>
              {/* Employer */}
              <div style={{ padding: '16px 20px', borderRight: '1px solid #e0e3e8' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <Building2 size={14} color="#8b5e3c" />
                  <span style={{ fontSize: 10, fontWeight: 700, color: '#8b5e3c', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Employeur</span>
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#1e2329', marginBottom: 3 }}>{bulletin.structureNom}</div>
                <div style={{ fontSize: 12, color: '#5a6478' }}>{bulletin.structureTelephone}</div>
              </div>
              {/* Employee */}
              <div style={{ padding: '16px 20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <User size={14} color="#1e6b40" />
                  <span style={{ fontSize: 10, fontWeight: 700, color: '#1e6b40', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Employé</span>
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#1e2329', marginBottom: 3 }}>{bulletin.artisanNom}</div>
                <div style={{ fontSize: 12, color: '#5a6478' }}>{bulletin.artisanMetier} · {bulletin.artisanTelephone}</div>
              </div>
            </div>
            {/* Period ribbon */}
            <div style={{ padding: '8px 20px', backgroundColor: '#f7f8fa', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 11, color: '#5a6478' }}>Bulletin de paie – Période de <strong style={{ color: '#1e2329', textTransform: 'capitalize' }}>{periodeLabel}</strong></span>
              <button
                onClick={() => navigate(`/artisans/${bulletin.artisanId}`)}
                style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: '#1e6b40', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}
              >
                <ExternalLink size={11} />
                Fiche artisan
              </button>
            </div>
          </div>

          {/* Central payslip table */}
          <div style={{ ...CARD, padding: 0, overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <colgroup>
                <col style={{ width: '44%' }} />
                <col style={{ width: '22%' }} />
                <col style={{ width: '12%' }} />
                <col style={{ width: '22%' }} />
              </colgroup>
              <thead>
                <tr>
                  <th style={TH}>Libellé</th>
                  <th style={{ ...TH, textAlign: 'right' as const }}>Base</th>
                  <th style={{ ...TH, textAlign: 'right' as const }}>Taux</th>
                  <th style={{ ...TH, textAlign: 'right' as const }}>Montant</th>
                </tr>
              </thead>
              <tbody>
                {/* Section 1 — RÉMUNÉRATION BRUTE */}
                <TableSectionHeader label="Rémunération brute" color="#1a5c38" bg="#f0faf4" />
                <tr>
                  <td style={TD}>Salaire de base</td>
                  <td style={{ ...TD, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{fm(bulletin.salaireBrut)}</td>
                  <td style={{ ...TD, textAlign: 'right', color: '#aab0bc' }}>—</td>
                  <td style={{ ...TD, textAlign: 'right', fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{fm(bulletin.salaireBrut)}</td>
                </tr>

                {/* Section 2 — RETENUES SALARIALES */}
                <TableSectionHeader label="Retenues salariales" color="#c0392b" bg="#fdecea" />
                {bulletin.lignesRetenueSalariale.map((l) => (
                  <tr key={l.id}>
                    <td style={TD}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <OrganismeBadge organisme={l.organisme} />
                        <span style={{ color: '#5a6478' }}>{l.libelle}</span>
                      </div>
                    </td>
                    <td style={{ ...TD, textAlign: 'right', color: '#8a91a0', fontVariantNumeric: 'tabular-nums' }}>{fm(bulletin.salaireBrut)}</td>
                    <td style={{ ...TD, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{l.taux.toFixed(1)} %</td>
                    <td style={{ ...TD, textAlign: 'right', color: '#c0392b', fontVariantNumeric: 'tabular-nums' }}>− {fm(l.montant)}</td>
                  </tr>
                ))}
                {/* Total retenues salariales */}
                <tr style={{ backgroundColor: '#fdecea' }}>
                  <td style={{ ...TD, fontWeight: 700, color: '#c0392b', borderBottom: '2px solid #c0392b30' }} colSpan={3}>
                    Total retenues salariales
                  </td>
                  <td style={{ ...TD, textAlign: 'right', fontWeight: 700, color: '#c0392b', fontSize: 13, borderBottom: '2px solid #c0392b30', fontVariantNumeric: 'tabular-nums' }}>
                    − {fm(bulletin.retenuesSalariales)}
                  </td>
                </tr>

                {/* Section 3 — NET À PAYER */}
                <tr style={{ backgroundColor: '#f0faf4' }}>
                  <td
                    style={{ padding: '14px 12px', fontSize: 14, fontWeight: 800, color: '#1e6b40', borderBottom: '2px solid #b7e4c7', letterSpacing: '-0.01em' }}
                    colSpan={3}
                  >
                    Net à payer à l'artisan
                  </td>
                  <td style={{ padding: '14px 12px', textAlign: 'right', fontSize: 16, fontWeight: 800, color: '#1e6b40', borderBottom: '2px solid #b7e4c7', fontVariantNumeric: 'tabular-nums' }}>
                    {fm(bulletin.netAPayer)}
                  </td>
                </tr>

                {/* Section 4 — CHARGES EMPLOYEUR */}
                <TableSectionHeader label="Charges employeur (non déduites du net)" color="#d97706" bg="#fffbeb" />
                {bulletin.lignesChargeEmployeur.map((l) => (
                  <tr key={l.id}>
                    <td style={TD}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <OrganismeBadge organisme={l.organisme} />
                        <span style={{ color: '#5a6478' }}>{l.libelle}</span>
                      </div>
                    </td>
                    <td style={{ ...TD, textAlign: 'right', color: '#8a91a0', fontVariantNumeric: 'tabular-nums' }}>{fm(bulletin.salaireBrut)}</td>
                    <td style={{ ...TD, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{l.taux.toFixed(1)} %</td>
                    <td style={{ ...TD, textAlign: 'right', color: '#d97706', fontVariantNumeric: 'tabular-nums' }}>{fm(l.montant)}</td>
                  </tr>
                ))}
                {/* Total charges employeur */}
                <tr style={{ backgroundColor: '#fffbeb' }}>
                  <td style={{ ...TD, fontWeight: 700, color: '#d97706', borderBottom: 'none' }} colSpan={3}>
                    Total charges employeur
                  </td>
                  <td style={{ ...TD, textAlign: 'right', fontWeight: 700, color: '#d97706', fontSize: 13, borderBottom: 'none', fontVariantNumeric: 'tabular-nums' }}>
                    {fm(bulletin.chargesEmployeur)}
                  </td>
                </tr>
              </tbody>
            </table>

            {/* Summary footer */}
            <div style={{ borderTop: '2px solid #e0e3e8', padding: '14px 20px', backgroundColor: '#f7f8fa', display: 'flex', justifyContent: 'flex-end', gap: 40 }}>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 11, color: '#5a6478', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 3 }}>Coût total employeur</div>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#1e2329', fontVariantNumeric: 'tabular-nums' }}>{fm(coutTotalEmployeur)}</div>
                <div style={{ fontSize: 11, color: '#8a91a0' }}>({fm(bulletin.salaireBrut)} + {fm(bulletin.chargesEmployeur)})</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 11, color: '#5a6478', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 3 }}>Total à reverser aux organismes</div>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#7c4a2d', fontVariantNumeric: 'tabular-nums' }}>{fm(bulletin.totalAReversement)}</div>
                <div style={{ fontSize: 11, color: '#8a91a0' }}>({fm(bulletin.retenuesSalariales)} + {fm(bulletin.chargesEmployeur)})</div>
              </div>
            </div>
          </div>

          {/* Anomaly warning */}
          {bulletin.statut === 'EN_ANOMALIE' && (
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '12px 16px', backgroundColor: '#fdecea', borderRadius: 8, border: '1px solid #f5c6c6', marginBottom: 16 }}>
              <AlertTriangle size={16} color="#c0392b" style={{ flexShrink: 0, marginTop: 1 }} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#c0392b' }}>Anomalie détectée sur ce bulletin</div>
                <div style={{ fontSize: 12, color: '#7b2d2d', marginTop: 2 }}>Ce bulletin présente un écart nécessitant une vérification avant validation ou paiement.</div>
              </div>
            </div>
          )}

          {/* Validation badge */}
          {(bulletin.statut === 'VALIDE' || bulletin.statut === 'PAYE') && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', backgroundColor: '#f0faf4', borderRadius: 8, border: '1px solid #b7e4c7', marginBottom: 16 }}>
              <CheckCircle size={16} color="#1e6b40" />
              <span style={{ fontSize: 13, color: '#1a5c38', fontWeight: 600 }}>
                {bulletin.statut === 'PAYE' ? `Bulletin payé le ${bulletin.datePaiement ? fd(bulletin.datePaiement) : '—'}.` : `Bulletin validé le ${bulletin.dateValidation ? fd(bulletin.dateValidation) : '—'}.`}
              </span>
            </div>
          )}
        </div>

        {/* ═══ Right Sidebar ═══ */}
        <div>
          {/* Informations bulletin */}
          <div style={CARD}>
            <SectionTitle accent="#8b5e3c">Informations bulletin</SectionTitle>
            {[
              { label: 'Référence', value: bulletin.reference },
              { label: 'Période', value: <span style={{ textTransform: 'capitalize' }}>{periodeLabel}</span> },
              { label: 'Date création', value: fd(bulletin.dateCreation) },
              ...(bulletin.dateValidation ? [{ label: 'Date validation', value: fd(bulletin.dateValidation) }] : []),
              ...(bulletin.datePaiement ? [{ label: 'Date paiement', value: fd(bulletin.datePaiement) }] : []),
              { label: 'Statut', value: <StatusPill {...statutInfo} /> },
            ].map((row, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderBottom: '1px solid #f0f2f5' }}>
                <span style={{ fontSize: 12, color: '#5a6478' }}>{row.label}</span>
                <span style={{ fontSize: 12, fontWeight: 500, color: '#1e2329', textAlign: 'right' }}>{row.value}</span>
              </div>
            ))}
          </div>

          {/* Répartition des reversements */}
          <div style={CARD}>
            <SectionTitle accent="#7c4a2d">Répartition des reversements</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {repartitionEntries.map(([organisme, montant]) => {
                const pct = bulletin.totalAReversement > 0 ? (montant / bulletin.totalAReversement) * 100 : 0;
                const c = ORGANISME_COLORS[organisme] ?? { bg: '#f0f2f5', color: '#5a6478' };
                return (
                  <div key={organisme}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                      <OrganismeBadge organisme={organisme} />
                      <span style={{ fontSize: 12, fontWeight: 600, color: '#1e2329', fontVariantNumeric: 'tabular-nums' }}>{fm(montant)}</span>
                    </div>
                    <div style={{ height: 5, backgroundColor: '#f0f0f0', borderRadius: 3, overflow: 'hidden' }}>
                      <div style={{ width: `${pct}%`, height: '100%', backgroundColor: c.color, borderRadius: 3 }} />
                    </div>
                  </div>
                );
              })}
              <div style={{ paddingTop: 8, borderTop: '1px solid #f0f0f0', display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 11, color: '#5a6478', fontWeight: 600 }}>Total</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#7c4a2d', fontVariantNumeric: 'tabular-nums' }}>{fm(bulletin.totalAReversement)}</span>
              </div>
            </div>
          </div>

          {/* Historique du bulletin */}
          <div style={CARD}>
            <SectionTitle accent="#5a6478">Historique du bulletin</SectionTitle>
            <div style={{ position: 'relative', paddingLeft: 20 }}>
              <div style={{ position: 'absolute', left: 6, top: 8, bottom: 8, width: 1, backgroundColor: '#e0e3e8' }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                {bulletin.historiqueStatuts.map((h, idx) => {
                  const sp = STATUT_BULLETIN_COLORS[h.statut] ?? { bg: '#f7f8fa', color: '#5a6478', label: h.statut };
                  const isLast = idx === bulletin.historiqueStatuts.length - 1;
                  return (
                    <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, paddingBottom: isLast ? 0 : 16 }}>
                      <div style={{ width: 13, height: 13, borderRadius: '50%', backgroundColor: isLast ? sp.color : '#c8cdd8', border: `2px solid ${isLast ? sp.color : '#c8cdd8'}`, flexShrink: 0, position: 'relative', zIndex: 1, marginLeft: -7 }} />
                      <div style={{ flex: 1, marginTop: -2 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                          <StatusPill bg={sp.bg} color={sp.color} label={sp.label} />
                        </div>
                        <div style={{ fontSize: 11, color: '#8a91a0' }}>
                          <Clock size={10} style={{ marginRight: 4, verticalAlign: 'middle' }} />
                          {fd(h.date)} · {h.agent}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BulletinDetailPage;
