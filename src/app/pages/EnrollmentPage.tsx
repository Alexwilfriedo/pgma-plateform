import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Plus, Search, Eye, Edit2, ChevronDown, X, ChevronRight, User, Briefcase, MapPin, FileText, AlertCircle, CheckCircle } from 'lucide-react';
import { Topbar } from '../components/layout/Topbar';
import { StatusBadge } from '../components/ui/StatusBadge';
import { artisans } from '../data/mockData';
import type { DossierStatus } from '../types';

// ─── Nouveau Dossier Modal ────────────────────────────────────────────────────

type FormStep = 'identite' | 'metier' | 'localisation' | 'documents' | 'recapitulatif';

const STEPS: { key: FormStep; label: string; icon: React.ElementType }[] = [
  { key: 'identite', label: 'Identité', icon: User },
  { key: 'metier', label: 'Métier', icon: Briefcase },
  { key: 'localisation', label: 'Localisation', icon: MapPin },
  { key: 'documents', label: 'Documents', icon: FileText },
  { key: 'recapitulatif', label: 'Récapitulatif', icon: CheckCircle },
];

const METIERS = [
  'Menuiserie', 'Ébénisterie', 'Mécanique automobile', 'Électricité bâtiment',
  'Plomberie – Sanitaire', 'Maçonnerie – Carrelage', 'Soudure – Ferronnerie',
  'Couture – Broderie', 'Coiffure – Esthétique', 'Tissage artisanal',
  'Teinturerie – Batik', 'Bijouterie artisanale', 'Poterie – Céramique',
  'Climatisation – Froid', 'Peinture bâtiment', 'Menuiserie aluminium',
  'Cordonnerie', 'Vannerie – Osier', 'Sculpture sur bois', 'Autres',
];

const SECTEURS: Record<string, string> = {
  'Menuiserie': 'Bois & Ameublement',
  'Ébénisterie': 'Bois & Ameublement',
  'Sculpture sur bois': 'Bois & Ameublement',
  'Mécanique automobile': 'Transport & Mécanique',
  'Électricité bâtiment': 'BTP & Construction',
  'Plomberie – Sanitaire': 'BTP & Construction',
  'Maçonnerie – Carrelage': 'BTP & Construction',
  'Peinture bâtiment': 'BTP & Construction',
  'Menuiserie aluminium': 'BTP & Construction',
  'Soudure – Ferronnerie': 'Métaux & Ferronnerie',
  'Bijouterie artisanale': 'Métaux précieux & Bijouterie',
  'Couture – Broderie': 'Textile & Habillement',
  'Coiffure – Esthétique': 'Beauté & Bien-être',
  'Tissage artisanal': 'Textile & Habillement',
  'Teinturerie – Batik': 'Textile & Habillement',
  'Poterie – Céramique': 'Argile & Céramique',
  'Climatisation – Froid': 'Équipement & Technique',
  'Cordonnerie': 'Cuir & Maroquinerie',
  'Vannerie – Osier': 'Artisanat végétal',
  'Autres': 'Autre',
};

const PREFECTURES = [
  'Abidjan', 'Yamoussoukro', 'Bouaké', 'San-Pédro', 'Korhogo',
  'Daloa', 'Gagnoa', 'Man', 'Abengourou', 'Bondoukou',
  'Divo', 'Agboville', 'Soubré', 'Odienné', 'Séguéla',
];

interface FormData {
  nom: string; prenom: string; dateNaissance: string; sexe: string;
  telephone: string; email: string; cni: string;
  metierPrincipal: string; secteurActivite: string; specialites: string;
  niveauFormation: string; experienceAnnees: string;
  commune: string; prefecture: string; region: string;
  cniJoint: boolean; photoJointe: boolean; attestationJointe: boolean;
  prioritaire: boolean; notes: string;
}

const emptyForm: FormData = {
  nom: '', prenom: '', dateNaissance: '', sexe: '',
  telephone: '', email: '', cni: '',
  metierPrincipal: '', secteurActivite: '', specialites: '',
  niveauFormation: '', experienceAnnees: '',
  commune: '', prefecture: '', region: '',
  cniJoint: false, photoJointe: false, attestationJointe: false,
  prioritaire: false, notes: '',
};

