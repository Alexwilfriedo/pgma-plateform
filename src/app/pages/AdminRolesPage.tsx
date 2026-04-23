import React, { useState } from 'react';
import { Shield, Users, CheckCircle } from 'lucide-react';
import { Topbar } from '../components/layout/Topbar';
import { adminRoles, internalUsers } from '../data/mockData';
import type { AdminRole, PermissionSet } from '../types';

const MODULES = [
  { id: 'dashboard',      label: 'Tableau de bord',     section: 'Pilotage' },
  { id: 'recherche',      label: 'Recherche globale',   section: 'Pilotage' },
  { id: 'dossiers',       label: 'Dossiers artisans',   section: 'Enrôlement' },
  { id: 'validation',     label: 'File de validation',  section: 'Enrôlement' },
  { id: 'artisans',       label: 'Artisans',            section: 'Gestion' },
  { id: 'entreprises',    label: 'Entreprises artisanales', section: 'Gestion' },
  { id: 'structures',     label: 'Structures',          section: 'Gestion' },
  { id: 'cotisations',    label: 'Cotisations',         section: 'Financier' },
  { id: 'cartes',         label: 'Cartes Artisan',      section: 'Financier' },
  { id: 'reporting',      label: 'Reporting',           section: 'Rapports' },
  { id: 'audit',          label: "Journal d'audit",     section: 'Rapports' },
  { id: 'administration', label: 'Administration',      section: 'Administration' },
];

const ACTIONS: { key: keyof PermissionSet; label: string; short: string }[] = [
  { key: 'voir',       label: 'Voir',        short: 'V' },
  { key: 'creer',      label: 'Créer',       short: 'C' },
  { key: 'modifier',   label: 'Modifier',    short: 'M' },
  { key: 'valider',    label: 'Valider',     short: 'Va' },
  { key: 'suspendre',  label: 'Suspendre',   short: 'Su' },
  { key: 'exporter',   label: 'Exporter',    short: 'Ex' },
  { key: 'administrer',label: 'Administrer', short: 'Ad' },
];

const NIVEAU_LABELS = ['', 'Consultation', 'Opérationnel', 'Gestion', 'Supervision', 'Administration'];

function NiveauBar({ niveau, color }: { niveau: number; color: string }) {
  return (
    <div style={{ display: 'flex', gap: '2px', alignItems: 'center' }}>
      {[1, 2, 3, 4, 5].map(i => (
        <div key={i} style={{ width: '14px', height: '5px', borderRadius: '2px', backgroundColor: i <= niveau ? color : '#e0e3e8' }} />
      ))}
      <span style={{ fontSize: '10px', color: '#8490a0', marginLeft: '5px' }}>{NIVEAU_LABELS[niveau]}</span>
    </div>
  );
}

