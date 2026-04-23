import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router';
import {
  Search, Plus, Eye, UserCheck, UserX, RefreshCw,
  Shield, Users, AlertTriangle, Clock
} from 'lucide-react';
import { Topbar } from '../components/layout/Topbar';
import { StatusBadge } from '../components/ui/StatusBadge';
import { internalUsers, adminRoles } from '../data/mockData';
import type { UserRole, CompteStatus } from '../types';

const ROLE_LABELS: Record<string, string> = {
  ADMINISTRATEUR: 'Administrateur', SUPERVISEUR: 'Superviseur',
  AGENT_VALIDATION: 'Agent validation', AGENT_ENROLEMENT: "Agent d'enrôlement",
  AGENT_FINANCIER: 'Agent financier', LECTEUR: 'Lecteur', SUPPORT: 'Support',
};

const COMPTE_CONFIG: Record<CompteStatus, { bg: string; text: string; dot: string; label: string }> = {
  ACTIF:      { bg: '#daf0e6', text: '#1a5c38', dot: '#2d8653', label: 'Actif' },
  SUSPENDU:   { bg: '#fdecea', text: '#9b1c1c', dot: '#ef4444', label: 'Suspendu' },
  INACTIF:    { bg: '#f0f2f5', text: '#5a6478', dot: '#a8b0be', label: 'Inactif' },
  EN_ATTENTE: { bg: '#fef3c7', text: '#92400e', dot: '#f59e0b', label: 'En attente' },
};

function CompteTag({ status }: { status: CompteStatus }) {
  const c = COMPTE_CONFIG[status];
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', backgroundColor: c.bg, color: c.text, padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 500 }}>
      <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: c.dot }} />
      {c.label}
    </span>
  );
}

function RoleTag({ role }: { role: UserRole }) {
  const adminRole = adminRoles.find(r => r.code === role);
  const color = adminRole?.couleur || '#8490a0';
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', backgroundColor: `${color}18`, color, padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 600, border: `1px solid ${color}30` }}>
      <Shield size={9} />
      {ROLE_LABELS[role] || role}
    </span>
  );
}

