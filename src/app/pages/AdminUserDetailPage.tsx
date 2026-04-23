import React from 'react';
import { useParams, useNavigate } from 'react-router';
import {
  ArrowLeft, Shield, User, Activity, Lock,
  CheckCircle, XCircle, RefreshCw, UserX, UserCheck,
  Phone, Mail, MapPin, Calendar, Briefcase, Key
} from 'lucide-react';
import { Topbar } from '../components/layout/Topbar';
import { internalUsers, adminRoles, auditLogs } from '../data/mockData';
import type { CompteStatus, PermissionSet } from '../types';

const ROLE_LABELS: Record<string, string> = {
  ADMINISTRATEUR: 'Administrateur', SUPERVISEUR: 'Superviseur',
  AGENT_VALIDATION: 'Agent de validation', AGENT_ENROLEMENT: "Agent d'enrôlement",
  AGENT_FINANCIER: 'Agent financier', LECTEUR: 'Lecteur', SUPPORT: 'Support',
};

const COMPTE_CONFIG: Record<CompteStatus, { bg: string; text: string; label: string }> = {
  ACTIF:      { bg: '#daf0e6', text: '#1a5c38', label: 'Actif' },
  SUSPENDU:   { bg: '#fdecea', text: '#9b1c1c', label: 'Suspendu' },
  INACTIF:    { bg: '#f0f2f5', text: '#5a6478', label: 'Inactif' },
  EN_ATTENTE: { bg: '#fef3c7', text: '#92400e', label: 'En attente' },
};

const MODULES = [
  { id: 'dashboard', label: 'Tableau de bord' }, { id: 'recherche', label: 'Recherche' },
  { id: 'dossiers', label: 'Dossiers artisans' }, { id: 'validation', label: 'File de validation' },
  { id: 'artisans', label: 'Artisans' }, { id: 'entreprises', label: 'Entreprises' },
  { id: 'structures', label: 'Structures' }, { id: 'cotisations', label: 'Cotisations' },
  { id: 'cartes', label: 'Cartes Artisan' }, { id: 'reporting', label: 'Reporting' },
  { id: 'audit', label: "Journal d'audit" }, { id: 'administration', label: 'Administration' },
];
const ACTIONS: { key: keyof PermissionSet; label: string }[] = [
  { key: 'voir', label: 'Voir' }, { key: 'creer', label: 'Créer' },
  { key: 'modifier', label: 'Modifier' }, { key: 'valider', label: 'Valider' },
  { key: 'suspendre', label: 'Suspendre' }, { key: 'exporter', label: 'Exporter' },
  { key: 'administrer', label: 'Administrer' },
];

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderBottom: '1px solid #f0f2f5' }}>
      <span style={{ fontSize: '12px', color: '#5a6478' }}>{label}</span>
      <span style={{ fontSize: '12px', fontWeight: 500, color: '#1e2329', textAlign: 'right' }}>{value}</span>
    </div>
  );
}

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

