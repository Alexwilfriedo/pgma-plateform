import React from 'react';
import { useParams, useNavigate } from 'react-router';
import {
  ArrowLeft, User, FileText, Clock, CheckCircle,
  AlertTriangle, ExternalLink, BarChart2, Hash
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

interface Prestation {
  id: string;
  reference: string;
  artisanId: string;
  artisanNom: string;
  artisanMetier: string;
  artisanTelephone: string;
  clientNom: string;
  description: string;
  date: string;
  montantBrut: number;
  lignesRetenue: LigneRetenue[];
  retenueTotal: number;
  netVerse: number;
  statutPaiement: string;
  ventilationStatus: string;
  dateCreation: string;
  dateModification?: string;
  historiqueStatuts: HistoriqueStatut[];
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const MOCK_PRESTATIONS: Prestation[] = [
  { id: 'prest-001', reference: 'PREST-2025-0041', artisanId: 'art-001', artisanNom: 'Kouassi Jean-Baptiste', artisanMetier: 'Menuisier', artisanTelephone: '+225 07 12 34 56', clientNom: 'Entreprise BTP Abidjan', description: 'Travaux de menuiserie – pose de portes et fenêtres', date: '2025-03-15', montantBrut: 485000, lignesRetenue: [{id:'lr-001-1',organisme:'CNPS',libelle:'Cotisation CNPS (3.6%)',taux:3.6,montant:17460},{id:'lr-001-2',organisme:'CMU',libelle:'Contribution CMU (1.5%)',taux:1.5,montant:7275},{id:'lr-001-3',organisme:'DGI',libelle:'Retenue ITS (5%)',taux:5,montant:24250},{id:'lr-001-4',organisme:'FONDS_PREVOYANCE',libelle:'Fonds de prévoyance (0.5%)',taux:0.5,montant:2425},{id:'lr-001-5',organisme:'PGMA',libelle:'Frais plateforme (1.4%)',taux:1.4,montant:6790}], retenueTotal: 58200, netVerse: 426800, statutPaiement: 'VENTILE', ventilationStatus: 'VALIDEE', dateCreation: '2025-03-15', dateModification: '2025-03-18', historiqueStatuts: [{date:'2025-03-15',statut:'EN_ATTENTE_PAIEMENT',agent:'Système'},{date:'2025-03-16',statut:'PAYE',agent:'Agent Financier - Kra A.'},{date:'2025-03-17',statut:'RAPPROCHE',agent:'Agent Financier - Kra A.'},{date:'2025-03-18',statut:'VENTILE',agent:'Système'}] },
  { id: 'prest-002', reference: 'PREST-2025-0038', artisanId: 'art-002', artisanNom: 'Traoré Aminata', artisanMetier: 'Couturière', artisanTelephone: '+225 05 67 89 10', clientNom: 'Résidence Les Cocotiers', description: 'Couture et confection – uniformes professionnels (x45)', date: '2025-03-10', montantBrut: 270000, lignesRetenue: [{id:'lr-002-1',organisme:'CNPS',libelle:'Cotisation CNPS (3.6%)',taux:3.6,montant:9720},{id:'lr-002-2',organisme:'CMU',libelle:'Contribution CMU (1.5%)',taux:1.5,montant:4050},{id:'lr-002-3',organisme:'DGI',libelle:'Retenue ITS (5%)',taux:5,montant:13500},{id:'lr-002-4',organisme:'FONDS_PREVOYANCE',libelle:'Fonds de prévoyance (0.5%)',taux:0.5,montant:1350},{id:'lr-002-5',organisme:'PGMA',libelle:'Frais plateforme (1.4%)',taux:1.4,montant:3780}], retenueTotal: 32400, netVerse: 237600, statutPaiement: 'RAPPROCHE', ventilationStatus: 'VALIDEE', dateCreation: '2025-03-10', historiqueStatuts: [{date:'2025-03-10',statut:'EN_ATTENTE_PAIEMENT',agent:'Système'},{date:'2025-03-11',statut:'PAYE',agent:'Agent Financier - Kra A.'},{date:'2025-03-12',statut:'RAPPROCHE',agent:'Agent Financier - Kra A.'}] },
  { id: 'prest-004', reference: 'PREST-2025-0055', artisanId: 'art-004', artisanNom: "N'Guessan Koffi", artisanMetier: 'Plombier', artisanTelephone: '+225 01 23 45 67', clientNom: 'Particulier', description: 'Plomberie – installation sanitaire complète villa', date: '2025-04-08', montantBrut: 195000, lignesRetenue: [], retenueTotal: 0, netVerse: 0, statutPaiement: 'EN_ATTENTE_PAIEMENT', ventilationStatus: 'NON_CALCULEE', dateCreation: '2025-04-08', historiqueStatuts: [{date:'2025-04-08',statut:'EN_ATTENTE_PAIEMENT',agent:'Système'}] },
];

// ─── Style Constants ──────────────────────────────────────────────────────────

const CARD: React.CSSProperties = { backgroundColor: '#fff', border: '1px solid #e0e3e8', borderRadius: 8, padding: '20px 24px', marginBottom: 16 };
const TH: React.CSSProperties = { padding: '9px 12px', fontSize: 11, fontWeight: 600, color: '#5a6478', textTransform: 'uppercase' as const, letterSpacing: '0.06em', backgroundColor: '#f7f8fa', borderBottom: '2px solid #e0e3e8', textAlign: 'left' as const };
const TD: React.CSSProperties = { padding: '10px 12px', fontSize: 13, color: '#1e2329', borderBottom: '1px solid #f0f0f0' };

// ─── Helpers ──────────────────────────────────────────────────────────────────

const fm = (n: number) => n.toLocaleString('fr-CI') + ' FCFA';
const fd = (d: string) => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

const ORGANISME_COLORS: Record<string, { bg: string; color: string }> = {
  CNPS:            { bg: '#e8f5ee', color: '#1a5c38' },
  CMU:             { bg: '#dbeafe', color: '#2563eb' },
  DGI:             { bg: '#fef3c7', color: '#d97706' },
  FONDS_PREVOYANCE:{ bg: '#f5ede8', color: '#7c4a2d' },
  PGMA:            { bg: '#e8f5ee', color: '#1e6b40' },
};

const STATUT_PAIEMENT_COLORS: Record<string, { bg: string; color: string; label: string }> = {
  EN_ATTENTE_PAIEMENT: { bg: '#f7f8fa', color: '#5a6478', label: 'En attente' },
  PAYE:                { bg: '#f0faf4', color: '#1e6b40', label: 'Payé' },
  RAPPROCHE:           { bg: '#dbeafe', color: '#2563eb', label: 'Rapproché' },
  VENTILE:             { bg: '#fdf6ef', color: '#7c4a2d', label: 'Ventilé' },
  EN_ANOMALIE:         { bg: '#fdecea', color: '#c0392b', label: 'En anomalie' },
};

const STATUT_VENTILATION_COLORS: Record<string, { bg: string; color: string; label: string }> = {
  NON_CALCULEE: { bg: '#f7f8fa', color: '#5a6478', label: 'Non calculée' },
  CALCULEE:     { bg: '#fef3c7', color: '#d97706', label: 'Calculée' },
  VALIDEE:      { bg: '#f0faf4', color: '#1e6b40', label: 'Validée' },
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

// ─── Main Component ───────────────────────────────────────────────────────────

export function PrestationDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const prestation = MOCK_PRESTATIONS.find(p => p.id === id);

  if (!prestation) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#f4f5f7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 12 }}>
        <FileText size={40} color="#d0d4dc" />
        <div style={{ fontSize: 15, fontWeight: 600, color: '#5a6478' }}>Prestation introuvable</div>
        <button
          onClick={() => navigate('/cotisations')}
          style={{ color: '#1e6b40', border: 'none', background: 'none', cursor: 'pointer', fontSize: 13, textDecoration: 'underline' }}
        >
          ← Retour aux prélèvements
        </button>
      </div>
    );
  }

  const statutPaie = STATUT_PAIEMENT_COLORS[prestation.statutPaiement] ?? { bg: '#f7f8fa', color: '#5a6478', label: prestation.statutPaiement };
  const statutVent = STATUT_VENTILATION_COLORS[prestation.ventilationStatus] ?? { bg: '#f7f8fa', color: '#5a6478', label: prestation.ventilationStatus };

  const totalPct = prestation.montantBrut > 0
    ? (prestation.retenueTotal / prestation.montantBrut) * 100
    : 0;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f4f5f7', fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif" }}>
      {/* ── Page Header ── */}
      <div style={{ backgroundColor: '#fff', borderBottom: '1px solid #e0e3e8', padding: '0 32px' }}>
        {/* Breadcrumb */}
        <div style={{ padding: '10px 0 0' }}>
          <button
            onClick={() => navigate('/cotisations')}
            style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', cursor: 'pointer', color: '#5a6478', fontSize: 12, padding: 0 }}
          >
            <ArrowLeft size={14} />
            Prélèvements &amp; Reversements
          </button>
        </div>
        {/* Title row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0 14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: '#e8f5ee', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Hash size={18} color="#1e6b40" />
            </div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#1e2329', letterSpacing: '-0.01em' }}>
                {prestation.reference}
              </div>
              <div style={{ fontSize: 12, color: '#5a6478', marginTop: 2 }}>
                {prestation.artisanMetier} · {fd(prestation.date)}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <StatusPill {...statutPaie} />
            <StatusPill {...statutVent} />
          </div>
        </div>
      </div>

      {/* ── Body ── */}
      <div style={{ padding: '24px 32px', display: 'grid', gridTemplateColumns: '60% 1fr', gap: 20, maxWidth: 1400, margin: '0 auto' }}>

        {/* ═══ Left Column ═══ */}
        <div>
          {/* Détail financier */}
          <div style={CARD}>
            <SectionTitle accent="#1e6b40">Détail financier de la prestation</SectionTitle>

            {/* Three big numbers */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 1, backgroundColor: '#e0e3e8', borderRadius: 6, overflow: 'hidden', marginBottom: 20 }}>
              {[
                { label: 'Montant brut', value: prestation.montantBrut, color: '#1e2329' },
                { label: 'Total retenues', value: prestation.retenueTotal, color: '#c0392b' },
                { label: 'Net versé à l\'artisan', value: prestation.netVerse, color: '#1e6b40' },
              ].map((block) => (
                <div key={block.label} style={{ backgroundColor: '#fff', padding: '16px 18px', textAlign: 'center' }}>
                  <div style={{ fontSize: 11, color: '#5a6478', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{block.label}</div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: block.color, letterSpacing: '-0.02em' }}>{fm(block.value)}</div>
                </div>
              ))}
            </div>

            {/* Retenues table */}
            <SectionTitle accent="#8b5e3c">Détail des retenues</SectionTitle>
            {prestation.lignesRetenue.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '24px', backgroundColor: '#f7f8fa', borderRadius: 6, color: '#5a6478', fontSize: 13 }}>
                <AlertTriangle size={18} style={{ marginBottom: 6, opacity: 0.5 }} />
                <div>Aucune retenue calculée pour cette prestation.</div>
              </div>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>
                      <th style={TH}>Organisme</th>
                      <th style={TH}>Libellé</th>
                      <th style={{ ...TH, textAlign: 'right' as const }}>Taux</th>
                      <th style={{ ...TH, textAlign: 'right' as const }}>Montant</th>
                    </tr>
                  </thead>
                  <tbody>
                    {prestation.lignesRetenue.map((ligne) => (
                      <tr key={ligne.id}>
                        <td style={TD}><OrganismeBadge organisme={ligne.organisme} /></td>
                        <td style={{ ...TD, color: '#5a6478' }}>{ligne.libelle}</td>
                        <td style={{ ...TD, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{ligne.taux.toFixed(1)} %</td>
                        <td style={{ ...TD, textAlign: 'right', fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{fm(ligne.montant)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr style={{ backgroundColor: '#f7f8fa' }}>
                      <td style={{ ...TD, borderBottom: 'none', fontWeight: 700, color: '#1e2329' }} colSpan={3}>Total des retenues</td>
                      <td style={{ ...TD, borderBottom: 'none', textAlign: 'right', fontWeight: 700, color: '#c0392b', fontSize: 14 }}>
                        {fm(prestation.retenueTotal)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            )}
          </div>

          {/* Ventilation comptable */}
          <div style={CARD}>
            <SectionTitle accent="#1e6b40">Ventilation comptable</SectionTitle>

            {prestation.ventilationStatus === 'VALIDEE' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', backgroundColor: '#f0faf4', borderRadius: 6, border: '1px solid #b7e4c7', marginBottom: 16 }}>
                <CheckCircle size={16} color="#1e6b40" />
                <span style={{ fontSize: 13, color: '#1a5c38', fontWeight: 600 }}>Ventilation validée – tous les organismes ont été crédités.</span>
              </div>
            )}

            {prestation.ventilationStatus === 'NON_CALCULEE' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', backgroundColor: '#fffbeb', borderRadius: 6, border: '1px solid #fcd34d', marginBottom: 16 }}>
                <AlertTriangle size={16} color="#d97706" />
                <span style={{ fontSize: 13, color: '#92400e', fontWeight: 600 }}>Ventilation non calculée – en attente de traitement.</span>
              </div>
            )}

            {prestation.lignesRetenue.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {prestation.lignesRetenue.map((ligne) => {
                  const pct = prestation.retenueTotal > 0 ? (ligne.montant / prestation.retenueTotal) * 100 : 0;
                  const c = ORGANISME_COLORS[ligne.organisme] ?? { bg: '#f0f2f5', color: '#5a6478' };
                  return (
                    <div key={ligne.id}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <OrganismeBadge organisme={ligne.organisme} />
                          <span style={{ fontSize: 12, color: '#5a6478' }}>{ligne.libelle}</span>
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 600, color: '#1e2329' }}>{fm(ligne.montant)}</span>
                      </div>
                      <div style={{ height: 6, backgroundColor: '#f0f0f0', borderRadius: 3, overflow: 'hidden' }}>
                        <div style={{ width: `${pct}%`, height: '100%', backgroundColor: c.color, borderRadius: 3, transition: 'width 0.3s' }} />
                      </div>
                    </div>
                  );
                })}
                <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: 8, borderTop: '1px solid #f0f0f0', marginTop: 4 }}>
                  <span style={{ fontSize: 11, color: '#5a6478' }}>
                    <BarChart2 size={12} style={{ marginRight: 4, verticalAlign: 'middle' }} />
                    Répartition sur {fm(prestation.retenueTotal)} total retenu ({totalPct.toFixed(1)} % du brut)
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ═══ Right Column ═══ */}
        <div>
          {/* Artisan */}
          <div style={CARD}>
            <SectionTitle accent="#1e6b40">Artisan concerné</SectionTitle>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 12 }}>
              <div style={{ width: 38, height: 38, borderRadius: '50%', backgroundColor: '#e8f5ee', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <User size={18} color="#1e6b40" />
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#1e2329' }}>{prestation.artisanNom}</div>
                <div style={{ fontSize: 12, color: '#5a6478', marginTop: 2 }}>{prestation.artisanMetier}</div>
                <div style={{ fontSize: 12, color: '#5a6478' }}>{prestation.artisanTelephone}</div>
              </div>
            </div>
            <button
              onClick={() => navigate(`/artisans/${prestation.artisanId}`)}
              style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#1e6b40', background: 'none', border: '1px solid #b7e4c7', borderRadius: 5, padding: '6px 12px', cursor: 'pointer', fontWeight: 600 }}
            >
              <ExternalLink size={12} />
              Voir la fiche artisan
            </button>
          </div>

          {/* Client */}
          <div style={CARD}>
            <SectionTitle accent="#8b5e3c">Client / Donneur d'ordre</SectionTitle>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#1e2329', marginBottom: 8 }}>
              {prestation.clientNom || <span style={{ color: '#aab0bc', fontStyle: 'italic' }}>Non renseigné</span>}
            </div>
            <div style={{ fontSize: 12, color: '#5a6478', lineHeight: 1.6 }}>{prestation.description}</div>
          </div>

          {/* Historique */}
          <div style={CARD}>
            <SectionTitle accent="#5a6478">Historique des statuts</SectionTitle>
            <div style={{ position: 'relative', paddingLeft: 20 }}>
              {/* Vertical line */}
              <div style={{ position: 'absolute', left: 6, top: 8, bottom: 8, width: 1, backgroundColor: '#e0e3e8' }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                {prestation.historiqueStatuts.map((h, idx) => {
                  const sp = STATUT_PAIEMENT_COLORS[h.statut] ?? STATUT_VENTILATION_COLORS[h.statut] ?? { bg: '#f7f8fa', color: '#5a6478', label: h.statut };
                  const isLast = idx === prestation.historiqueStatuts.length - 1;
                  return (
                    <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, paddingBottom: isLast ? 0 : 16 }}>
                      {/* Dot */}
                      <div style={{ width: 13, height: 13, borderRadius: '50%', backgroundColor: isLast ? sp.color : '#c8cdd8', border: `2px solid ${isLast ? sp.color : '#c8cdd8'}`, flexShrink: 0, position: 'relative', zIndex: 1, marginLeft: -7 }} />
                      <div style={{ flex: 1, marginTop: -2 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                          <StatusPill bg={sp.bg} color={sp.color} label={sp.label ?? h.statut} />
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

export default PrestationDetailPage;
