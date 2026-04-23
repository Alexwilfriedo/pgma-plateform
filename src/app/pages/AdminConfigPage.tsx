import React, { useState } from 'react';
import {
  Settings, Briefcase, Receipt, Bell, RefreshCw,
  Save, RotateCcw, CheckCircle, ToggleLeft, ToggleRight, AlertTriangle
} from 'lucide-react';
import { Topbar } from '../components/layout/Topbar';
import { MONTANT_COTISATION_ANNUELLE, ventilationRegles } from '../data/mockData';

type Tab = 'general' | 'metier' | 'financier' | 'notifications' | 'sync';

const TABS: { key: Tab; label: string; icon: React.ElementType }[] = [
  { key: 'general',       label: 'Général',           icon: Settings },
  { key: 'metier',        label: 'Métier',            icon: Briefcase },
  { key: 'financier',     label: 'Financier',         icon: Receipt },
  { key: 'notifications', label: 'Notifications',     icon: Bell },
  { key: 'sync',          label: 'Synchronisation',   icon: RefreshCw },
];

function SectionCard({ title, children, accent, lastMaj }: { title: string; children: React.ReactNode; accent?: string; lastMaj?: string }) {
  return (
    <div style={{ backgroundColor: '#fff', border: '1px solid #e0e3e8', borderRadius: '6px', overflow: 'hidden', marginBottom: '14px' }}>
      <div style={{ padding: '9px 14px', backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8', borderLeft: `3px solid ${accent || '#8b5e3c'}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '11px', fontWeight: 700, color: accent ? '#1a5c38' : '#8b5e3c', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{title}</span>
        {lastMaj && <span style={{ fontSize: '10px', color: '#a8b0be' }}>Modifié : {lastMaj}</span>}
      </div>
      <div style={{ padding: '16px' }}>{children}</div>
    </div>
  );
}

function FormRow({ label, desc, children }: { label: string; desc?: string; children: React.ReactNode }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: '16px', alignItems: 'start', padding: '10px 0', borderBottom: '1px solid #f0f2f5' }}>
      <div>
        <div style={{ fontSize: '12px', fontWeight: 600, color: '#1e2329' }}>{label}</div>
        {desc && <div style={{ fontSize: '11px', color: '#8490a0', marginTop: '2px' }}>{desc}</div>}
      </div>
      <div>{children}</div>
    </div>
  );
}

function Inp({ value, onChange, type = 'text' }: { value: string; onChange: (v: string) => void; type?: string }) {
  return (
    <input type={type} value={value} onChange={e => onChange(e.target.value)}
      style={{ width: '100%', padding: '7px 10px', border: '1px solid #d0d5de', borderRadius: '5px', fontSize: '12px', outline: 'none', boxSizing: 'border-box', color: '#1e2329', backgroundColor: '#fafafa' }}
    />
  );
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button onClick={() => onChange(!checked)} style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 0 }}>
      {checked
        ? <ToggleRight size={28} color="#1e6b40" />
        : <ToggleLeft size={28} color="#d0d5de" />}
    </button>
  );
}

function TagPill({ children, color }: { children: React.ReactNode; color?: string }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', backgroundColor: color ? `${color}15` : '#f0f2f5', color: color || '#5a6478', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 600, border: `1px solid ${color ? `${color}30` : '#e0e3e8'}`, marginRight: '4px' }}>
      {children}
    </span>
  );
}