function Input({ label, value, onChange, placeholder, type = 'text', required }: {
  label: string; value: string; onChange: (v: string) => void;
  placeholder?: string; type?: string; required?: boolean;
}) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#3d4554', marginBottom: '4px' }}>
        {label} {required && <span style={{ color: '#c0392b' }}>*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: '100%', padding: '8px 10px', border: '1px solid #d0d5de',
          borderRadius: '5px', fontSize: '12px', backgroundColor: '#fff',
          outline: 'none', boxSizing: 'border-box', color: '#1e2329',
        }}
        onFocus={e => { e.target.style.borderColor = '#1e6b40'; e.target.style.boxShadow = '0 0 0 2px rgba(30,107,64,0.08)'; }}
        onBlur={e => { e.target.style.borderColor = '#d0d5de'; e.target.style.boxShadow = 'none'; }}
      />
    </div>
  );
}

function Select({ label, value, onChange, options, required }: {
  label: string; value: string; onChange: (v: string) => void;
  options: { value: string; label: string }[]; required?: boolean;
}) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#3d4554', marginBottom: '4px' }}>
        {label} {required && <span style={{ color: '#c0392b' }}>*</span>}
      </label>
      <div style={{ position: 'relative' }}>
        <select
          value={value}
          onChange={e => onChange(e.target.value)}
          style={{
            width: '100%', padding: '8px 28px 8px 10px', border: '1px solid #d0d5de',
            borderRadius: '5px', fontSize: '12px', backgroundColor: '#fff',
            outline: 'none', boxSizing: 'border-box', appearance: 'none', color: '#1e2329', cursor: 'pointer',
          }}
        >
          <option value="">— Sélectionner —</option>
          {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <ChevronDown size={12} style={{ position: 'absolute', right: '9px', top: '50%', transform: 'translateY(-50%)', color: '#8490a0', pointerEvents: 'none' }} />
      </div>
    </div>
  );
}

