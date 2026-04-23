import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import {
  ArrowLeft, CheckCircle, RotateCcw, XCircle, Globe,
  EyeOff, User, Briefcase, MapPin, FileText, History,
  AlertTriangle, Phone, Mail, Calendar
} from 'lucide-react';
import { Topbar } from '../components/layout/Topbar';
import { StatusBadge } from '../components/ui/StatusBadge';
import { artisans } from '../data/mockData';

type TabType = 'identite' | 'metier' | 'documents' | 'historique' | 'decisions';

export function DossierDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>('identite');
  const [showConfirm, setShowConfirm] = useState<'valider' | 'rejeter' | 'corriger' | null>(null);
  const [motif, setMotif] = useState('');

  const artisan = artisans.find(a => a.id === id);
  if (!artisan) return (
    <div style={{ padding: '40px', textAlign: 'center', color: '#5a6478' }}>
      Dossier introuvable.
      <button onClick={() => navigate('/enrolement')} style={{ display: 'block', margin: '12px auto', color: '#1e6b40', border: 'none', background: 'none', cursor: 'pointer' }}>
        ← Retour à la liste
      </button>
    </div>
  );

  const tabs: { key: TabType; label: string; icon: React.ElementType }[] = [
    { key: 'identite', label: 'Identité', icon: User },
    { key: 'metier', label: 'Métier', icon: Briefcase },
    { key: 'documents', label: 'Documents', icon: FileText },
    { key: 'historique', label: 'Historique', icon: History },
    { key: 'decisions', label: 'Décisions', icon: CheckCircle },
  ];

  const canAct = ['SOUMIS', 'EN_VALIDATION', 'A_CORRIGER'].includes(artisan.dossierStatus);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar
        breadcrumb={['PGMA', 'Dossiers artisans', artisan.numeroDossier]}
        actions={
          <button
            onClick={() => navigate('/enrolement')}
            style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '6px 12px', border: '1px solid #e0e3e8', borderRadius: '5px', backgroundColor: '#ffffff', fontSize: '12px', cursor: 'pointer', color: '#3d4554' }}
          >
            <ArrowLeft size={12} /> Retour
          </button>
        }
      />

      <div style={{ flex: 1, padding: '20px 24px', overflowY: 'auto' }}>
        {/* Header card */}
        <div
          style={{
            backgroundColor: '#ffffff',
            border: '1px solid #e0e3e8',
            borderRadius: '6px',
            padding: '16px 20px',
            marginBottom: '16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
          }}
        >
          <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '8px',
                backgroundColor: '#1a5c38',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              {artisan.prenom[0]}{artisan.nom[0]}
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#1e2329' }}>{artisan.prenom} {artisan.nom}</h1>
                {artisan.prioritaire && (
                  <span style={{ fontSize: '10px', backgroundColor: '#fdecea', color: '#c0392b', padding: '2px 7px', borderRadius: '4px', fontWeight: 700 }}>PRIORITAIRE</span>
                )}
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
                <StatusBadge variant="dossier" value={artisan.dossierStatus} size="md" />
                <StatusBadge variant="public" value={artisan.publicStatus} size="md" />
                <StatusBadge variant="sync" value={artisan.syncStatus} size="md" />
              </div>
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '12px', color: '#5a6478', fontFamily: 'monospace' }}>{artisan.numeroDossier}</span>
                <span style={{ fontSize: '12px', color: '#5a6478' }}>· {artisan.metierPrincipal}</span>
                <span style={{ fontSize: '12px', color: '#5a6478' }}>· {artisan.localisation.prefecture}, {artisan.localisation.region}</span>
                <span style={{ fontSize: '12px', color: '#5a6478' }}>· Créé le {new Date(artisan.dateCreation).toLocaleDateString('fr-FR')}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          {canAct && (
            <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
              <button
                onClick={() => setShowConfirm('valider')}
                style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 14px', backgroundColor: '#1e6b40', color: '#fff', border: 'none', borderRadius: '5px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
              >
                <CheckCircle size={13} /> Valider
              </button>
              <button
                onClick={() => setShowConfirm('corriger')}
                style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 14px', backgroundColor: '#fff7ed', color: '#d97706', border: '1px solid #fed7aa', borderRadius: '5px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
              >
                <RotateCcw size={13} /> Corriger
              </button>
              <button
                onClick={() => setShowConfirm('rejeter')}
                style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 14px', backgroundColor: '#fdecea', color: '#c0392b', border: '1px solid #f5c6c2', borderRadius: '5px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
              >
                <XCircle size={13} /> Rejeter
              </button>
              {artisan.dossierStatus === 'VALIDE' && (
                <>
                  <button
                    style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 14px', backgroundColor: '#1e6b40', color: '#fff', border: 'none', borderRadius: '5px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
                  >
                    <Globe size={13} /> Publier
                  </button>
                  <button
                    style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 14px', backgroundColor: '#f0f2f5', color: '#5a6478', border: '1px solid #d0d5de', borderRadius: '5px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
                  >
                    <EyeOff size={13} /> Suspendre publication
                  </button>
                </>
              )}
            </div>
          )}
          {artisan.dossierStatus === 'VALIDE' && !canAct && (
            <div style={{ display: 'flex', gap: '8px' }}>
              {artisan.publicStatus !== 'PUBLIE' ? (
                <button
                  style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 14px', backgroundColor: '#1e6b40', color: '#fff', border: 'none', borderRadius: '5px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
                >
                  <Globe size={13} /> Publier
                </button>
              ) : (
                <button
                  style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 14px', backgroundColor: '#f0f2f5', color: '#5a6478', border: '1px solid #d0d5de', borderRadius: '5px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
                >
                  <EyeOff size={13} /> Suspendre
                </button>
              )}
            </div>
          )}
        </div>

        {/* Motif correction/rejet banner */}
        {artisan.motifCorrection && (
          <div style={{ backgroundColor: '#fff7ed', border: '1px solid #fed7aa', borderRadius: '6px', padding: '10px 14px', marginBottom: '12px', display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
            <AlertTriangle size={14} style={{ color: '#d97706', marginTop: '1px', flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: '11px', fontWeight: 700, color: '#92400e', marginBottom: '3px' }}>CORRECTION DEMANDÉE</div>
              <div style={{ fontSize: '12px', color: '#7c2d12' }}>{artisan.motifCorrection}</div>
            </div>
          </div>
        )}
        {artisan.motifRejet && (
          <div style={{ backgroundColor: '#fdecea', border: '1px solid #f5c6c2', borderRadius: '6px', padding: '10px 14px', marginBottom: '12px', display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
            <XCircle size={14} style={{ color: '#c0392b', marginTop: '1px', flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: '11px', fontWeight: 700, color: '#9b1c1c', marginBottom: '3px' }}>DOSSIER REJETÉ</div>
              <div style={{ fontSize: '12px', color: '#7f1d1d' }}>{artisan.motifRejet}</div>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '0', marginBottom: '16px', borderBottom: '2px solid #e0e3e8' }}>
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 16px',
                  border: 'none',
                  backgroundColor: 'transparent',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontWeight: activeTab === tab.key ? 600 : 400,
                  color: activeTab === tab.key ? '#1e6b40' : '#5a6478',
                  borderBottom: activeTab === tab.key ? '2px solid #1e6b40' : '2px solid transparent',
                  marginBottom: '-2px',
                  transition: 'all 0.12s',
                }}
              >
                <Icon size={13} /> {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab content */}
        {activeTab === 'identite' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', padding: '16px' }}>
              <h3 style={{ fontSize: '12px', fontWeight: 700, color: '#8b5e3c', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '14px' }}>Informations personnelles</h3>
              {[
                { label: 'Nom complet', value: `${artisan.prenom} ${artisan.nom}` },
                { label: 'Date de naissance', value: new Date(artisan.dateNaissance).toLocaleDateString('fr-FR') },
                { label: 'Sexe', value: artisan.sexe === 'M' ? 'Masculin' : 'Féminin' },
                { label: 'CNI', value: artisan.cni || '—' },
              ].map(row => (
                <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid #f0f2f5' }}>
                  <span style={{ fontSize: '12px', color: '#5a6478' }}>{row.label}</span>
                  <span style={{ fontSize: '12px', fontWeight: 500, color: '#1e2329' }}>{row.value}</span>
                </div>
              ))}
            </div>
            <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', padding: '16px' }}>
              <h3 style={{ fontSize: '12px', fontWeight: 700, color: '#8b5e3c', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '14px' }}>Coordonnées & Localisation</h3>
              {[
                { label: 'Téléphone', value: artisan.telephone, icon: Phone },
                { label: 'Email', value: artisan.email || '—', icon: Mail },
                { label: 'Commune', value: artisan.localisation.commune, icon: MapPin },
                { label: 'Préfecture', value: artisan.localisation.prefecture, icon: MapPin },
                { label: 'Région', value: artisan.localisation.region, icon: MapPin },
              ].map(row => {
                const Icon = row.icon;
                return (
                  <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderBottom: '1px solid #f0f2f5' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Icon size={11} style={{ color: '#8490a0' }} />
                      <span style={{ fontSize: '12px', color: '#5a6478' }}>{row.label}</span>
                    </div>
                    <span style={{ fontSize: '12px', fontWeight: 500, color: '#1e2329' }}>{row.value}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'metier' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', padding: '16px' }}>
              <h3 style={{ fontSize: '12px', fontWeight: 700, color: '#8b5e3c', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '14px' }}>Activité artisanale</h3>
              {[
                { label: 'Métier principal', value: artisan.metierPrincipal },
                { label: 'Secteur', value: artisan.secteurActivite },
                { label: 'Expérience', value: artisan.experienceAnnees ? `${artisan.experienceAnnees} ans` : '—' },
                { label: 'Formation', value: artisan.niveauFormation || '—' },
              ].map(row => (
                <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid #f0f2f5' }}>
                  <span style={{ fontSize: '12px', color: '#5a6478' }}>{row.label}</span>
                  <span style={{ fontSize: '12px', fontWeight: 500, color: '#1e2329' }}>{row.value}</span>
                </div>
              ))}
            </div>
            <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', padding: '16px' }}>
              <h3 style={{ fontSize: '12px', fontWeight: 700, color: '#8b5e3c', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '14px' }}>Spécialités</h3>
              {artisan.specialites.map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 0', borderBottom: '1px solid #f0f2f5' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#2d8653', flexShrink: 0 }} />
                  <span style={{ fontSize: '12px', color: '#1e2329' }}>{s}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'documents' && (
          <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', padding: '16px' }}>
            <h3 style={{ fontSize: '12px', fontWeight: 700, color: '#8b5e3c', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '14px' }}>Pièces justificatives</h3>
            {[
              { nom: 'Copie CNI recto-verso', statut: artisan.cni ? 'FOURNI' : 'MANQUANT', requis: true },
              { nom: 'Photo d\'identité récente', statut: 'FOURNI', requis: true },
              { nom: 'Attestation de résidence', statut: artisan.motifCorrection?.includes('attestation') ? 'MANQUANT' : 'FOURNI', requis: true },
              { nom: 'Justificatif de formation / diplôme', statut: artisan.niveauFormation ? 'FOURNI' : 'OPTIONNEL', requis: false },
              { nom: 'Photos de travaux ou produits', statut: 'FOURNI', requis: false },
            ].map(doc => (
              <div key={doc.nom} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 12px', marginBottom: '6px', backgroundColor: '#f7f8fa', borderRadius: '5px', border: '1px solid #e0e3e8' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FileText size={13} style={{ color: '#8490a0' }} />
                  <span style={{ fontSize: '12px', color: '#1e2329' }}>{doc.nom}</span>
                  {doc.requis && <span style={{ fontSize: '9px', color: '#c0392b', fontWeight: 600 }}>REQUIS</span>}
                </div>
                <span style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  color: doc.statut === 'FOURNI' ? '#1e6b40' : doc.statut === 'MANQUANT' ? '#c0392b' : '#8490a0',
                  backgroundColor: doc.statut === 'FOURNI' ? '#daf0e6' : doc.statut === 'MANQUANT' ? '#fdecea' : '#f0f2f5',
                  padding: '2px 8px',
                  borderRadius: '4px',
                }}>
                  {doc.statut === 'FOURNI' ? '✓ Fourni' : doc.statut === 'MANQUANT' ? '✗ Manquant' : '— Optionnel'}
                </span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'historique' && (
          <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', padding: '16px' }}>
            <h3 style={{ fontSize: '12px', fontWeight: 700, color: '#8b5e3c', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '14px' }}>Historique du dossier</h3>
            {[
              { date: artisan.dateSoumission || artisan.dateMaj, action: 'Dossier soumis', agent: artisan.agentEnrolement, color: '#3b82f6' },
              artisan.agentValidation && { date: artisan.dateMaj, action: 'Prise en charge validation', agent: artisan.agentValidation, color: '#f59e0b' },
              artisan.motifCorrection && { date: artisan.dateMaj, action: 'Correction demandée', agent: artisan.agentValidation, color: '#f97316' },
              artisan.dossierStatus === 'VALIDE' && { date: artisan.dateMaj, action: 'Dossier validé', agent: artisan.agentValidation, color: '#2d8653' },
              artisan.dossierStatus === 'REJETE' && { date: artisan.dateMaj, action: 'Dossier rejeté', agent: artisan.agentValidation, color: '#ef4444' },
              { date: artisan.dateCreation, action: 'Création du brouillon', agent: artisan.agentEnrolement, color: '#a8b0be' },
            ].filter(Boolean).map((evt: any, i) => (
              <div key={i} style={{ display: 'flex', gap: '12px', paddingBottom: '12px', marginBottom: '12px', borderBottom: '1px solid #f0f2f5' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: `${evt.color}20`, border: `2px solid ${evt.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <History size={13} style={{ color: evt.color }} />
                </div>
                <div>
                  <div style={{ fontSize: '12px', fontWeight: 600, color: '#1e2329' }}>{evt.action}</div>
                  <div style={{ fontSize: '11px', color: '#5a6478' }}>
                    {evt.agent && `Par ${evt.agent} · `}
                    {evt.date && new Date(evt.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'decisions' && (
          <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', padding: '16px' }}>
            <h3 style={{ fontSize: '12px', fontWeight: 700, color: '#8b5e3c', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '14px' }}>Journal des décisions</h3>
            <div style={{ fontSize: '12px', color: '#5a6478', padding: '20px', textAlign: 'center', backgroundColor: '#f7f8fa', borderRadius: '5px' }}>
              {artisan.dossierStatus === 'BROUILLON' ? 'Aucune décision — dossier en brouillon.' : 'Toutes les décisions prises sur ce dossier apparaissent ici.'}
            </div>
          </div>
        )}
      </div>

      {/* Confirm modal */}
      {showConfirm && (
        <div
          style={{
            position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.45)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
          }}
          onClick={() => setShowConfirm(null)}
        >
          <div
            style={{ backgroundColor: '#ffffff', borderRadius: '8px', padding: '24px', width: '440px', boxShadow: '0 8px 32px rgba(0,0,0,0.18)' }}
            onClick={e => e.stopPropagation()}
          >
            <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#1e2329', marginBottom: '8px' }}>
              {showConfirm === 'valider' ? 'Valider le dossier' : showConfirm === 'corriger' ? 'Demander une correction' : 'Rejeter le dossier'}
            </h2>
            <p style={{ fontSize: '13px', color: '#5a6478', marginBottom: '16px' }}>
              {showConfirm === 'valider'
                ? `Confirmer la validation du dossier ${artisan.numeroDossier} — ${artisan.prenom} ${artisan.nom} ?`
                : `Un motif est obligatoire pour cette action sur le dossier ${artisan.numeroDossier}.`}
            </p>
            {showConfirm !== 'valider' && (
              <textarea
                value={motif}
                onChange={e => setMotif(e.target.value)}
                placeholder={showConfirm === 'corriger' ? 'Précisez les corrections requises…' : 'Motif de rejet obligatoire…'}
                style={{
                  width: '100%',
                  padding: '9px',
                  border: '1px solid #d0d5de',
                  borderRadius: '5px',
                  fontSize: '12px',
                  height: '80px',
                  resize: 'vertical',
                  marginBottom: '14px',
                  boxSizing: 'border-box',
                  outline: 'none',
                  fontFamily: 'inherit',
                }}
              />
            )}
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setShowConfirm(null)}
                style={{ padding: '7px 16px', border: '1px solid #d0d5de', borderRadius: '5px', backgroundColor: '#ffffff', fontSize: '12px', cursor: 'pointer', color: '#3d4554' }}
              >
                Annuler
              </button>
              <button
                onClick={() => setShowConfirm(null)}
                disabled={showConfirm !== 'valider' && !motif.trim()}
                style={{
                  padding: '7px 16px',
                  border: 'none',
                  borderRadius: '5px',
                  backgroundColor: showConfirm === 'valider' ? '#1e6b40' : showConfirm === 'corriger' ? '#d97706' : '#c0392b',
                  color: '#ffffff',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: (showConfirm !== 'valider' && !motif.trim()) ? 'not-allowed' : 'pointer',
                  opacity: (showConfirm !== 'valider' && !motif.trim()) ? 0.5 : 1,
                }}
              >
                Confirmer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