export function AdminConfigPage() {
  const [tab, setTab] = useState<Tab>('general');
  const [saved, setSaved] = useState(false);

  // General
  const [nom, setNom] = useState('PGMA');
  const [entite, setEntite] = useState("Direction Nationale de l'Artisanat de Côte d'Ivoire");
  const [emailSupport, setEmailSupport] = useState('support@artisanat.gouv.ci');
  const [telSupport, setTelSupport] = useState('+225 27 20 30 45 00');
  const [fuseau, setFuseau] = useState('Africa/Abidjan (UTC+0)');
  const [langue, setLangue] = useState('Français (Côte d\'Ivoire)');

  // Métier
  const [delaiValidation, setDelaiValidation] = useState('5');
  const [delaiCorrection, setDelaiCorrection] = useState('10');
  const [delaiInvitation, setDelaiInvitation] = useState('30');
  const [maxSpecialites, setMaxSpecialites] = useState('5');
  const [publiRequiertVal, setPubliRequiertVal] = useState(true);
  const [rattachConsentement, setRattachConsentement] = useState(true);
  const [slaUrgent, setSlaUrgent] = useState('48');

  // Financier
  const [montantCot, setMontantCot] = useState(String(MONTANT_COTISATION_ANNUELLE));
  const [delaiRelance, setDelaiRelance] = useState('30');
  const [delaiSuspension, setDelaiSuspension] = useState('90');

  // Notifications
  const [emailActif, setEmailActif] = useState(true);
  const [smsActif, setSmsActif] = useState(true);
  const [alertesCritiques, setAlertesCritiques] = useState(true);
  const [notifNouveauDossier, setNotifNouveauDossier] = useState(true);
  const [notifValidation, setNotifValidation] = useState(true);
  const [notifCotImpayee, setNotifCotImpayee] = useState(true);
  const [notifCarteExpirante, setNotifCarteExpirante] = useState(false);

  // Sync
  const [monArtisan, setMonArtisan] = useState(true);
  const [monArtisanPro, setMonArtisanPro] = useState(true);
  const [monArtisanProBusiness, setMonArtisanProBusiness] = useState(false);
  const [intervalleSync, setIntervalleSync] = useState('15');

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar
        breadcrumb={['PGMA', 'Administration', 'Configuration']}
        actions={
          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
            {saved && (
              <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: '#1e6b40', fontWeight: 600 }}>
                <CheckCircle size={13} /> Enregistré
              </span>
            )}
            <button style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '6px 12px', border: '1px solid #d0d5de', borderRadius: '5px', backgroundColor: '#fff', fontSize: '12px', cursor: 'pointer', color: '#5a6478' }}>
              <RotateCcw size={12} /> Annuler
            </button>
            <button onClick={handleSave}
              style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '6px 14px', border: 'none', borderRadius: '5px', backgroundColor: '#1e6b40', fontSize: '12px', fontWeight: 600, cursor: 'pointer', color: '#fff' }}>
              <Save size={12} /> Enregistrer
            </button>
          </div>
        }
      />

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* Header + Tabs */}
        <div style={{ padding: '16px 24px 0', backgroundColor: '#fff', borderBottom: '1px solid #e0e3e8' }}>
          <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#1e2329', marginBottom: '3px' }}>Configuration générale</h1>
          <p style={{ fontSize: '12px', color: '#5a6478', marginBottom: '14px' }}>Paramètres structurants de la plateforme PGMA — Direction Nationale de l'Artisanat CI</p>
          <div style={{ display: 'flex' }}>
            {TABS.map(t => {
              const Icon = t.icon;
              return (
                <button key={t.key} onClick={() => setTab(t.key)}
                  style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '9px 16px', border: 'none', backgroundColor: 'transparent', cursor: 'pointer', fontSize: '12px', fontWeight: tab === t.key ? 700 : 400, color: tab === t.key ? '#1e6b40' : '#5a6478', borderBottom: tab === t.key ? '2px solid #1e6b40' : '2px solid transparent', marginBottom: '-1px', whiteSpace: 'nowrap' }}>
                  <Icon size={13} /> {t.label}
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ padding: '20px 24px', maxWidth: '860px' }}>

          {/* ── Général ── */}
          {tab === 'general' && (
            <>
              <SectionCard title="Identité de la plateforme" lastMaj="22/04/2025 09:00">
                <FormRow label="Nom de la plateforme" desc="Identifiant institutionnel affiché dans l'interface">
                  <Inp value={nom} onChange={setNom} />
                </FormRow>
                <FormRow label="Entité porteuse" desc="Direction ou organisme responsable">
                  <Inp value={entite} onChange={setEntite} />
                </FormRow>
                <FormRow label="Email support" desc="Adresse utilisée pour les alertes et communications">
                  <Inp value={emailSupport} onChange={setEmailSupport} type="email" />
                </FormRow>
                <FormRow label="Téléphone support" desc="Format +225 XX XX XX XX XX">
                  <Inp value={telSupport} onChange={setTelSupport} type="tel" />
                </FormRow>
              </SectionCard>

              <SectionCard title="Paramètres régionaux">
                <FormRow label="Fuseau horaire" desc="Utilisé pour les dates et horodatages">
                  <select value={fuseau} onChange={e => setFuseau(e.target.value)}
                    style={{ width: '100%', padding: '7px 10px', border: '1px solid #d0d5de', borderRadius: '5px', fontSize: '12px', outline: 'none', backgroundColor: '#fafafa' }}>
                    <option>Africa/Abidjan (UTC+0)</option>
                    <option>Africa/Dakar (UTC+0)</option>
                  </select>
                </FormRow>
                <FormRow label="Langue par défaut" desc="Langue de l'interface et des exports">
                  <select value={langue} onChange={e => setLangue(e.target.value)}
                    style={{ width: '100%', padding: '7px 10px', border: '1px solid #d0d5de', borderRadius: '5px', fontSize: '12px', outline: 'none', backgroundColor: '#fafafa' }}>
                    <option>Français (Côte d'Ivoire)</option>
                    <option>Français (standard)</option>
                  </select>
                </FormRow>
              </SectionCard>

              <SectionCard title="Environnement & Version">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                  {[
                    { label: 'Environnement', value: 'Production', color: '#1e6b40' },
                    { label: 'Version PGMA', value: 'v2.1.4', color: '#2563eb' },
                    { label: 'Dernière mise à jour', value: '22/04/2025', color: '#7c4a2d' },
                    { label: 'Base artisans', value: '847 enrôlés', color: '#1e2329' },
                    { label: 'Cotisation annuelle', value: `${new Intl.NumberFormat('fr-FR').format(MONTANT_COTISATION_ANNUELLE)} FCFA`, color: '#0f766e' },
                    { label: 'Uptime', value: '99.7%', color: '#1e6b40' },
                  ].map(s => (
                    <div key={s.label} style={{ backgroundColor: '#f7f8fa', border: '1px solid #e0e3e8', borderRadius: '5px', padding: '10px 12px' }}>
                      <div style={{ fontSize: '10px', color: '#8490a0', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '3px' }}>{s.label}</div>
                      <div style={{ fontSize: '13px', fontWeight: 700, color: s.color }}>{s.value}</div>
                    </div>
                  ))}
                </div>
              </SectionCard>
            </>
          )}

          {/* ── Métier ── */}
          {tab === 'metier' && (
            <>
              <SectionCard title="Délais & SLA (en jours ouvrés)" accent="#2563eb" lastMaj="10/03/2025">
                <FormRow label="Délai de validation" desc="Nombre de jours pour traiter un dossier soumis">
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <Inp value={delaiValidation} onChange={setDelaiValidation} type="number" />
                    <span style={{ fontSize: '12px', color: '#8490a0', whiteSpace: 'nowrap' }}>jours ouvrés</span>
                  </div>
                </FormRow>
                <FormRow label="Délai de correction artisan" desc="Délai accordé à l'artisan pour corriger son dossier">
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <Inp value={delaiCorrection} onChange={setDelaiCorrection} type="number" />
                    <span style={{ fontSize: '12px', color: '#8490a0', whiteSpace: 'nowrap' }}>jours calendaires</span>
                  </div>
                </FormRow>
                <FormRow label="SLA dossiers urgents" desc="Délai prioritaire pour dossiers flaggés urgents">
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <Inp value={slaUrgent} onChange={setSlaUrgent} type="number" />
                    <span style={{ fontSize: '12px', color: '#8490a0', whiteSpace: 'nowrap' }}>heures</span>
                  </div>
                </FormRow>
                <FormRow label="Expiration invitation rattachement" desc="Délai avant expiration automatique">
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <Inp value={delaiInvitation} onChange={setDelaiInvitation} type="number" />
                    <span style={{ fontSize: '12px', color: '#8490a0', whiteSpace: 'nowrap' }}>jours</span>
                  </div>
                </FormRow>
              </SectionCard>

              <SectionCard title="Règles de publiabilité">
                <FormRow label="Publiabilité requiert validation" desc="Un dossier doit être validé avant publication publique">
                  <Toggle checked={publiRequiertVal} onChange={setPubliRequiertVal} />
                </FormRow>
                <FormRow label="Max spécialités par artisan" desc="Nombre maximum de spécialités déclarées">
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <Inp value={maxSpecialites} onChange={setMaxSpecialites} type="number" />
                    <span style={{ fontSize: '12px', color: '#8490a0' }}>spécialités</span>
                  </div>
                </FormRow>
              </SectionCard>

              <SectionCard title="Règles de rattachement">
                <FormRow label="Consentement artisan obligatoire" desc="L'artisan doit accepter explicitement le rattachement">
                  <Toggle checked={rattachConsentement} onChange={setRattachConsentement} />
                </FormRow>
              </SectionCard>

              <SectionCard title="Statuts activés">
                <div style={{ padding: '4px 0' }}>
                  <div style={{ fontSize: '12px', color: '#5a6478', marginBottom: '8px' }}>Statuts dossier actifs dans le workflow :</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                    {['BROUILLON', 'SOUMIS', 'EN_VALIDATION', 'A_CORRIGER', 'VALIDE', 'REJETE'].map(s => (
                      <TagPill key={s} color="#1e6b40">{s}</TagPill>
                    ))}
                  </div>
                </div>
              </SectionCard>
            </>
          )}

          {/* ── Financier ── */}
          {tab === 'financier' && (
            <>
              <SectionCard title="Cotisation annuelle artisan" accent="#0f766e" lastMaj="01/01/2024">
                <div style={{ backgroundColor: '#f0faf4', border: '1px solid #a0d8b8', borderRadius: '5px', padding: '12px 14px', marginBottom: '14px' }}>
                  <div style={{ fontSize: '11px', color: '#1a5c38', marginBottom: '4px', fontWeight: 600 }}>Montant de référence actuel</div>
                  <div style={{ fontSize: '28px', fontWeight: 700, color: '#1e6b40' }}>
                    {new Intl.NumberFormat('fr-FR').format(MONTANT_COTISATION_ANNUELLE)} FCFA
                  </div>
                  <div style={{ fontSize: '11px', color: '#5a6478', marginTop: '2px' }}>Par artisan, par an — Entrée en vigueur : 1er janvier 2024</div>
                </div>
                <FormRow label="Montant cotisation annuelle" desc="Montant standard en FCFA par artisan">
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <Inp value={montantCot} onChange={setMontantCot} type="number" />
                    <span style={{ fontSize: '12px', color: '#8490a0' }}>FCFA</span>
                  </div>
                </FormRow>
                <FormRow label="Délai de relance impayée" desc="Jours avant envoi d'une relance automatique">
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <Inp value={delaiRelance} onChange={setDelaiRelance} type="number" />
                    <span style={{ fontSize: '12px', color: '#8490a0' }}>jours</span>
                  </div>
                </FormRow>
                <FormRow label="Délai de suspension cotisation" desc="Jours avant suspension du compte artisan">
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <Inp value={delaiSuspension} onChange={setDelaiSuspension} type="number" />
                    <span style={{ fontSize: '12px', color: '#8490a0' }}>jours</span>
                  </div>
                </FormRow>
              </SectionCard>

              <SectionCard title="Organismes bénéficiaires & Clé de répartition" accent="#7c3aed">
                <div style={{ fontSize: '12px', color: '#5a6478', marginBottom: '10px' }}>
                  Paramétrage complet des règles de ventilation → <a href="/cotisations" style={{ color: '#1e6b40', textDecoration: 'underline' }}>Onglet Paramétrage dans Cotisations</a>
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8' }}>
                      {['Organisme', 'Libellé', 'Type', 'Part (%)', 'FCFA / 15 000', 'Actif'].map(h => (
                        <th key={h} style={{ padding: '6px 10px', textAlign: 'left', fontWeight: 600, color: '#5a6478', fontSize: '10px', textTransform: 'uppercase' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {ventilationRegles.map((r, i) => (
                      <tr key={r.id} style={{ borderBottom: i < ventilationRegles.length - 1 ? '1px solid #f0f2f5' : 'none' }}>
                        <td style={{ padding: '7px 10px' }}>
                          <span style={{ fontWeight: 700, color: r.couleur, display: 'flex', alignItems: 'center', gap: '5px' }}>
                            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: r.couleur }} />
                            {r.organisme.replace('_', ' ')}
                          </span>
                        </td>
                        <td style={{ padding: '7px 10px', fontSize: '11px', color: '#5a6478' }}>{r.libelle}</td>
                        <td style={{ padding: '7px 10px', fontSize: '11px', color: '#5a6478' }}>{r.type === 'POURCENTAGE' ? '%' : 'Fixe'}</td>
                        <td style={{ padding: '7px 10px', fontWeight: 700, color: r.couleur }}>{r.valeur}%</td>
                        <td style={{ padding: '7px 10px', fontWeight: 600, color: '#1e2329' }}>
                          {new Intl.NumberFormat('fr-FR').format(Math.round(MONTANT_COTISATION_ANNUELLE * r.valeur / 100))} FCFA
                        </td>
                        <td style={{ padding: '7px 10px' }}>
                          <span style={{ fontSize: '11px', fontWeight: 600, color: r.actif ? '#1e6b40' : '#c0392b' }}>
                            {r.actif ? '✓ Actif' : '✗ Inactif'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </SectionCard>
            </>
          )}

          {/* ── Notifications ── */}
          {tab === 'notifications' && (
            <>
              <SectionCard title="Canaux de notification" accent="#d97706">
                <FormRow label="Notifications email" desc="Activation globale des envois par email institutionnel">
                  <Toggle checked={emailActif} onChange={setEmailActif} />
                </FormRow>
                <FormRow label="Notifications SMS" desc="Via l'opérateur SMS configuré (MTN / Orange CI)">
                  <Toggle checked={smsActif} onChange={setSmsActif} />
                </FormRow>
                <FormRow label="Alertes critiques" desc="Escalades automatiques vers les superviseurs">
                  <Toggle checked={alertesCritiques} onChange={setAlertesCritiques} />
                </FormRow>
              </SectionCard>

              <SectionCard title="Événements déclencheurs">
                {[
                  { label: 'Nouveau dossier soumis',    desc: 'Alerte à l\'agent de validation assigné', value: notifNouveauDossier, set: setNotifNouveauDossier },
                  { label: 'Dossier validé / rejeté',   desc: 'Notification à l\'artisan concerné', value: notifValidation, set: setNotifValidation },
                  { label: 'Cotisation impayée',         desc: 'Relance automatique après délai configuré', value: notifCotImpayee, set: setNotifCotImpayee },
                  { label: 'Carte artisan expirante',    desc: 'Alerte 30 jours avant expiration', value: notifCarteExpirante, set: setNotifCarteExpirante },
                ].map(n => (
                  <FormRow key={n.label} label={n.label} desc={n.desc}>
                    <Toggle checked={n.value} onChange={n.set} />
                  </FormRow>
                ))}
              </SectionCard>

              <div style={{ backgroundColor: '#fff7ed', border: '1px solid #fed7aa', borderRadius: '6px', padding: '10px 14px', display: 'flex', gap: '8px' }}>
                <AlertTriangle size={14} style={{ color: '#d97706', flexShrink: 0, marginTop: '1px' }} />
                <div style={{ fontSize: '12px', color: '#92400e' }}>
                  <strong>Rappel :</strong> Les notifications SMS sont soumises à validation de l'opérateur télécom ivoirien. Assurez-vous que le contrat API SMS est actif avant d'activer ce canal.
                </div>
              </div>
            </>
          )}

          {/* ── Synchronisation ── */}
          {tab === 'sync' && (
            <>
              <SectionCard title="Plateformes connectées — Écosystème Mon Artisan" accent="#2563eb">
                {[
                  { label: 'Mon Artisan', desc: 'Annuaire public des artisans ivoiriens', value: monArtisan, set: setMonArtisan, color: '#1e6b40' },
                  { label: 'Mon Artisan Pro', desc: 'Interface professionnelle artisan (compte Pro)', value: monArtisanPro, set: setMonArtisanPro, color: '#2563eb' },
                  { label: 'Mon Artisan Pro Business', desc: 'Module entreprise artisanale (B2B)', value: monArtisanProBusiness, set: setMonArtisanProBusiness, color: '#7c4a2d' },
                ].map(s => (
                  <FormRow key={s.label} label={s.label} desc={s.desc}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <Toggle checked={s.value} onChange={s.set} />
                      <span style={{ fontSize: '11px', fontWeight: 600, color: s.value ? '#1e6b40' : '#8490a0' }}>
                        {s.value ? '● Connecté' : '○ Déconnecté'}
                      </span>
                    </div>
                  </FormRow>
                ))}
                <FormRow label="Intervalle de synchronisation" desc="Fréquence en minutes pour la synchro automatique">
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <Inp value={intervalleSync} onChange={setIntervalleSync} type="number" />
                    <span style={{ fontSize: '12px', color: '#8490a0' }}>minutes</span>
                  </div>
                </FormRow>
              </SectionCard>

              <SectionCard title="Statut de synchronisation — Temps réel">
                {[
                  { label: 'Mon Artisan',              actif: monArtisan,              derniere: '22/04/2025 09:28', statut: 'OK',       nbSync: 847 },
                  { label: 'Mon Artisan Pro',           actif: monArtisanPro,           derniere: '22/04/2025 09:15', statut: 'OK',       nbSync: 312 },
                  { label: 'Mon Artisan Pro Business',  actif: monArtisanProBusiness,   derniere: '—',               statut: 'INACTIF',  nbSync: 0 },
                ].map(s => (
                  <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #f0f2f5' }}>
                    <div>
                      <div style={{ fontSize: '12px', fontWeight: 600, color: '#1e2329' }}>{s.label}</div>
                      <div style={{ fontSize: '11px', color: '#8490a0' }}>Dernière synchro : {s.derniere}</div>
                    </div>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <span style={{ fontSize: '11px', color: '#5a6478' }}>{s.nbSync} objets synchronisés</span>
                      <span style={{ fontSize: '11px', fontWeight: 700, backgroundColor: s.statut === 'OK' ? '#daf0e6' : '#f0f2f5', color: s.statut === 'OK' ? '#1e6b40' : '#8490a0', padding: '2px 8px', borderRadius: '4px' }}>
                        {s.statut === 'OK' ? '✓ Sync OK' : '○ Inactif'}
                      </span>
                    </div>
                  </div>
                ))}
              </SectionCard>
            </>
          )}

        </div>
      </div>
    </div>
  );
}
