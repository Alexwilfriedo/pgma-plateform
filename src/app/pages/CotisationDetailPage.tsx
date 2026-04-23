import React from 'react';
import { useParams, useNavigate } from 'react-router';
import {
  ArrowLeft, Receipt, User, TrendingUp, RefreshCw,
  History, CheckCircle, AlertTriangle, ExternalLink,
  Info, Calendar, CreditCard
} from 'lucide-react';
import { Topbar } from '../components/layout/Topbar';
import { StatusBadge } from '../components/ui/StatusBadge';
import {
  cotisations, artisans, lignesVentilation, reversements, ventilationRegles, MONTANT_COTISATION_ANNUELLE
} from '../data/mockData';

const fm = (n: number) => new Intl.NumberFormat('fr-FR').format(n) + ' FCFA';
const fd = (d: string) => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

function SectionCard({ title, children, accent }: { title: string; children: React.ReactNode; accent?: string }) {
  return (
    <div style={{ backgroundColor: '#fff', border: '1px solid #e0e3e8', borderRadius: '6px', overflow: 'hidden', marginBottom: '14px' }}>
      <div style={{ padding: '9px 14px', backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8', borderLeft: `3px solid ${accent || '#8b5e3c'}` }}>
        <span style={{ fontSize: '11px', fontWeight: 700, color: accent ? '#1a5c38' : '#8b5e3c', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{title}</span>
      </div>
      <div style={{ padding: '14px' }}>{children}</div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string | React.ReactNode }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderBottom: '1px solid #f0f2f5' }}>
      <span style={{ fontSize: '12px', color: '#5a6478', flexShrink: 0 }}>{label}</span>
      <span style={{ fontSize: '12px', fontWeight: 500, color: '#1e2329', textAlign: 'right' }}>{value}</span>
    </div>
  );
}

export function CotisationDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const cotisation = cotisations.find(c => c.id === id);
  if (!cotisation) {
    return (
      <div style={{ padding: '60px', textAlign: 'center', color: '#5a6478' }}>
        <Receipt size={40} style={{ marginBottom: '12px', opacity: 0.3 }} />
        <div style={{ fontSize: '15px', fontWeight: 600 }}>Cotisation introuvable</div>
        <button onClick={() => navigate('/cotisations')} style={{ marginTop: '12px', color: '#1e6b40', border: 'none', background: 'none', cursor: 'pointer', fontSize: '13px', textDecoration: 'underline' }}>
          ← Retour aux cotisations
        </button>
      </div>
    );
  }

  const artisan = artisans.find(a => a.id === cotisation.artisanId);
  const cotLines = lignesVentilation.filter(l => l.cotisationId === cotisation.id);
  const cotisationsArtisan = cotisations.filter(c => c.artisanId === cotisation.artisanId && c.id !== cotisation.id);
  const reversementsLies = reversements.filter(r => r.annee === cotisation.annee);

  // Compute ventilation from rules if no pre-computed lines
  const baseVentilation = cotLines.length > 0 ? cotLines : ventilationRegles.filter(r => r.actif).map(r => ({
    id: `computed-${r.id}`,
    cotisationId: cotisation.id,
    regleId: r.id,
    organisme: r.organisme,
    libelle: r.libelle,
    montantCalcule: r.type === 'POURCENTAGE'
      ? Math.round((cotisation.montantPaye || cotisation.montant) * r.valeur / 100)
      : r.valeur,
    status: cotisation.ventilationStatus || 'NON_CALCULEE' as any,
  }));

  const totalVentile = baseVentilation.reduce((s, l) => s + l.montantCalcule, 0);
  const montantBase = cotisation.montantPaye || cotisation.montant;
  const ecart = montantBase - totalVentile;

  const pctPaye = cotisation.montantPaye ? Math.round((cotisation.montantPaye / cotisation.montant) * 100) : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar
        breadcrumb={['PGMA', 'Financier', 'Cotisations', cotisation.artisanNom]}
        actions={
          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              onClick={() => navigate('/cotisations')}
              style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '6px 12px', border: '1px solid #e0e3e8', borderRadius: '5px', backgroundColor: '#fff', fontSize: '12px', cursor: 'pointer', color: '#3d4554' }}
            >
              <ArrowLeft size={12} /> Cotisations
            </button>
            {artisan && (
              <button
                onClick={() => navigate(`/artisans/${artisan.id}`)}
                style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '6px 12px', border: '1px solid #a0d8b8', borderRadius: '5px', backgroundColor: '#f0faf4', fontSize: '12px', cursor: 'pointer', color: '#1e6b40', fontWeight: 500 }}
              >
                <User size={12} /> Fiche artisan
              </button>
            )}
          </div>
        }
      />

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* Header */}
        <div style={{ backgroundColor: '#fff', borderBottom: '1px solid #e0e3e8', padding: '16px 24px' }}>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
            <div style={{ width: '50px', height: '50px', borderRadius: '10px', backgroundColor: '#0f2d1a', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Receipt size={22} color="#52b87a" />
            </div>

            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px', flexWrap: 'wrap' }}>
                <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#1e2329' }}>{cotisation.artisanNom}</h1>
                <span style={{ fontSize: '10px', fontFamily: 'monospace', color: '#8490a0' }}>{cotisation.numeroDossier}</span>
                <StatusBadge variant="cotisation" value={cotisation.status} size="md" />
                {cotisation.ventilationStatus && <StatusBadge variant="ventilation" value={cotisation.ventilationStatus} size="md" />}
              </div>
              <div style={{ fontSize: '13px', color: '#5a6478', marginBottom: '8px' }}>
                {cotisation.periode} · Cotisation annuelle PGMA
              </div>

              {/* Payment progress */}
              <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontSize: '11px', color: '#8490a0', marginBottom: '3px' }}>Montant dû</div>
                  <div style={{ fontSize: '18px', fontWeight: 700, color: '#1e2329' }}>{fm(cotisation.montant)}</div>
                </div>
                <div style={{ fontSize: '24px', color: '#e0e3e8' }}>→</div>
                <div>
                  <div style={{ fontSize: '11px', color: '#8490a0', marginBottom: '3px' }}>Montant payé</div>
                  <div style={{ fontSize: '18px', fontWeight: 700, color: cotisation.montantPaye ? (cotisation.montantPaye >= cotisation.montant ? '#1e6b40' : '#d97706') : '#c0392b' }}>
                    {cotisation.montantPaye ? fm(cotisation.montantPaye) : '0 FCFA'}
                  </div>
                </div>
                <div style={{ flex: 1, maxWidth: '200px' }}>
                  <div style={{ fontSize: '11px', color: '#8490a0', marginBottom: '4px' }}>Taux de paiement : <strong>{pctPaye}%</strong></div>
                  <div style={{ height: '8px', backgroundColor: '#f0f2f5', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${pctPaye}%`, backgroundColor: pctPaye >= 100 ? '#1e6b40' : pctPaye > 50 ? '#d97706' : '#c0392b', borderRadius: '4px', transition: 'width 0.4s' }} />
                  </div>
                  {cotisation.montantPaye && cotisation.montantPaye < cotisation.montant && (
                    <div style={{ fontSize: '10px', color: '#d97706', marginTop: '2px' }}>Reste : {fm(cotisation.montant - cotisation.montantPaye)}</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ padding: '20px 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>

          {/* Section A — Paiement */}
          <SectionCard title="Paiement & Rapprochement" accent="#1e6b40">
            <Field label="Période" value={cotisation.periode} />
            <Field label="Montant dû" value={<strong style={{ color: '#1e2329' }}>{fm(cotisation.montant)}</strong>} />
            <Field label="Montant payé" value={
              <strong style={{ color: cotisation.montantPaye ? '#1e6b40' : '#c0392b' }}>
                {cotisation.montantPaye ? fm(cotisation.montantPaye) : '—'}
              </strong>
            } />
            {cotisation.montantPaye && cotisation.montantPaye < cotisation.montant && (
              <Field label="Reste dû" value={<span style={{ color: '#d97706', fontWeight: 600 }}>{fm(cotisation.montant - cotisation.montantPaye)}</span>} />
            )}
            <Field label="Échéance" value={fd(cotisation.echeance)} />
            <Field label="Date de paiement" value={cotisation.datePaiement ? fd(cotisation.datePaiement) : '—'} />
            <Field label="Mode de paiement" value={cotisation.modePaiement || '—'} />
            <Field label="Référence" value={
              <span style={{ fontFamily: 'monospace', fontSize: '11px', color: '#1e6b40' }}>
                {cotisation.referencePaiement || '—'}
              </span>
            } />
            <Field label="Rapproché" value={
              cotisation.rapprochee
                ? <span style={{ color: '#1e6b40', fontWeight: 600 }}>✓ Oui — rapprochement validé</span>
                : <span style={{ color: '#d97706' }}>Non encore rapproché</span>
            } />

            {cotisation.anomalieDescription && (
              <div style={{ marginTop: '10px', backgroundColor: '#fdecea', border: '1px solid #f5c6c2', borderRadius: '5px', padding: '10px 12px', display: 'flex', gap: '8px' }}>
                <AlertTriangle size={13} style={{ color: '#c0392b', flexShrink: 0, marginTop: '1px' }} />
                <div style={{ fontSize: '11px', color: '#7f1d1d' }}><strong>Anomalie :</strong> {cotisation.anomalieDescription}</div>
              </div>
            )}

            {/* Actions */}
            {!cotisation.rapprochee && cotisation.montantPaye && (
              <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
                <button style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '7px 14px', backgroundColor: '#1e6b40', color: '#fff', border: 'none', borderRadius: '5px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>
                  <CheckCircle size={12} /> Valider le rapprochement
                </button>
              </div>
            )}
          </SectionCard>

          {/* Section B — Artisan */}
          <div>
            <SectionCard title="Artisan concerné">
              {artisan ? (
                <>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', marginBottom: '12px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '7px', backgroundColor: '#1a5c38', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: 700, flexShrink: 0 }}>
                      {artisan.prenom[0]}{artisan.nom[0]}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '14px', fontWeight: 700, color: '#1e2329' }}>{artisan.prenom} {artisan.nom}</div>
                      <div style={{ fontSize: '11px', color: '#5a6478' }}>{artisan.metierPrincipal}</div>
                      <div style={{ display: 'flex', gap: '5px', marginTop: '4px' }}>
                        <StatusBadge variant="dossier" value={artisan.dossierStatus} />
                      </div>
                    </div>
                    <button
                      onClick={() => navigate(`/artisans/${artisan.id}`)}
                      style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '5px 10px', border: '1px solid #a0d8b8', borderRadius: '4px', backgroundColor: '#f0faf4', fontSize: '11px', cursor: 'pointer', color: '#1e6b40', fontWeight: 600, flexShrink: 0 }}
                    >
                      <ExternalLink size={10} /> Fiche
                    </button>
                  </div>
                  <Field label="Téléphone" value={artisan.telephone} />
                  <Field label="Localisation" value={`${artisan.localisation.commune}, ${artisan.localisation.prefecture}`} />
                  <Field label="N° dossier" value={<span style={{ fontFamily: 'monospace', fontSize: '11px' }}>{artisan.numeroDossier}</span>} />
                </>
              ) : (
                <div style={{ color: '#8490a0', fontSize: '12px', fontStyle: 'italic' }}>Artisan non trouvé dans le registre</div>
              )}
            </SectionCard>

            {/* Autres cotisations artisan */}
            {cotisationsArtisan.length > 0 && (
              <SectionCard title="Autres cotisations de cet artisan">
                {cotisationsArtisan.map((c, i) => (
                  <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: i < cotisationsArtisan.length - 1 ? '1px solid #f0f2f5' : 'none' }}>
                    <div>
                      <div style={{ fontSize: '11px', fontWeight: 600, color: '#1e2329' }}>{c.periode}</div>
                      <div style={{ fontSize: '10px', color: '#8490a0' }}>{fm(c.montant)}</div>
                    </div>
                    <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                      <StatusBadge variant="cotisation" value={c.status} />
                      <button onClick={() => navigate(`/cotisations/${c.id}`)}
                        style={{ display: 'flex', alignItems: 'center', padding: '3px 7px', border: '1px solid #d0d5de', borderRadius: '4px', backgroundColor: '#fff', fontSize: '10px', cursor: 'pointer', color: '#5a6478' }}>
                        <ExternalLink size={9} />
                      </button>
                    </div>
                  </div>
                ))}
              </SectionCard>
            )}
          </div>

          {/* Section C — Ventilation */}
          <div style={{ gridColumn: '1 / -1' }}>
            <SectionCard title="Ventilation comptable" accent="#7c3aed">
              {cotLines.length === 0 && cotisation.status !== 'A_JOUR' && cotisation.status !== 'RAPPROCHEE' ? (
                <div style={{ textAlign: 'center', padding: '20px', color: '#8490a0', fontSize: '12px', backgroundColor: '#f7f8fa', borderRadius: '5px' }}>
                  <TrendingUp size={24} style={{ marginBottom: '8px', opacity: 0.4 }} />
                  <div>La ventilation sera calculée après rapprochement du paiement.</div>
                  <div style={{ fontSize: '11px', marginTop: '4px' }}>Statut actuel : <StatusBadge variant="ventilation" value={cotisation.ventilationStatus || 'NON_CALCULEE'} /></div>
                </div>
              ) : (
                <div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '10px', marginBottom: '14px' }}>
                    {baseVentilation.map(lv => {
                      const regle = ventilationRegles.find(r => r.organisme === lv.organisme);
                      const pct = regle?.valeur || 0;
                      return (
                        <div key={lv.id} style={{ backgroundColor: '#f7f8fa', border: '1px solid #e0e3e8', borderRadius: '5px', padding: '10px', borderTop: `3px solid ${regle?.couleur || '#aaa'}` }}>
                          <div style={{ fontSize: '10px', color: '#8490a0', marginBottom: '4px' }}>{pct}%</div>
                          <div style={{ fontSize: '16px', fontWeight: 700, color: regle?.couleur || '#1e2329', marginBottom: '2px' }}>{fm(lv.montantCalcule)}</div>
                          <div style={{ fontSize: '11px', fontWeight: 600, color: '#1e2329' }}>{lv.organisme.replace('_', ' ')}</div>
                          <div style={{ fontSize: '10px', color: '#8490a0', marginTop: '2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{regle?.libelle}</div>
                          <div style={{ marginTop: '5px' }}><StatusBadge variant="ventilation" value={lv.status} /></div>
                        </div>
                      );
                    })}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', backgroundColor: ecart === 0 ? '#daf0e6' : '#fdecea', borderRadius: '5px', border: `1px solid ${ecart === 0 ? '#a0d8b8' : '#f5c6c2'}` }}>
                    <span style={{ fontSize: '12px', fontWeight: 600, color: ecart === 0 ? '#1a5c38' : '#9b1c1c' }}>
                      {ecart === 0 ? '✓ Ventilation équilibrée' : '⚠ Écart de ventilation'}
                    </span>
                    <div style={{ display: 'flex', gap: '20px', fontSize: '12px' }}>
                      <span>Base : <strong>{fm(montantBase)}</strong></span>
                      <span>Ventilé : <strong>{fm(totalVentile)}</strong></span>
                      {ecart !== 0 && <span style={{ color: '#c0392b' }}>Écart : <strong>{fm(Math.abs(ecart))}</strong></span>}
                    </div>
                  </div>
                </div>
              )}
            </SectionCard>
          </div>

          {/* Section D — Reversements liés */}
          <div style={{ gridColumn: '1 / -1' }}>
            <SectionCard title={`Reversements institutionnels — ${cotisation.annee}`} accent="#2563eb">
              {reversementsLies.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '20px', color: '#8490a0', fontSize: '12px' }}>Aucun reversement pour cette période</div>
              ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8' }}>
                      {['Organisme', 'Période', 'Montant dû', 'Versé', 'Restant', 'Statut', 'Référence', 'Date'].map(h => (
                        <th key={h} style={{ padding: '6px 10px', textAlign: 'left', fontWeight: 600, color: '#5a6478', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.04em', whiteSpace: 'nowrap' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {reversementsLies.map((r, i) => {
                      const regle = ventilationRegles.find(reg => reg.organisme === r.organisme);
                      return (
                        <tr key={r.id} style={{ borderBottom: i < reversementsLies.length - 1 ? '1px solid #f0f2f5' : 'none' }}>
                          <td style={{ padding: '7px 10px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <div style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: regle?.couleur || '#aaa' }} />
                              <span style={{ fontWeight: 600, color: '#1e2329', fontSize: '11px' }}>{r.organisme.replace('_', ' ')}</span>
                            </div>
                          </td>
                          <td style={{ padding: '7px 10px', color: '#5a6478' }}>{r.periode}</td>
                          <td style={{ padding: '7px 10px', fontWeight: 600, color: '#1e2329' }}>{fm(r.montantDu)}</td>
                          <td style={{ padding: '7px 10px', color: '#1e6b40', fontWeight: 600 }}>{r.montantReverse > 0 ? fm(r.montantReverse) : <span style={{ color: '#a8b0be' }}>—</span>}</td>
                          <td style={{ padding: '7px 10px', fontWeight: 600, color: r.montantRestant === 0 ? '#1e6b40' : '#d97706' }}>
                            {r.montantRestant === 0 ? '—' : fm(r.montantRestant)}
                          </td>
                          <td style={{ padding: '7px 10px' }}><StatusBadge variant="reversement" value={r.status} /></td>
                          <td style={{ padding: '7px 10px', fontFamily: 'monospace', fontSize: '10px', color: '#1e6b40' }}>{r.reference || '—'}</td>
                          <td style={{ padding: '7px 10px', color: '#5a6478', fontSize: '11px' }}>
                            {r.dateEffective ? fd(r.dateEffective) : r.datePrevue ? `Prévu : ${new Date(r.datePrevue).toLocaleDateString('fr-FR')}` : '—'}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </SectionCard>
          </div>

        </div>
      </div>
    </div>
  );
}
