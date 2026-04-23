import React from 'react';
import type {
  DossierStatus, PublicStatus, CotisationStatus,
  CarteStatus, RattachementStatus, SyncStatus, UserRole
} from '../../types';

type BadgeVariant = 'dossier' | 'public' | 'cotisation' | 'carte' | 'rattachement' | 'sync' | 'role' | 'ventilation' | 'reversement';

interface StatusBadgeProps {
  variant: BadgeVariant;
  value: string;
  size?: 'sm' | 'md';
}

const configs: Record<BadgeVariant, Record<string, { label: string; bg: string; text: string; dot?: string }>> = {
  dossier: {
    BROUILLON:      { label: 'Brouillon',      bg: '#f0f2f5', text: '#5a6478', dot: '#a8b0be' },
    SOUMIS:         { label: 'Soumis',          bg: '#dbeafe', text: '#1d4ed8', dot: '#3b82f6' },
    EN_VALIDATION:  { label: 'En validation',   bg: '#fef3c7', text: '#92400e', dot: '#f59e0b' },
    A_CORRIGER:     { label: 'À corriger',      bg: '#fff7ed', text: '#c2410c', dot: '#f97316' },
    VALIDE:         { label: 'Validé',          bg: '#daf0e6', text: '#1a5c38', dot: '#2d8653' },
    REJETE:         { label: 'Rejeté',          bg: '#fdecea', text: '#9b1c1c', dot: '#ef4444' },
  },
  public: {
    NON_PUBLIE: { label: 'Non publié', bg: '#f0f2f5', text: '#5a6478', dot: '#a8b0be' },
    PUBLIE:     { label: 'Publié',     bg: '#daf0e6', text: '#1a5c38', dot: '#2d8653' },
    SUSPENDU:   { label: 'Suspendu',   bg: '#fdecea', text: '#9b1c1c', dot: '#ef4444' },
  },
  cotisation: {
    A_JOUR:             { label: 'À jour',          bg: '#daf0e6', text: '#1a5c38',  dot: '#2d8653' },
    EN_RETARD:          { label: 'En retard',        bg: '#fef3c7', text: '#92400e',  dot: '#f59e0b' },
    IMPAYEE:            { label: 'Impayée',          bg: '#fdecea', text: '#9b1c1c',  dot: '#ef4444' },
    PARTIELLEMENT_PAYEE:{ label: 'Part. payée',      bg: '#fff7ed', text: '#c2410c',  dot: '#f97316' },
    RAPPROCHEE:         { label: 'Rapprochée',       bg: '#ede9fe', text: '#4c1d95',  dot: '#7c3aed' },
    EN_ANOMALIE:        { label: 'Anomalie',         bg: '#fdecea', text: '#9b1c1c',  dot: '#ef4444' },
  },
  carte: {
    DEMANDEE:      { label: 'Demandée',      bg: '#dbeafe', text: '#1d4ed8', dot: '#3b82f6' },
    EN_PRODUCTION: { label: 'En production', bg: '#fef3c7', text: '#92400e', dot: '#f59e0b' },
    ACTIVE:        { label: 'Active',        bg: '#daf0e6', text: '#1a5c38', dot: '#2d8653' },
    SUSPENDUE:     { label: 'Suspendue',     bg: '#fdecea', text: '#9b1c1c', dot: '#ef4444' },
    EXPIREE:       { label: 'Expirée',       bg: '#f0f2f5', text: '#5a6478', dot: '#a8b0be' },
  },
  rattachement: {
    EN_ATTENTE: { label: 'En attente', bg: '#fef3c7', text: '#92400e', dot: '#f59e0b' },
    ACCEPTE:    { label: 'Accepté',    bg: '#daf0e6', text: '#1a5c38', dot: '#2d8653' },
    REFUSE:     { label: 'Refusé',     bg: '#fdecea', text: '#9b1c1c', dot: '#ef4444' },
    EXPIRE:     { label: 'Expiré',     bg: '#f0f2f5', text: '#5a6478', dot: '#a8b0be' },
  },
  sync: {
    OK:         { label: 'Synchronisé',   bg: '#daf0e6', text: '#1a5c38', dot: '#2d8653' },
    EN_ATTENTE: { label: 'En attente',    bg: '#fef3c7', text: '#92400e', dot: '#f59e0b' },
    ECHEC:      { label: 'Échec sync',    bg: '#fdecea', text: '#9b1c1c', dot: '#ef4444' },
  },
  role: {
    ADMINISTRATEUR:   { label: 'Administrateur',    bg: '#1e2329', text: '#ffffff', dot: '#ffffff' },
    SUPERVISEUR:      { label: 'Superviseur',        bg: '#1a5c38', text: '#ffffff', dot: '#52b87a' },
    AGENT_VALIDATION: { label: 'Agent validation',  bg: '#dbeafe', text: '#1d4ed8', dot: '#3b82f6' },
    AGENT_ENROLEMENT: { label: 'Agent enrôlement',  bg: '#eedccc', text: '#6b3515', dot: '#8b5e3c' },
  },
  ventilation: {
    NON_CALCULEE: { label: 'Non calculée', bg: '#f0f2f5', text: '#5a6478',  dot: '#a8b0be' },
    CALCULEE:     { label: 'Calculée',     bg: '#dbeafe', text: '#1d4ed8',  dot: '#3b82f6' },
    A_VALIDER:    { label: 'À valider',    bg: '#fef3c7', text: '#92400e',  dot: '#f59e0b' },
    VALIDEE:      { label: 'Validée',      bg: '#daf0e6', text: '#1a5c38',  dot: '#2d8653' },
    EN_ANOMALIE:  { label: 'Anomalie',     bg: '#fdecea', text: '#9b1c1c',  dot: '#ef4444' },
  },
  reversement: {
    A_REVERSER:            { label: 'À reverser',         bg: '#f0f2f5', text: '#3d4554',  dot: '#8490a0' },
    EN_PREPARATION:        { label: 'En préparation',     bg: '#fef3c7', text: '#92400e',  dot: '#f59e0b' },
    PROGRAMME:             { label: 'Programmé',          bg: '#dbeafe', text: '#1d4ed8',  dot: '#3b82f6' },
    REVERSE:               { label: 'Reversé ✓',          bg: '#daf0e6', text: '#1a5c38',  dot: '#2d8653' },
    PARTIELLEMENT_REVERSE: { label: 'Part. reversé',      bg: '#fff7ed', text: '#c2410c',  dot: '#f97316' },
    EN_ANOMALIE:           { label: 'Anomalie',           bg: '#fdecea', text: '#9b1c1c',  dot: '#ef4444' },
  },
};

export function StatusBadge({ variant, value, size = 'sm' }: StatusBadgeProps) {
  const cfg = configs[variant]?.[value];
  if (!cfg) return <span className="text-xs text-gray-400">{value}</span>;

  const pad = size === 'sm' ? '2px 8px' : '4px 10px';
  const fontSize = size === 'sm' ? '11px' : '12px';

  return (
    <span
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '5px',
        backgroundColor: cfg.bg, color: cfg.text,
        padding: pad, borderRadius: '4px',
        fontSize, fontWeight: 500, whiteSpace: 'nowrap', letterSpacing: '0.01em',
      }}
    >
      <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: cfg.dot, flexShrink: 0 }} />
      {cfg.label}
    </span>
  );
}