export function AdminUserDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const user = internalUsers.find(u => u.id === id);
  if (!user) {
    return (
      <div style={{ padding: '60px', textAlign: 'center', color: '#5a6478' }}>
        <User size={40} style={{ marginBottom: '12px', opacity: 0.3 }} />
        <div style={{ fontSize: '15px', fontWeight: 600 }}>Utilisateur introuvable</div>
        <button onClick={() => navigate('/admin/utilisateurs')} style={{ marginTop: '12px', color: '#1e6b40', border: 'none', background: 'none', cursor: 'pointer', fontSize: '13px', textDecoration: 'underline' }}>
          ← Retour aux utilisateurs
        </button>
      </div>
    );
  }

  const role = adminRoles.find(r => r.code === user.role);
  const cs = COMPTE_CONFIG[user.status];
  const fd = (d: string) => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  const fdt = (d: string) => new Date(d).toLocaleString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  // Filter audit logs for this user
  const userLogs = auditLogs.filter(l => l.userId === user.id).slice(0, 8);

  const niveauStars = (n: number) => '●'.repeat(n) + '○'.repeat(5 - n);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar
        breadcrumb={['PGMA', 'Administration', 'Utilisateurs', `${user.prenom} ${user.nom}`]}
        actions={
          <div style={{ display: 'flex', gap: '6px' }}>
            <button onClick={() => navigate('/admin/utilisateurs')}
              style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '6px 12px', border: '1px solid #e0e3e8', borderRadius: '5px', backgroundColor: '#fff', fontSize: '12px', cursor: 'pointer', color: '#3d4554' }}>
              <ArrowLeft size={12} /> Utilisateurs
            </button>
            {user.status === 'ACTIF' ? (
              <button style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '6px 12px', border: '1px solid #f5c6c2', borderRadius: '5px', backgroundColor: '#fdecea', fontSize: '12px', cursor: 'pointer', color: '#c0392b', fontWeight: 600 }}>
                <UserX size={12} /> Suspendre
              </button>
            ) : (
              <button style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '6px 12px', border: '1px solid #a0d8b8', borderRadius: '5px', backgroundColor: '#f0faf4', fontSize: '12px', cursor: 'pointer', color: '#1e6b40', fontWeight: 600 }}>
                <UserCheck size={12} /> Réactiver
              </button>
            )}
            <button style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '6px 12px', border: '1px solid #d0d5de', borderRadius: '5px', backgroundColor: '#fff', fontSize: '12px', cursor: 'pointer', color: '#5a6478' }}>
              <RefreshCw size={12} /> Réinitialiser MDP
            </button>
          </div>
        }
      />

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* Header */}
        <div style={{ backgroundColor: '#fff', borderBottom: '1px solid #e0e3e8', padding: '16px 24px' }}>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
            <div style={{
              width: '54px', height: '54px', borderRadius: '10px',
              backgroundColor: role?.couleur || '#1a5c38',
              color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '18px', fontWeight: 700, flexShrink: 0,
            }}>
              {user.prenom[0]}{user.nom[0]}
            </div>

            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px', flexWrap: 'wrap' }}>
                <h1 style={{ fontSize: '19px', fontWeight: 700, color: '#1e2329' }}>{user.prenom} {user.nom}</h1>
                <span style={{ fontFamily: 'monospace', fontSize: '11px', color: '#8490a0' }}>{user.matricule}</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', backgroundColor: `${role?.couleur || '#1e6b40'}18`, color: role?.couleur || '#1e6b40', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 700, border: `1px solid ${role?.couleur || '#1e6b40'}30` }}>
                  <Shield size={9} /> {ROLE_LABELS[user.role] || user.role}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', backgroundColor: cs.bg, color: cs.text, padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 500 }}>
                  {cs.label}
                </span>
              </div>
              <div style={{ fontSize: '12px', color: '#5a6478', marginBottom: '8px' }}>
                {user.direction} · {user.service}
              </div>
              <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '12px', color: '#5a6478', display: 'flex', alignItems: 'center', gap: '4px' }}><Mail size={11} /> {user.email}</span>
                <span style={{ fontSize: '12px', color: '#5a6478', display: 'flex', alignItems: 'center', gap: '4px' }}><Phone size={11} /> {user.telephone}</span>
                <span style={{ fontSize: '12px', color: '#5a6478', display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={11} /> {user.localisation}</span>
                <span style={{ fontSize: '12px', color: '#5a6478', display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={11} /> Créé le {fd(user.dateCreation)}</span>
              </div>
            </div>

            {/* Niveau */}
            {role && (
              <div style={{ flexShrink: 0, backgroundColor: '#f7f8fa', border: '1px solid #e0e3e8', borderRadius: '8px', padding: '10px 16px', textAlign: 'center' }}>
                <div style={{ fontSize: '22px', fontWeight: 700, color: role.couleur }}>{role.niveau}</div>
                <div style={{ fontSize: '10px', color: '#5a6478', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Niveau d'accès</div>
                <div style={{ fontSize: '12px', color: role.couleur, marginTop: '4px', letterSpacing: '1px' }}>{niveauStars(role.niveau)}</div>
              </div>
            )}
          </div>
        </div>

        <div style={{ padding: '20px 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>

          {/* Identité */}
          <SectionCard title="Identité & Coordonnées" accent="#1e6b40">
            <Field label="Prénom" value={user.prenom} />
            <Field label="Nom" value={user.nom} />
            <Field label="Matricule" value={<span style={{ fontFamily: 'monospace', color: '#1e6b40' }}>{user.matricule}</span>} />
            <Field label="Email" value={<a href={`mailto:${user.email}`} style={{ color: '#1e6b40', textDecoration: 'none' }}>{user.email}</a>} />
            <Field label="Téléphone" value={user.telephone} />
            <Field label="Localisation" value={user.localisation} />
          </SectionCard>

          {/* Rôle & Service */}
          <SectionCard title="Rôle & Affectation" accent="#8b5e3c">
            <Field label="Rôle" value={<span style={{ fontWeight: 600, color: role?.couleur || '#1e2329' }}>{ROLE_LABELS[user.role] || user.role}</span>} />
            {role && <Field label="Description" value={<span style={{ fontSize: '11px', color: '#5a6478', textAlign: 'right', maxWidth: '200px' }}>{role.description}</span>} />}
            <Field label="Niveau d'accès" value={`${role?.niveau || '—'} / 5`} />
            <Field label="Direction" value={user.direction} />
            <Field label="Service" value={user.service} />
            <Field label="Statut compte" value={<span style={{ backgroundColor: cs.bg, color: cs.text, padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 600 }}>{cs.label}</span>} />
            <Field label="Créé le" value={fd(user.dateCreation)} />
            <Field label="Dernière connexion" value={user.derniereConnexion ? fdt(user.derniereConnexion) : <span style={{ color: '#c0392b' }}>Jamais</span>} />
          </SectionCard>

          {/* Permissions matrix */}
          {role && (
            <div style={{ gridColumn: '1 / -1' }}>
              <SectionCard title={`Matrice de permissions — ${role.nom}`} accent="#2563eb">
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px' }}>
                    <thead>
                      <tr style={{ backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8' }}>
                        <th style={{ padding: '7px 12px', textAlign: 'left', fontWeight: 600, color: '#5a6478', fontSize: '10px', whiteSpace: 'nowrap', width: '180px' }}>Module</th>
                        {ACTIONS.map(a => (
                          <th key={a.key} style={{ padding: '7px 8px', textAlign: 'center', fontWeight: 600, color: '#5a6478', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{a.label}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {MODULES.map((mod, i) => {
                        const perms = role.permissions[mod.id];
                        const hasAny = perms && Object.values(perms).some(Boolean);
                        return (
                          <tr key={mod.id} style={{ borderBottom: i < MODULES.length - 1 ? '1px solid #f0f2f5' : 'none', backgroundColor: hasAny ? 'transparent' : '#fbfbfb' }}>
                            <td style={{ padding: '7px 12px', fontWeight: hasAny ? 600 : 400, color: hasAny ? '#1e2329' : '#a8b0be' }}>
                              {mod.label}
                            </td>
                            {ACTIONS.map(a => {
                              const allowed = perms?.[a.key] ?? false;
                              return (
                                <td key={a.key} style={{ padding: '7px 8px', textAlign: 'center' }}>
                                  {allowed ? (
                                    <div style={{ width: '20px', height: '20px', borderRadius: '4px', backgroundColor: '#daf0e6', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto' }}>
                                      <CheckCircle size={11} color="#1e6b40" />
                                    </div>
                                  ) : (
                                    <div style={{ width: '20px', height: '20px', borderRadius: '4px', backgroundColor: '#f7f8fa', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto' }}>
                                      <span style={{ width: '8px', height: '1px', backgroundColor: '#d0d5de', display: 'block' }} />
                                    </div>
                                  )}
                                </td>
                              );
                            })}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </SectionCard>
            </div>
          )}

          {/* Recent activity */}
          {userLogs.length > 0 && (
            <div style={{ gridColumn: '1 / -1' }}>
              <SectionCard title="Activité récente — journal d'audit" accent="#7c3aed">
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8' }}>
                      {['Date', 'Action', 'Module', 'Détail', 'IP', 'Niveau'].map(h => (
                        <th key={h} style={{ padding: '6px 10px', textAlign: 'left', fontWeight: 600, color: '#5a6478', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {userLogs.map((log, i) => (
                      <tr key={log.id} style={{ borderBottom: i < userLogs.length - 1 ? '1px solid #f0f2f5' : 'none' }}>
                        <td style={{ padding: '7px 10px', fontSize: '11px', color: '#5a6478', whiteSpace: 'nowrap' }}>
                          {new Date(log.timestamp).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}
                        </td>
                        <td style={{ padding: '7px 10px', fontFamily: 'monospace', fontSize: '10px', color: '#1e6b40' }}>{log.action}</td>
                        <td style={{ padding: '7px 10px', fontSize: '11px', color: '#5a6478' }}>{log.module}</td>
                        <td style={{ padding: '7px 10px', fontSize: '11px', color: '#1e2329', maxWidth: '280px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={log.details}>{log.details}</td>
                        <td style={{ padding: '7px 10px', fontFamily: 'monospace', fontSize: '10px', color: '#8490a0' }}>{log.ipAdresse}</td>
                        <td style={{ padding: '7px 10px' }}>
                          <span style={{
                            fontSize: '10px', fontWeight: 700, padding: '2px 6px', borderRadius: '3px',
                            backgroundColor: log.niveau === 'CRITICAL' ? '#fdecea' : log.niveau === 'WARN' ? '#fef3c7' : '#daf0e6',
                            color: log.niveau === 'CRITICAL' ? '#9b1c1c' : log.niveau === 'WARN' ? '#92400e' : '#1a5c38',
                          }}>
                            {log.niveau}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </SectionCard>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