export function AdminRolesPage() {
  const [selectedRole, setSelectedRole] = useState<AdminRole>(adminRoles[0]);

  const permCount = (role: AdminRole) => {
    let total = 0;
    MODULES.forEach(m => {
      const p = role.permissions[m.id];
      if (p) total += Object.values(p).filter(Boolean).length;
    });
    return total;
  };

  const maxPerms = MODULES.length * ACTIONS.length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar
        breadcrumb={['PGMA', 'Administration', 'Rôles & Permissions']}
        actions={
          <button style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 14px', backgroundColor: '#1e6b40', color: '#fff', border: 'none', borderRadius: '5px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>
            + Nouveau rôle
          </button>
        }
      />

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* Header */}
        <div style={{ padding: '16px 24px', backgroundColor: '#fff', borderBottom: '1px solid #e0e3e8' }}>
          <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#1e2329', marginBottom: '3px' }}>Rôles & Permissions</h1>
          <p style={{ fontSize: '12px', color: '#5a6478' }}>Gestion des rôles d'accès et matrice de permissions par module — PGMA</p>
        </div>

        <div style={{ padding: '16px 24px', display: 'grid', gridTemplateColumns: '300px 1fr', gap: '16px', alignItems: 'start' }}>

          {/* Role list */}
          <div style={{ position: 'sticky', top: '16px' }}>
            <div style={{ backgroundColor: '#fff', border: '1px solid #e0e3e8', borderRadius: '6px', overflow: 'hidden' }}>
              <div style={{ padding: '9px 14px', backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8', borderLeft: '3px solid #8b5e3c' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#8b5e3c', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Rôles disponibles — {adminRoles.length}</span>
              </div>
              {adminRoles.map(role => {
                const active = selectedRole.id === role.id;
                const pct = Math.round((permCount(role) / maxPerms) * 100);
                return (
                  <div
                    key={role.id}
                    onClick={() => setSelectedRole(role)}
                    style={{
                      padding: '11px 14px', cursor: 'pointer', borderBottom: '1px solid #f0f2f5',
                      backgroundColor: active ? `${role.couleur}0f` : 'transparent',
                      borderLeft: active ? `3px solid ${role.couleur}` : '3px solid transparent',
                      transition: 'all 0.1s',
                    }}
                    onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.backgroundColor = '#f7f8fa'; }}
                    onMouseLeave={e => { if (!active) (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent'; }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
                          <Shield size={11} style={{ color: role.couleur }} />
                          <span style={{ fontSize: '12px', fontWeight: active ? 700 : 600, color: active ? role.couleur : '#1e2329' }}>{role.nom}</span>
                          {!role.actif && <span style={{ fontSize: '9px', backgroundColor: '#f0f2f5', color: '#8490a0', padding: '1px 5px', borderRadius: '3px' }}>Inactif</span>}
                        </div>
                        <NiveauBar niveau={role.niveau} color={role.couleur} />
                      </div>
                      <div style={{ textAlign: 'right', flexShrink: 0, marginLeft: '8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '3px', justifyContent: 'flex-end' }}>
                          <Users size={10} style={{ color: '#8490a0' }} />
                          <span style={{ fontSize: '11px', fontWeight: 700, color: role.couleur }}>{role.nbUtilisateurs}</span>
                        </div>
                        <div style={{ fontSize: '10px', color: '#a8b0be' }}>utilisateurs</div>
                      </div>
                    </div>
                    {/* Permission coverage bar */}
                    <div style={{ height: '3px', backgroundColor: '#f0f2f5', borderRadius: '2px', overflow: 'hidden', marginTop: '4px' }}>
                      <div style={{ height: '100%', width: `${pct}%`, backgroundColor: role.couleur, borderRadius: '2px' }} />
                    </div>
                    <div style={{ fontSize: '10px', color: '#a8b0be', marginTop: '2px' }}>{pct}% des permissions actives</div>
                  </div>
                );
              })}
            </div>

            {/* Role users */}
            <div style={{ backgroundColor: '#fff', border: '1px solid #e0e3e8', borderRadius: '6px', overflow: 'hidden', marginTop: '12px' }}>
              <div style={{ padding: '9px 14px', backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8', borderLeft: `3px solid ${selectedRole.couleur}` }}>
                <span style={{ fontSize: '11px', fontWeight: 700, color: selectedRole.couleur, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Utilisateurs — {selectedRole.nom}
                </span>
              </div>
              {internalUsers.filter(u => u.role === selectedRole.code).length === 0 ? (
                <div style={{ padding: '14px', fontSize: '12px', color: '#8490a0', fontStyle: 'italic', textAlign: 'center' }}>Aucun utilisateur affecté</div>
              ) : (
                internalUsers.filter(u => u.role === selectedRole.code).map(u => (
                  <div key={u.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 14px', borderBottom: '1px solid #f0f2f5' }}>
                    <div style={{ width: '26px', height: '26px', borderRadius: '5px', backgroundColor: selectedRole.couleur, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 700, flexShrink: 0 }}>
                      {u.prenom[0]}{u.nom[0]}
                    </div>
                    <div style={{ flex: 1, overflow: 'hidden' }}>
                      <div style={{ fontSize: '11px', fontWeight: 600, color: '#1e2329' }}>{u.prenom} {u.nom}</div>
                      <div style={{ fontSize: '10px', color: '#8490a0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{u.service}</div>
                    </div>
                    <span style={{ fontSize: '10px', backgroundColor: u.status === 'ACTIF' ? '#daf0e6' : '#fdecea', color: u.status === 'ACTIF' ? '#1a5c38' : '#9b1c1c', padding: '1px 6px', borderRadius: '3px', fontWeight: 500 }}>
                      {u.status === 'ACTIF' ? 'Actif' : u.status === 'SUSPENDU' ? 'Suspendu' : u.status}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Role detail + permissions matrix */}
          <div>
            {/* Role header */}
            <div style={{ backgroundColor: '#fff', border: '1px solid #e0e3e8', borderRadius: '6px', padding: '16px', marginBottom: '14px', borderLeft: `4px solid ${selectedRole.couleur}` }}>
              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '8px', backgroundColor: selectedRole.couleur, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Shield size={22} color="#fff" />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                    <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#1e2329' }}>{selectedRole.nom}</h2>
                    <span style={{ fontFamily: 'monospace', fontSize: '10px', backgroundColor: '#f0f2f5', color: '#5a6478', padding: '2px 7px', borderRadius: '3px' }}>{selectedRole.code}</span>
                    {!selectedRole.actif && (
                      <span style={{ fontSize: '10px', backgroundColor: '#fdecea', color: '#c0392b', padding: '2px 7px', borderRadius: '3px', fontWeight: 600 }}>Inactif</span>
                    )}
                  </div>
                  <p style={{ fontSize: '12px', color: '#5a6478', marginBottom: '8px' }}>{selectedRole.description}</p>
                  <NiveauBar niveau={selectedRole.niveau} color={selectedRole.couleur} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', flexShrink: 0 }}>
                  {[
                    { label: 'Utilisateurs', value: selectedRole.nbUtilisateurs, color: selectedRole.couleur },
                    { label: 'Niveau', value: `${selectedRole.niveau}/5`, color: selectedRole.couleur },
                    { label: 'Permissions', value: permCount(selectedRole), color: '#7c3aed' },
                    { label: 'Max possible', value: maxPerms, color: '#a8b0be' },
                  ].map(k => (
                    <div key={k.label} style={{ backgroundColor: '#f7f8fa', border: '1px solid #e0e3e8', borderRadius: '5px', padding: '8px 10px', textAlign: 'center' }}>
                      <div style={{ fontSize: '16px', fontWeight: 700, color: k.color }}>{k.value}</div>
                      <div style={{ fontSize: '10px', color: '#8490a0' }}>{k.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Permissions matrix */}
            <div style={{ backgroundColor: '#fff', border: '1px solid #e0e3e8', borderRadius: '6px', overflow: 'hidden' }}>
              <div style={{ padding: '9px 14px', backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8', borderLeft: '3px solid #2563eb', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#2563eb', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Matrice de permissions</span>
                <div style={{ display: 'flex', gap: '12px', fontSize: '11px', color: '#5a6478' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <div style={{ width: '10px', height: '10px', borderRadius: '2px', backgroundColor: '#daf0e6', border: '1px solid #a0d8b8' }} /> Autorisé
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <div style={{ width: '10px', height: '10px', borderRadius: '2px', backgroundColor: '#f7f8fa', border: '1px solid #e0e3e8' }} /> Non autorisé
                  </span>
                </div>
              </div>

              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8' }}>
                      <th style={{ padding: '8px 14px', textAlign: 'left', fontWeight: 600, color: '#5a6478', fontSize: '11px', width: '200px', position: 'sticky', left: 0, backgroundColor: '#f7f8fa' }}>Module</th>
                      <th style={{ padding: '8px 10px', fontWeight: 600, color: '#5a6478', fontSize: '10px', whiteSpace: 'nowrap', width: '60px' }}>Famille</th>
                      {ACTIONS.map(a => (
                        <th key={a.key} style={{ padding: '8px 6px', fontWeight: 600, color: '#5a6478', fontSize: '10px', textAlign: 'center', whiteSpace: 'nowrap', textTransform: 'uppercase', letterSpacing: '0.04em', minWidth: '58px' }}>
                          {a.label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {MODULES.map((mod, i) => {
                      const perms = selectedRole.permissions[mod.id] ?? { voir: false, creer: false, modifier: false, valider: false, suspendre: false, exporter: false, administrer: false };
                      const anyAllowed = Object.values(perms).some(Boolean);
                      const countAllowed = Object.values(perms).filter(Boolean).length;
                      return (
                        <tr key={mod.id} style={{ borderBottom: i < MODULES.length - 1 ? '1px solid #f0f2f5' : 'none', backgroundColor: anyAllowed ? 'transparent' : '#fafafa' }}>
                          <td style={{ padding: '8px 14px', fontWeight: anyAllowed ? 600 : 400, color: anyAllowed ? '#1e2329' : '#c0c8d4', position: 'sticky', left: 0, backgroundColor: anyAllowed ? '#fff' : '#fafafa', borderRight: '1px solid #f0f2f5' }}>
                            {mod.label}
                          </td>
                          <td style={{ padding: '8px 10px', fontSize: '10px', color: '#a8b0be', whiteSpace: 'nowrap' }}>
                            {mod.section}
                          </td>
                          {ACTIONS.map(a => {
                            const allowed = perms[a.key];
                            return (
                              <td key={a.key} style={{ padding: '8px 6px', textAlign: 'center' }}>
                                {allowed ? (
                                  <div style={{ width: '22px', height: '22px', borderRadius: '4px', backgroundColor: '#daf0e6', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', border: '1px solid #a0d8b8' }}>
                                    <CheckCircle size={12} color="#1e6b40" />
                                  </div>
                                ) : (
                                  <div style={{ width: '22px', height: '22px', borderRadius: '4px', backgroundColor: '#f7f8fa', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', border: '1px solid #eaecf0' }}>
                                    <span style={{ width: '8px', height: '1.5px', backgroundColor: '#d8dce3', display: 'block' }} />
                                  </div>
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot>
                    <tr style={{ backgroundColor: '#f7f8fa', borderTop: '2px solid #e0e3e8' }}>
                      <td colSpan={2} style={{ padding: '8px 14px', fontWeight: 700, color: '#1e2329', fontSize: '11px' }}>
                        Total permissions actives
                      </td>
                      {ACTIONS.map(a => {
                        const count = MODULES.filter(m => selectedRole.permissions[m.id]?.[a.key]).length;
                        return (
                          <td key={a.key} style={{ padding: '8px 6px', textAlign: 'center' }}>
                            <span style={{ fontSize: '11px', fontWeight: 700, color: count > 0 ? selectedRole.couleur : '#a8b0be' }}>
                              {count}/{MODULES.length}
                            </span>
                          </td>
                        );
                      })}
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
