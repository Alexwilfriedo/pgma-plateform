import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router';
import {
  LayoutDashboard, Search, UserPlus, ClipboardList,
  Building2, Landmark, Link2, Receipt, CreditCard,
  BarChart3, ShieldCheck, Settings, ChevronDown, ChevronRight,
  LogOut, User, Users, Shield
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const navSections = [
  {
    label: 'PILOTAGE',
    items: [
      { path: '/dashboard', icon: LayoutDashboard, label: 'Tableau de bord' },
      { path: '/recherche', icon: Search, label: 'Recherche globale' },
    ],
  },
  {
    label: 'ENRÔLEMENT',
    items: [
      { path: '/enrolement', icon: UserPlus, label: 'Dossiers artisans' },
      { path: '/validation', icon: ClipboardList, label: 'File de validation', badge: 7 },
    ],
  },
  {
    label: 'GESTION',
    items: [
      { path: '/artisans', icon: Users, label: 'Artisans' },
      { path: '/entreprises', icon: Building2, label: 'Entreprises artisanales' },
      { path: '/structures', icon: Landmark, label: 'Structures' },
    ],
  },
  {
    label: 'FINANCIER',
    items: [
      { path: '/cotisations', icon: Receipt, label: 'Cotisations', badge: 5, badgeAlert: true },
      { path: '/cartes-artisan', icon: CreditCard, label: 'Cartes Artisan' },
    ],
  },
  {
    label: 'RAPPORTS',
    items: [
      { path: '/reporting', icon: BarChart3, label: 'Reporting' },
      { path: '/audit', icon: ShieldCheck, label: 'Journal d\'audit' },
    ],
  },
];

export function Sidebar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [adminOpen, setAdminOpen] = useState(false);

  const roleLabel: Record<string, string> = {
    ADMINISTRATEUR: 'Administrateur',
    SUPERVISEUR: 'Superviseur',
    AGENT_VALIDATION: 'Agent validation',
    AGENT_ENROLEMENT: 'Agent enrôlement',
  };

  return (
    <aside
      style={{
        width: '240px',
        minWidth: '240px',
        height: '100vh',
        backgroundColor: '#ffffff',
        borderRight: '1px solid #e0e3e8',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        position: 'sticky',
        top: 0,
      }}
    >
      {/* Logo */}
      <div
        style={{
          padding: '18px',
          borderBottom: '1px solid #e0e3e8',
          backgroundColor: '#ffffff',
          flexShrink: 0,
        }}
      >
        <img
          src="/logo-pgma.png"
          alt="PGMA – Plateforme de Gestion des Métiers de l'Artisanat"
          style={{ height: '44px', width: 'auto', display: 'block' }}
        />
      </div>

      {/* Navigation */}
      <nav
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '8px 0',
        }}
      >
        {navSections.map((section) => (
          <div key={section.label} style={{ marginBottom: '4px' }}>
            <div
              style={{
                padding: '8px 16px 4px',
                fontSize: '10px',
                fontWeight: 600,
                letterSpacing: '0.08em',
                color: '#8b5e3c',
                textTransform: 'uppercase',
              }}
            >
              {section.label}
            </div>
            {section.items.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path ||
                (item.path !== '/dashboard' && location.pathname.startsWith(item.path));

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '9px',
                    padding: '7px 16px 7px 14px',
                    textDecoration: 'none',
                    borderLeft: isActive ? '3px solid #1e6b40' : '3px solid transparent',
                    backgroundColor: isActive ? '#f0faf4' : 'transparent',
                    color: isActive ? '#1e6b40' : '#3d4554',
                    transition: 'all 0.12s',
                    position: 'relative',
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLElement).style.backgroundColor = '#f7f8fa';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  <Icon
                    size={15}
                    style={{ color: isActive ? '#1e6b40' : '#8490a0', flexShrink: 0 }}
                  />
                  <span style={{ fontSize: '13px', fontWeight: isActive ? 500 : 400, flex: 1 }}>
                    {item.label}
                  </span>
                  {item.badge && (
                    <span
                      style={{
                        fontSize: '10px',
                        fontWeight: 600,
                        backgroundColor: item.badgeAlert ? '#c0392b' : '#1e6b40',
                        color: '#fff',
                        padding: '1px 6px',
                        borderRadius: '10px',
                        minWidth: '18px',
                        textAlign: 'center',
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </div>
        ))}

        {/* Admin section */}
        {(user?.role === 'ADMINISTRATEUR' || user?.role === 'SUPERVISEUR') && (
          <div style={{ marginBottom: '4px' }}>
            <div
              style={{
                padding: '8px 16px 4px',
                fontSize: '10px',
                fontWeight: 600,
                letterSpacing: '0.08em',
                color: '#8b5e3c',
                textTransform: 'uppercase',
              }}
            >
              ADMINISTRATION
            </div>
            <button
              onClick={() => setAdminOpen(!adminOpen)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '9px',
                padding: '7px 16px 7px 14px',
                width: '100%',
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                color: '#3d4554',
                borderLeft: '3px solid transparent',
              }}
            >
              <Settings size={15} style={{ color: '#8490a0', flexShrink: 0 }} />
              <span style={{ fontSize: '13px', flex: 1, textAlign: 'left' }}>Paramètres</span>
              {adminOpen ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
            </button>
            {adminOpen && (
              <div style={{ paddingLeft: '38px' }}>
                {[
                  { path: '/admin/utilisateurs', label: 'Utilisateurs', icon: Users },
                  { path: '/admin/roles', label: 'Rôles & Permissions', icon: Shield },
                  { path: '/admin/configuration', label: 'Configuration', icon: Settings },
                  { path: '/admin/import-export', label: 'Import / Export', icon: ChevronRight },
                ].map(sub => {
                  const SubIcon = sub.icon;
                  const isActive = location.pathname.startsWith(sub.path);
                  return (
                    <NavLink
                      key={sub.path}
                      to={sub.path}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '7px',
                        padding: '5px 8px 5px 0',
                        textDecoration: 'none',
                        color: isActive ? '#1e6b40' : '#5a6478',
                        fontSize: '12px',
                        fontWeight: isActive ? 600 : 400,
                        borderRadius: '4px',
                      }}
                    >
                      <SubIcon size={12} style={{ color: isActive ? '#1e6b40' : '#8490a0', flexShrink: 0 }} />
                      {sub.label}
                    </NavLink>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </nav>

      {/* User profile */}
      <div
        style={{
          padding: '12px 14px',
          borderTop: '1px solid #e0e3e8',
          backgroundColor: '#f7f8fa',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginBottom: '8px' }}>
          <div
            style={{
              width: '30px',
              height: '30px',
              borderRadius: '6px',
              backgroundColor: '#1a5c38',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <User size={14} color="#fff" />
          </div>
          <div style={{ flex: 1, overflow: 'hidden' }}>
            <div
              style={{
                fontSize: '12px',
                fontWeight: 600,
                color: '#1e2329',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {user?.prenom} {user?.nom}
            </div>
            <div style={{ fontSize: '10px', color: '#8b5e3c', fontWeight: 500 }}>
              {roleLabel[user?.role || ''] || user?.role}
            </div>
          </div>
        </div>
        <button
          onClick={logout}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            width: '100%',
            padding: '5px 8px',
            border: '1px solid #e0e3e8',
            borderRadius: '5px',
            backgroundColor: '#ffffff',
            color: '#5a6478',
            fontSize: '11px',
            cursor: 'pointer',
            fontWeight: 500,
          }}
        >
          <LogOut size={12} />
          Déconnexion
        </button>
      </div>
    </aside>
  );
}