export function AdminUsersPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<UserRole | 'TOUS'>('TOUS');
  const [statusFilter, setStatusFilter] = useState<CompteStatus | 'TOUS'>('TOUS');
  const [dirFilter, setDirFilter] = useState('TOUS');

  const directions = useMemo(() => ['TOUS', ...Array.from(new Set(internalUsers.map(u => u.direction)))], []);

  const filtered = useMemo(() => internalUsers.filter(u => {
    const q = search.toLowerCase();
    const matchSearch = !search || `${u.prenom} ${u.nom}`.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) || u.matricule.toLowerCase().includes(q) ||
      u.service.toLowerCase().includes(q);
    const matchRole = roleFilter === 'TOUS' || u.role === roleFilter;
    const matchStatus = statusFilter === 'TOUS' || u.status === statusFilter;
    const matchDir = dirFilter === 'TOUS' || u.direction === dirFilter;
    return matchSearch && matchRole && matchStatus && matchDir;
  }), [search, roleFilter, statusFilter, dirFilter]);

  const kpi = useMemo(() => ({
    total: internalUsers.length,
    actifs: internalUsers.filter(u => u.status === 'ACTIF').length,
    suspendus: internalUsers.filter(u => u.status === 'SUSPENDU').length,
    enAttente: internalUsers.filter(u => u.status === 'EN_ATTENTE').length,
    admins: internalUsers.filter(u => u.role === 'ADMINISTRATEUR').length,
    superviseurs: internalUsers.filter(u => u.role === 'SUPERVISEUR').length,
    agentsEnr: internalUsers.filter(u => u.role === 'AGENT_ENROLEMENT').length,
    agentsVal: internalUsers.filter(u => u.role === 'AGENT_VALIDATION').length,
  }), []);

  const fd = (d?: string) => d ? new Date(d).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' }) : '—';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar
        breadcrumb={['PGMA', 'Administration', 'Utilisateurs']}
        actions={
          <button style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 14px', backgroundColor: '#1e6b40', color: '#fff', border: 'none', borderRadius: '5px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>
            <Plus size={13} /> Nouvel utilisateur
          </button>
        }
      />

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* Header */}
        <div style={{ padding: '16px 24px', backgroundColor: '#fff', borderBottom: '1px solid #e0e3e8' }}>
          <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#1e2329', marginBottom: '3px' }}>Utilisateurs internes</h1>
          <p style={{ fontSize: '12px', color: '#5a6478' }}>Gestion des comptes, rôles et accès au PGMA — Direction Nationale de l'Artisanat CI</p>

          {/* KPI */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: '8px', marginTop: '14px' }}>
            {[
              { label: 'Total',           value: kpi.total,       color: '#1e2329' },
              { label: 'Actifs',          value: kpi.actifs,      color: '#1e6b40' },
              { label: 'Suspendus',       value: kpi.suspendus,   color: '#c0392b' },
              { label: 'En attente',      value: kpi.enAttente,   color: '#d97706' },
              { label: 'Admins',          value: kpi.admins,      color: '#1e2329' },
              { label: 'Superviseurs',    value: kpi.superviseurs,color: '#1a5c38' },
              { label: "Agents enr.",     value: kpi.agentsEnr,   color: '#7c4a2d' },
              { label: 'Agents val.',     value: kpi.agentsVal,   color: '#2563eb' },
            ].map(k => (
              <div key={k.label} style={{ backgroundColor: '#f7f8fa', border: '1px solid #e0e3e8', borderTop: `2px solid ${k.color}`, borderRadius: '5px', padding: '8px 10px' }}>
                <div style={{ fontSize: '10px', color: '#8490a0', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '3px' }}>{k.label}</div>
                <div style={{ fontSize: '20px', fontWeight: 700, color: k.color }}>{k.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ padding: '16px 24px' }}>
          {/* Filters */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ position: 'relative' }}>
              <Search size={13} style={{ position: 'absolute', left: '9px', top: '50%', transform: 'translateY(-50%)', color: '#8490a0' }} />
              <input
                type="text" placeholder="Nom, email, matricule, service…"
                value={search} onChange={e => setSearch(e.target.value)}
                style={{ padding: '6px 10px 6px 28px', border: '1px solid #d0d5de', borderRadius: '5px', fontSize: '12px', width: '240px', outline: 'none' }}
              />
            </div>

            <select value={roleFilter} onChange={e => setRoleFilter(e.target.value as any)}
              style={{ padding: '6px 10px', border: '1px solid #d0d5de', borderRadius: '5px', fontSize: '12px', outline: 'none', cursor: 'pointer' }}>
              <option value="TOUS">Tous les rôles</option>
              {adminRoles.map(r => <option key={r.code} value={r.code}>{r.nom}</option>)}
            </select>

            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value as any)}
              style={{ padding: '6px 10px', border: '1px solid #d0d5de', borderRadius: '5px', fontSize: '12px', outline: 'none', cursor: 'pointer' }}>
              <option value="TOUS">Tous les statuts</option>
              <option value="ACTIF">Actif</option>
              <option value="SUSPENDU">Suspendu</option>
              <option value="EN_ATTENTE">En attente</option>
              <option value="INACTIF">Inactif</option>
            </select>

            <select value={dirFilter} onChange={e => setDirFilter(e.target.value)}
              style={{ padding: '6px 10px', border: '1px solid #d0d5de', borderRadius: '5px', fontSize: '12px', outline: 'none', cursor: 'pointer', maxWidth: '220px' }}>
              {directions.map(d => <option key={d} value={d}>{d === 'TOUS' ? 'Toutes les directions' : d}</option>)}
            </select>

            <span style={{ marginLeft: 'auto', fontSize: '11px', color: '#8490a0' }}>
              {filtered.length} / {internalUsers.length} utilisateur(s)
            </span>
          </div>

          {/* Table */}
          <div style={{ backgroundColor: '#fff', border: '1px solid #e0e3e8', borderRadius: '6px', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
              <thead>
                <tr style={{ backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8' }}>
                  {['Utilisateur', 'Email', 'Téléphone', 'Rôle', 'Direction / Service', 'Localisation', 'Statut', 'Dernière connexion', 'Actions'].map(h => (
                    <th key={h} style={{ padding: '7px 10px', textAlign: 'left', fontWeight: 600, color: '#5a6478', fontSize: '10px', whiteSpace: 'nowrap', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={9} style={{ padding: '32px', textAlign: 'center', color: '#8490a0', fontSize: '12px' }}>Aucun utilisateur trouvé</td></tr>
                ) : filtered.map((u, i) => (
                  <tr key={u.id} style={{ borderBottom: i < filtered.length - 1 ? '1px solid #f0f2f5' : 'none' }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#f9fafb'}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = ''}
                  >
                    <td style={{ padding: '9px 10px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{
                          width: '30px', height: '30px', borderRadius: '6px',
                          backgroundColor: adminRoles.find(r => r.code === u.role)?.couleur || '#1a5c38',
                          color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '11px', fontWeight: 700, flexShrink: 0,
                        }}>
                          {u.prenom[0]}{u.nom[0]}
                        </div>
                        <div>
                          <div style={{ fontWeight: 600, color: '#1e2329' }}>{u.prenom} {u.nom}</div>
                          <div style={{ fontSize: '10px', color: '#8490a0', fontFamily: 'monospace' }}>{u.matricule}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '9px 10px', color: '#5a6478' }}>{u.email}</td>
                    <td style={{ padding: '9px 10px', color: '#5a6478', whiteSpace: 'nowrap' }}>{u.telephone}</td>
                    <td style={{ padding: '9px 10px' }}><RoleTag role={u.role} /></td>
                    <td style={{ padding: '9px 10px' }}>
                      <div style={{ fontSize: '11px', fontWeight: 500, color: '#1e2329' }}>{u.direction}</div>
                      <div style={{ fontSize: '10px', color: '#8490a0' }}>{u.service}</div>
                    </td>
                    <td style={{ padding: '9px 10px', color: '#5a6478', fontSize: '11px' }}>{u.localisation}</td>
                    <td style={{ padding: '9px 10px' }}><CompteTag status={u.status} /></td>
                    <td style={{ padding: '9px 10px', color: '#5a6478', fontSize: '11px', whiteSpace: 'nowrap' }}>
                      {u.derniereConnexion ? fd(u.derniereConnexion) : <span style={{ color: '#c0392b', fontSize: '10px' }}>Jamais connecté</span>}
                    </td>
                    <td style={{ padding: '9px 10px' }}>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        <button
                          onClick={() => navigate(`/admin/utilisateurs/${u.id}`)}
                          title="Voir la fiche"
                          style={{ width: '26px', height: '26px', border: '1px solid #a0d8b8', borderRadius: '4px', backgroundColor: '#f0faf4', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Eye size={12} color="#1e6b40" />
                        </button>
                        {u.status === 'ACTIF' ? (
                          <button title="Suspendre"
                            style={{ width: '26px', height: '26px', border: '1px solid #f5c6c2', borderRadius: '4px', backgroundColor: '#fdecea', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <UserX size={12} color="#c0392b" />
                          </button>
                        ) : (
                          <button title="Réactiver"
                            style={{ width: '26px', height: '26px', border: '1px solid #a0d8b8', borderRadius: '4px', backgroundColor: '#f0faf4', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <UserCheck size={12} color="#1e6b40" />
                          </button>
                        )}
                        <button title="Réinitialiser MDP"
                          style={{ width: '26px', height: '26px', border: '1px solid #d0d5de', borderRadius: '4px', backgroundColor: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <RefreshCw size={12} color="#5a6478" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ padding: '8px 12px', borderTop: '1px solid #e0e3e8', backgroundColor: '#f7f8fa', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '11px', color: '#8490a0' }}>
                {internalUsers.filter(u => u.status === 'ACTIF').length} actifs · {internalUsers.filter(u => u.status === 'SUSPENDU').length} suspendus · {internalUsers.filter(u => u.status === 'EN_ATTENTE').length} en attente
              </span>
              <span style={{ fontSize: '11px', color: '#8490a0' }}>Dernière mise à jour : 22/04/2025</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