function NewDossierModal({ onClose, onSaved }: { onClose: () => void; onSaved: () => void }) {
  const [step, setStep] = useState<FormStep>('identite');
  const [form, setForm] = useState<FormData>(emptyForm);
  const [submitType, setSubmitType] = useState<'brouillon' | 'soumettre' | null>(null);
  const [done, setDone] = useState(false);

  const stepIndex = STEPS.findIndex(s => s.key === step);

  const update = (field: keyof FormData, val: string | boolean) =>
    setForm(prev => ({ ...prev, [field]: val }));

  const handleMetierChange = (v: string) => {
    update('metierPrincipal', v);
    update('secteurActivite', SECTEURS[v] || '');
  };

  const handlePrefChange = (v: string) => {
    update('prefecture', v);
    const regionMap: Record<string, string> = {
      'Abidjan': 'District Autonome d\'Abidjan',
      'Yamoussoukro': 'District Autonome de Yamoussoukro',
      'Bouaké': 'Gbêkê',
      'San-Pédro': 'San-Pédro',
      'Korhogo': 'Poro',
      'Daloa': 'Haut-Sassandra',
      'Gagnoa': 'Gôh',
      'Man': 'Tonkpi',
      'Abengourou': 'Indénié-Djuablin',
      'Bondoukou': 'Gontougo',
      'Divo': 'Lôh-Djiboua',
      'Agboville': 'Agnéby-Tiassa',
      'Soubré': 'Nawa',
      'Odienné': 'Kabadougou',
      'Séguéla': 'Worodougou',
    };
    update('region', regionMap[v] || '');
  };

  const newDosNumber = `DOS-2025-${String(artisans.length + 1 + 142).padStart(5, '0')}`;

  if (done) {
    return (
      <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
        <div style={{ backgroundColor: '#fff', borderRadius: '8px', padding: '40px', width: '420px', textAlign: 'center', boxShadow: '0 8px 32px rgba(0,0,0,0.18)' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#daf0e6', border: '2px solid #1e6b40', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
            <CheckCircle size={22} style={{ color: '#1e6b40' }} />
          </div>
          <h2 style={{ fontSize: '17px', fontWeight: 700, color: '#1e2329', marginBottom: '8px' }}>
            {submitType === 'brouillon' ? 'Brouillon enregistré' : 'Dossier soumis'}
          </h2>
          <div style={{ fontSize: '13px', color: '#5a6478', marginBottom: '6px' }}>
            Numéro de dossier attribué :
          </div>
          <div style={{ fontFamily: 'monospace', fontSize: '15px', fontWeight: 700, color: '#1e6b40', marginBottom: '20px' }}>
            {newDosNumber}
          </div>
          <div style={{ fontSize: '12px', color: '#5a6478', marginBottom: '24px' }}>
            {submitType === 'brouillon'
              ? 'Le brouillon est accessible depuis la liste des dossiers. Vous pouvez le compléter et le soumettre ultérieurement.'
              : `Le dossier de ${form.prenom} ${form.nom} a été soumis à la file de validation. Un agent de validation prendra en charge ce dossier.`}
          </div>
          <button
            onClick={() => { setDone(false); onSaved(); }}
            style={{ width: '100%', padding: '10px', backgroundColor: '#1e6b40', color: '#fff', border: 'none', borderRadius: '5px', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}
          >
            Fermer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.45)', display: 'flex', alignItems: 'flex-start', justifyContent: 'flex-end', zIndex: 1000 }}>
      <div
        style={{ backgroundColor: '#fff', width: '580px', height: '100vh', display: 'flex', flexDirection: 'column', boxShadow: '-4px 0 24px rgba(0,0,0,0.14)' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #e0e3e8', backgroundColor: '#0f2d1a', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
          <div>
            <div style={{ color: '#52b87a', fontSize: '10px', fontWeight: 600, letterSpacing: '0.07em', marginBottom: '2px' }}>ENRÔLEMENT — NOUVEAU DOSSIER</div>
            <div style={{ color: '#fff', fontSize: '14px', fontWeight: 600 }}>Création dossier artisan</div>
          </div>
          <button onClick={onClose} style={{ width: '30px', height: '30px', border: 'none', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '5px', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <X size={14} />
          </button>
        </div>

        {/* Stepper */}
        <div style={{ padding: '12px 20px', borderBottom: '1px solid #e0e3e8', display: 'flex', gap: '0', backgroundColor: '#f7f8fa', flexShrink: 0 }}>
          {STEPS.map((s, idx) => {
            const Icon = s.icon;
            const isActive = s.key === step;
            const isDone = idx < stepIndex;
            return (
              <React.Fragment key={s.key}>
                <button
                  onClick={() => { if (idx <= stepIndex) setStep(s.key); }}
                  disabled={idx > stepIndex}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '5px', padding: '5px 8px',
                    backgroundColor: isActive ? '#1e6b40' : isDone ? '#daf0e6' : 'transparent',
                    border: 'none', borderRadius: '4px', cursor: idx <= stepIndex ? 'pointer' : 'default',
                    color: isActive ? '#fff' : isDone ? '#1a5c38' : '#8490a0',
                  }}
                >
                  <Icon size={12} />
                  <span style={{ fontSize: '11px', fontWeight: isActive ? 600 : 400 }}>{s.label}</span>
                </button>
                {idx < STEPS.length - 1 && (
                  <ChevronRight size={12} style={{ color: '#d0d5de', margin: '0 2px', alignSelf: 'center', flexShrink: 0 }} />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>

          {/* Anti-doublon notice */}
          {step === 'identite' && (
            <div style={{ backgroundColor: '#fef3c7', border: '1px solid #fed7aa', borderRadius: '5px', padding: '9px 12px', marginBottom: '16px', display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
              <AlertCircle size={13} style={{ color: '#d97706', marginTop: '1px', flexShrink: 0 }} />
              <div style={{ fontSize: '11px', color: '#92400e' }}>
                <strong>Vérification anti-doublon :</strong> Recherchez d'abord l'artisan dans la liste avant de créer un nouveau dossier afin d'éviter les doublons.
              </div>
            </div>
          )}

          {/* Step: Identité */}
          {step === 'identite' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#8b5e3c', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>Informations personnelles</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <Input label="Nom de famille" value={form.nom} onChange={v => update('nom', v)} placeholder="KONATÉ" required />
                <Input label="Prénom(s)" value={form.prenom} onChange={v => update('prenom', v)} placeholder="Moussa" required />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <Input label="Date de naissance" value={form.dateNaissance} onChange={v => update('dateNaissance', v)} type="date" required />
                <Select label="Sexe" value={form.sexe} onChange={v => update('sexe', v)} options={[{ value: 'M', label: 'Masculin' }, { value: 'F', label: 'Féminin' }]} required />
              </div>
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#8b5e3c', textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: '6px' }}>Coordonnées</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <Input label="Téléphone" value={form.telephone} onChange={v => update('telephone', v)} placeholder="+224 6XX XX XX XX" required />
                <Input label="Email" value={form.email} onChange={v => update('email', v)} placeholder="artisan@example.com" type="email" />
              </div>
              <Input label="Numéro CNI / Pièce d'identité" value={form.cni} onChange={v => update('cni', v)} placeholder="GN-XXXXXXX" />
            </div>
          )}

          {/* Step: Métier */}
          {step === 'metier' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#8b5e3c', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>Activité artisanale</div>
              <Select
                label="Métier principal"
                value={form.metierPrincipal}
                onChange={handleMetierChange}
                options={METIERS.map(m => ({ value: m, label: m }))}
                required
              />
              <Input label="Secteur d'activité (rempli automatiquement)" value={form.secteurActivite} onChange={v => update('secteurActivite', v)} />
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#3d4554', marginBottom: '4px' }}>
                  Spécialités <span style={{ color: '#8490a0', fontWeight: 400 }}>(séparées par des virgules)</span>
                </label>
                <textarea
                  value={form.specialites}
                  onChange={e => update('specialites', e.target.value)}
                  placeholder="Ex: Menuiserie d'intérieur, Ébénisterie, Restauration de meubles…"
                  style={{ width: '100%', padding: '8px 10px', border: '1px solid #d0d5de', borderRadius: '5px', fontSize: '12px', height: '70px', resize: 'vertical', boxSizing: 'border-box', outline: 'none', fontFamily: 'inherit', color: '#1e2329' }}
                  onFocus={e => { e.target.style.borderColor = '#1e6b40'; }}
                  onBlur={e => { e.target.style.borderColor = '#d0d5de'; }}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <Select
                  label="Niveau de formation"
                  value={form.niveauFormation}
                  onChange={v => update('niveauFormation', v)}
                  options={[
                    { value: 'Sans diplôme', label: 'Sans diplôme' },
                    { value: 'Formation artisanale', label: 'Formation artisanale' },
                    { value: 'CAP', label: 'CAP' },
                    { value: 'BEP', label: 'BEP' },
                    { value: 'Baccalauréat', label: 'Baccalauréat' },
                    { value: 'Brevet professionnel', label: 'Brevet professionnel' },
                  ]}
                />
                <Input label="Années d'expérience" value={form.experienceAnnees} onChange={v => update('experienceAnnees', v)} type="number" placeholder="0" />
              </div>
            </div>
          )}

          {/* Step: Localisation */}
          {step === 'localisation' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#8b5e3c', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>Localisation géographique</div>
              <Select
                label="Préfecture"
                value={form.prefecture}
                onChange={handlePrefChange}
                options={PREFECTURES.map(p => ({ value: p, label: p }))}
                required
              />
              <Select label="Région (remplie automatiquement)" value={form.region} onChange={v => update('region', v)} options={[]} />
              <Input label="Commune / Quartier" value={form.commune} onChange={v => update('commune', v)} placeholder="Ex: Yopougon, Cocody, Treichville, Adjamé…" required />
            </div>
          )}

          {/* Step: Documents */}
          {step === 'documents' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#8b5e3c', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>Pièces justificatives</div>
              {[
                { key: 'cniJoint' as keyof FormData, label: 'Copie CNI recto-verso', required: true, desc: 'Lisible, récent (moins de 5 ans)' },
                { key: 'photoJointe' as keyof FormData, label: "Photo d'identité récente", required: true, desc: 'Fond blanc, moins de 6 mois' },
                { key: 'attestationJointe' as keyof FormData, label: 'Attestation de résidence', required: true, desc: 'Délivrée par la mairie ou le chef de quartier' },
              ].map(doc => (
                <div
                  key={doc.key}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '12px 14px', backgroundColor: form[doc.key] ? '#f0faf4' : '#f7f8fa',
                    border: `1px solid ${form[doc.key] ? '#a0d8b8' : '#e0e3e8'}`, borderRadius: '5px',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '12px', fontWeight: 500, color: '#1e2329' }}>
                      {doc.label}
                      {doc.required && <span style={{ color: '#c0392b', marginLeft: '4px', fontSize: '10px' }}>REQUIS</span>}
                    </div>
                    <div style={{ fontSize: '10px', color: '#8490a0', marginTop: '2px' }}>{doc.desc}</div>
                  </div>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={!!form[doc.key]}
                      onChange={e => update(doc.key, e.target.checked)}
                      style={{ width: '14px', height: '14px', accentColor: '#1e6b40' }}
                    />
                    <span style={{ fontSize: '11px', color: form[doc.key] ? '#1e6b40' : '#5a6478', fontWeight: 500 }}>
                      {form[doc.key] ? 'Joint ✓' : 'À joindre'}
                    </span>
                  </label>
                </div>
              ))}

              <div style={{ marginTop: '8px' }}>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#3d4554', marginBottom: '4px' }}>Notes / Observations</label>
                <textarea
                  value={form.notes}
                  onChange={e => update('notes', e.target.value)}
                  placeholder="Informations complémentaires pour l'agent de validation…"
                  style={{ width: '100%', padding: '8px 10px', border: '1px solid #d0d5de', borderRadius: '5px', fontSize: '12px', height: '80px', resize: 'vertical', boxSizing: 'border-box', outline: 'none', fontFamily: 'inherit', color: '#1e2329' }}
                />
              </div>

              <div
                style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 14px', backgroundColor: '#fdecea', border: '1px solid #f5c6c2', borderRadius: '5px', cursor: 'pointer' }}
                onClick={() => update('prioritaire', !form.prioritaire)}
              >
                <input
                  type="checkbox"
                  checked={form.prioritaire}
                  onChange={e => update('prioritaire', e.target.checked)}
                  style={{ width: '14px', height: '14px', accentColor: '#c0392b' }}
                />
                <div>
                  <div style={{ fontSize: '12px', fontWeight: 600, color: '#9b1c1c' }}>Marquer comme prioritaire</div>
                  <div style={{ fontSize: '10px', color: '#c0392b' }}>Ce dossier remontera en haut de la file de validation</div>
                </div>
              </div>
            </div>
          )}

          {/* Step: Récapitulatif */}
          {step === 'recapitulatif' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ backgroundColor: '#f0faf4', border: '1px solid #a0d8b8', borderRadius: '6px', padding: '12px 14px' }}>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#1a5c38', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>N° de dossier attribué</div>
                <div style={{ fontFamily: 'monospace', fontSize: '16px', fontWeight: 700, color: '#1e6b40' }}>{newDosNumber}</div>
              </div>

              {[
                {
                  title: 'Identité', items: [
                    { l: 'Nom complet', v: `${form.prenom} ${form.nom}` || '—' },
                    { l: 'Naissance', v: form.dateNaissance ? new Date(form.dateNaissance).toLocaleDateString('fr-FR') : '—' },
                    { l: 'Sexe', v: form.sexe === 'M' ? 'Masculin' : form.sexe === 'F' ? 'Féminin' : '—' },
                    { l: 'Téléphone', v: form.telephone || '—' },
                    { l: 'CNI', v: form.cni || '—' },
                  ]
                },
                {
                  title: 'Métier', items: [
                    { l: 'Métier', v: form.metierPrincipal || '—' },
                    { l: 'Secteur', v: form.secteurActivite || '—' },
                    { l: 'Expérience', v: form.experienceAnnees ? `${form.experienceAnnees} ans` : '—' },
                    { l: 'Formation', v: form.niveauFormation || '—' },
                  ]
                },
                {
                  title: 'Localisation', items: [
                    { l: 'Commune', v: form.commune || '—' },
                    { l: 'Préfecture', v: form.prefecture || '—' },
                    { l: 'Région', v: form.region || '—' },
                  ]
                },
              ].map(section => (
                <div key={section.title} style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', overflow: 'hidden' }}>
                  <div style={{ padding: '8px 12px', backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8', fontSize: '11px', fontWeight: 700, color: '#8b5e3c', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {section.title}
                  </div>
                  {section.items.map(item => (
                    <div key={item.l} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 12px', borderBottom: '1px solid #f0f2f5' }}>
                      <span style={{ fontSize: '11px', color: '#5a6478' }}>{item.l}</span>
                      <span style={{ fontSize: '11px', fontWeight: 500, color: '#1e2329' }}>{item.v}</span>
                    </div>
                  ))}
                </div>
              ))}

              <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', padding: '10px 12px' }}>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#8b5e3c', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>Documents joints</div>
                {[
                  { l: 'Copie CNI', v: form.cniJoint },
                  { l: "Photo d'identité", v: form.photoJointe },
                  { l: 'Attestation de résidence', v: form.attestationJointe },
                ].map(d => (
                  <div key={d.l} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', borderBottom: '1px solid #f0f2f5' }}>
                    <span style={{ fontSize: '11px', color: '#5a6478' }}>{d.l}</span>
                    <span style={{ fontSize: '11px', fontWeight: 600, color: d.v ? '#1e6b40' : '#c0392b' }}>
                      {d.v ? '✓ Joint' : '✗ Absent'}
                    </span>
                  </div>
                ))}
              </div>

              {form.prioritaire && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', backgroundColor: '#fdecea', border: '1px solid #f5c6c2', borderRadius: '5px' }}>
                  <AlertCircle size={13} style={{ color: '#c0392b' }} />
                  <span style={{ fontSize: '12px', color: '#9b1c1c', fontWeight: 600 }}>Dossier marqué PRIORITAIRE</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{ padding: '14px 20px', borderTop: '1px solid #e0e3e8', backgroundColor: '#f7f8fa', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
          <div style={{ display: 'flex', gap: '8px' }}>
            {stepIndex > 0 && (
              <button
                onClick={() => setStep(STEPS[stepIndex - 1].key)}
                style={{ padding: '7px 14px', border: '1px solid #d0d5de', borderRadius: '5px', backgroundColor: '#fff', fontSize: '12px', cursor: 'pointer', color: '#3d4554' }}
              >
                ← Précédent
              </button>
            )}
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            {step === 'recapitulatif' ? (
              <>
                <button
                  onClick={() => { setSubmitType('brouillon'); setDone(true); }}
                  style={{ padding: '7px 14px', border: '1px solid #d0d5de', borderRadius: '5px', backgroundColor: '#fff', fontSize: '12px', cursor: 'pointer', color: '#3d4554', fontWeight: 500 }}
                >
                  Enregistrer brouillon
                </button>
                <button
                  onClick={() => { setSubmitType('soumettre'); setDone(true); }}
                  disabled={!form.nom || !form.prenom || !form.metierPrincipal}
                  style={{
                    padding: '7px 18px', border: 'none', borderRadius: '5px',
                    backgroundColor: (!form.nom || !form.prenom || !form.metierPrincipal) ? '#a0d8b8' : '#1e6b40',
                    color: '#fff', fontSize: '12px', fontWeight: 600, cursor: (!form.nom || !form.prenom || !form.metierPrincipal) ? 'not-allowed' : 'pointer',
                  }}
                >
                  Soumettre le dossier →
                </button>
              </>
            ) : (
              <button
                onClick={() => setStep(STEPS[stepIndex + 1].key)}
                style={{ padding: '7px 18px', border: 'none', borderRadius: '5px', backgroundColor: '#1e6b40', color: '#fff', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
              >
                Suivant →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Page principale ──────────────────────────────────────────────────────────

export function EnrollmentPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<DossierStatus | 'TOUS'>('TOUS');
  const [showNewForm, setShowNewForm] = useState(false);

  const statusOptions: { value: DossierStatus | 'TOUS'; label: string }[] = [
    { value: 'TOUS', label: 'Tous les statuts' },
    { value: 'BROUILLON', label: 'Brouillon' },
    { value: 'SOUMIS', label: 'Soumis' },
    { value: 'EN_VALIDATION', label: 'En validation' },
    { value: 'A_CORRIGER', label: 'À corriger' },
    { value: 'VALIDE', label: 'Validé' },
    { value: 'REJETE', label: 'Rejeté' },
  ];

  const filtered = artisans.filter(a => {
    const q = search.toLowerCase();
    const matchSearch = !search ||
      a.nom.toLowerCase().includes(q) ||
      a.prenom.toLowerCase().includes(q) ||
      a.numeroDossier.toLowerCase().includes(q) ||
      a.metierPrincipal.toLowerCase().includes(q) ||
      a.localisation.prefecture.toLowerCase().includes(q);
    const matchStatus = statusFilter === 'TOUS' || a.dossierStatus === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar
        breadcrumb={['PGMA', 'Enrôlement', 'Dossiers artisans']}
        actions={
          <button
            onClick={() => setShowNewForm(true)}
            style={{
              display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 14px',
              backgroundColor: '#1e6b40', color: '#ffffff', border: 'none', borderRadius: '5px',
              fontSize: '12px', fontWeight: 600, cursor: 'pointer',
            }}
          >
            <Plus size={13} /> Nouveau dossier
          </button>
        }
      />

      <div style={{ flex: 1, padding: '20px 24px', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
          <div>
            <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#1e2329', marginBottom: '4px' }}>Dossiers artisans</h1>
            <p style={{ fontSize: '12px', color: '#5a6478' }}>{artisans.length} artisan(s) enregistré(s) · {filtered.length} affiché(s)</p>
          </div>
        </div>

        {/* Anti-doublon search bar */}
        <div
          style={{
            backgroundColor: '#f0faf4', border: '1px solid #a0d8b8', borderRadius: '6px',
            padding: '12px 16px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '12px',
          }}
        >
          <div style={{ fontSize: '12px', fontWeight: 600, color: '#1a5c38', whiteSpace: 'nowrap' }}>
            🔍 Vérification anti-doublon
          </div>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={13} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#8490a0' }} />
            <input
              type="text"
              placeholder="Rechercher par nom, prénom, CNI ou téléphone avant de créer un nouveau dossier…"
              style={{
                width: '100%', padding: '7px 10px 7px 30px', border: '1px solid #a0d8b8',
                borderRadius: '5px', fontSize: '12px', backgroundColor: '#ffffff',
                outline: 'none', boxSizing: 'border-box',
              }}
            />
          </div>
          <button
            style={{
              padding: '7px 16px', backgroundColor: '#1e6b40', color: '#fff', border: 'none',
              borderRadius: '5px', fontSize: '12px', fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap',
            }}
          >
            Vérifier
          </button>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '14px', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <Search size={13} style={{ position: 'absolute', left: '9px', top: '50%', transform: 'translateY(-50%)', color: '#8490a0' }} />
            <input
              type="text"
              placeholder="Filtrer la liste…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ padding: '7px 10px 7px 28px', border: '1px solid #d0d5de', borderRadius: '5px', fontSize: '12px', width: '240px', outline: 'none', backgroundColor: '#ffffff' }}
            />
          </div>
          <div style={{ position: 'relative' }}>
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value as DossierStatus | 'TOUS')}
              style={{ padding: '7px 30px 7px 10px', border: '1px solid #d0d5de', borderRadius: '5px', fontSize: '12px', appearance: 'none', backgroundColor: '#ffffff', cursor: 'pointer', outline: 'none', color: '#1e2329' }}
            >
              {statusOptions.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <ChevronDown size={12} style={{ position: 'absolute', right: '9px', top: '50%', transform: 'translateY(-50%)', color: '#8490a0', pointerEvents: 'none' }} />
          </div>
          <span style={{ fontSize: '11px', color: '#8490a0', marginLeft: 'auto' }}>
            {filtered.length} résultat(s)
          </span>
        </div>

        {/* Table */}
        <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8' }}>
                {['N° Dossier', 'Artisan', 'Métier principal', 'Localisation', 'Exp.', 'Statut dossier', 'Statut public', 'Sync', 'Date création', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '8px 12px', textAlign: 'left', fontWeight: 600, color: '#5a6478', fontSize: '11px', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((a, i) => (
                <tr
                  key={a.id}
                  style={{ borderBottom: i < filtered.length - 1 ? '1px solid #f0f2f5' : 'none', cursor: 'pointer' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#f7f8fa'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = ''}
                >
                  <td style={{ padding: '8px 12px', color: '#1e6b40', fontFamily: 'monospace', fontSize: '11px', fontWeight: 600 }}>{a.numeroDossier}</td>
                  <td style={{ padding: '8px 12px' }}>
                    <div style={{ fontWeight: 600, color: '#1e2329' }}>{a.prenom} {a.nom}</div>
                    <div style={{ fontSize: '10px', color: '#8490a0' }}>{a.telephone}</div>
                  </td>
                  <td style={{ padding: '8px 12px' }}>
                    <div style={{ color: '#1e2329' }}>{a.metierPrincipal}</div>
                    <div style={{ fontSize: '10px', color: '#8b5e3c' }}>{a.secteurActivite}</div>
                  </td>
                  <td style={{ padding: '8px 12px', color: '#5a6478' }}>
                    <div>{a.localisation.commune}</div>
                    <div style={{ fontSize: '10px', color: '#8490a0' }}>{a.localisation.prefecture}</div>
                  </td>
                  <td style={{ padding: '8px 12px', color: '#5a6478', fontSize: '11px' }}>
                    {a.experienceAnnees ? `${a.experienceAnnees} ans` : '—'}
                  </td>
                  <td style={{ padding: '8px 12px' }}><StatusBadge variant="dossier" value={a.dossierStatus} /></td>
                  <td style={{ padding: '8px 12px' }}><StatusBadge variant="public" value={a.publicStatus} /></td>
                  <td style={{ padding: '8px 12px' }}><StatusBadge variant="sync" value={a.syncStatus} /></td>
                  <td style={{ padding: '8px 12px', color: '#5a6478', fontSize: '11px', whiteSpace: 'nowrap' }}>
                    {new Date(a.dateCreation).toLocaleDateString('fr-FR')}
                  </td>
                  <td style={{ padding: '8px 12px' }}>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <button
                        onClick={() => navigate(`/dossiers/${a.id}`)}
                        title="Voir"
                        style={{ width: '26px', height: '26px', border: '1px solid #d0d5de', borderRadius: '4px', backgroundColor: '#ffffff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      >
                        <Eye size={12} color="#5a6478" />
                      </button>
                      <button
                        title="Modifier"
                        style={{ width: '26px', height: '26px', border: '1px solid #a0d8b8', borderRadius: '4px', backgroundColor: '#f0faf4', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      >
                        <Edit2 size={12} color="#1e6b40" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* New dossier modal */}
      {showNewForm && (
        <NewDossierModal
          onClose={() => setShowNewForm(false)}
          onSaved={() => setShowNewForm(false)}
        />
      )}
    </div>
  );
}