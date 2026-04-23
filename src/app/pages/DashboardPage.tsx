import React from 'react';
import { useNavigate } from 'react-router';
import {
  FileText, Clock, CheckCircle, AlertTriangle,
  CreditCard, Building2, ArrowRight, RefreshCw,
  TrendingUp, Users, XCircle
} from 'lucide-react';
import { Topbar } from '../components/layout/Topbar';
import { StatusBadge } from '../components/ui/StatusBadge';
import { artisans, cotisations, cartesArtisan } from '../data/mockData';
import { useAuth } from '../context/AuthContext';

function KpiCard({
  label,
  value,
  sub,
  icon: Icon,
  color,
  alert,
  onClick,
}: {
  label: string;
  value: number | string;
  sub?: string;
  icon: React.ElementType;
  color: string;
  alert?: boolean;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      style={{
        backgroundColor: '#ffffff',
        border: '1px solid #e0e3e8',
        borderTop: `3px solid ${color}`,
        borderRadius: '6px',
        padding: '14px 16px',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'box-shadow 0.12s',
      }}
      onMouseEnter={e => { if (onClick) (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)'; }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
        <span style={{ fontSize: '11px', fontWeight: 600, color: '#5a6478', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          {label}
        </span>
        <div
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '6px',
            backgroundColor: alert ? '#fdecea' : `${color}18`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon size={14} style={{ color: alert ? '#c0392b' : color }} />
        </div>
      </div>
      <div style={{ fontSize: '28px', fontWeight: 700, color: '#1e2329', lineHeight: 1 }}>
        {value}
      </div>
      {sub && (
        <div style={{ fontSize: '11px', color: '#8490a0', marginTop: '5px' }}>{sub}</div>
      )}
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 style={{ fontSize: '13px', fontWeight: 700, color: '#1e2329', letterSpacing: '0.02em', marginBottom: '12px' }}>
      {children}
    </h2>
  );
}

export function DashboardPage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const pending = artisans.filter(a => a.dossierStatus === 'SOUMIS').length;
  const inValidation = artisans.filter(a => a.dossierStatus === 'EN_VALIDATION').length;
  const toCorrect = artisans.filter(a => a.dossierStatus === 'A_CORRIGER').length;
  const validated = artisans.filter(a => a.dossierStatus === 'VALIDE').length;
  const rejected = artisans.filter(a => a.dossierStatus === 'REJETE').length;
  const drafts = artisans.filter(a => a.dossierStatus === 'BROUILLON').length;

  const lateCotsCount = cotisations.filter(c => c.status === 'IMPAYEE' || c.status === 'EN_RETARD').length;
  const activeCards = cartesArtisan.filter(c => c.status === 'ACTIVE').length;
  const failedSync = artisans.filter(a => a.syncStatus === 'ECHEC').length;

  const queueItems = artisans
    .filter(a => a.dossierStatus === 'SOUMIS' || a.dossierStatus === 'EN_VALIDATION')
    .slice(0, 6);

  const alerts = [
    { niveau: 'CRITICAL', msg: '1 synchronisation en échec — Bangoura Paul (DOS-2025-00055)', action: 'Voir' },
    { niveau: 'WARN', msg: `${lateCotsCount} cotisations impayées ou en retard`, action: 'Traiter' },
    { niveau: 'WARN', msg: 'Carte CA-2025-000067 suspendue (Paul Bangoura)', action: 'Voir' },
    { niveau: 'INFO', msg: `${inValidation} dossier(s) en cours de validation`, action: 'File' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar
        breadcrumb={['PGMA', 'Tableau de bord']}
        actions={
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '11px', color: '#8490a0' }}>
              {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
          </div>
        }
      />

      <div style={{ flex: 1, padding: '20px 24px', overflowY: 'auto' }}>
        {/* Welcome strip */}
        <div
          style={{
            backgroundColor: '#0f2d1a',
            borderRadius: '6px',
            padding: '14px 18px',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ color: '#52b87a', fontSize: '11px', fontWeight: 600, letterSpacing: '0.05em', marginBottom: '3px' }}>
              TABLEAU DE BORD — {user?.role?.replace('_', ' ')}
            </div>
            <div style={{ color: '#c8dfd0', fontSize: '14px' }}>
              Bonjour, <strong style={{ color: '#ffffff' }}>{user?.prenom} {user?.nom}</strong> — {user?.structure}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            {failedSync > 0 && (
              <div
                style={{
                  backgroundColor: '#fdecea',
                  border: '1px solid #f5c6c2',
                  borderRadius: '5px',
                  padding: '6px 10px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <RefreshCw size={12} style={{ color: '#c0392b' }} />
                <span style={{ fontSize: '11px', color: '#9b1c1c', fontWeight: 600 }}>{failedSync} sync. en échec</span>
              </div>
            )}
          </div>
        </div>

        {/* KPI Row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(6, 1fr)',
            gap: '12px',
            marginBottom: '20px',
          }}
        >
          <KpiCard label="Soumis" value={pending} sub="en attente" icon={Clock} color="#2563eb" onClick={() => navigate('/validation')} />
          <KpiCard label="En validation" value={inValidation} sub="en cours" icon={FileText} color="#d97706" onClick={() => navigate('/validation')} />
          <KpiCard label="À corriger" value={toCorrect} sub="correction requise" icon={AlertTriangle} color="#f97316" alert onClick={() => navigate('/validation')} />
          <KpiCard label="Validés" value={validated} sub="ce trimestre" icon={CheckCircle} color="#1e6b40" onClick={() => navigate('/enrolement')} />
          <KpiCard label="Cotisations" value={lateCotsCount} sub="impayées / retard" icon={AlertTriangle} color="#c0392b" alert onClick={() => navigate('/cotisations')} />
          <KpiCard label="Cartes actives" value={activeCards} sub="en circulation" icon={CreditCard} color="#7c4a2d" onClick={() => navigate('/cartes-artisan')} />
        </div>

        {/* Main grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '16px', marginBottom: '16px' }}>
          {/* File de validation prioritaire */}
          <div
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e0e3e8',
              borderRadius: '6px',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                padding: '12px 16px',
                borderBottom: '1px solid #e0e3e8',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <SectionTitle>File de validation — En attente de traitement</SectionTitle>
              <button
                onClick={() => navigate('/validation')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '11px',
                  color: '#1e6b40',
                  border: '1px solid #a0d8b8',
                  backgroundColor: '#f0faf4',
                  borderRadius: '4px',
                  padding: '4px 10px',
                  cursor: 'pointer',
                  fontWeight: 500,
                }}
              >
                Voir tout <ArrowRight size={11} />
              </button>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
              <thead>
                <tr style={{ backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8' }}>
                  {['N° Dossier', 'Artisan', 'Métier', 'Localisation', 'Soumis le', 'Statut'].map(h => (
                    <th key={h} style={{ padding: '7px 12px', textAlign: 'left', fontWeight: 600, color: '#5a6478', fontSize: '11px', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {queueItems.map((a, i) => (
                  <tr
                    key={a.id}
                    onClick={() => navigate(`/dossiers/${a.id}`)}
                    style={{
                      borderBottom: i < queueItems.length - 1 ? '1px solid #f0f2f5' : 'none',
                      cursor: 'pointer',
                    }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#f7f8fa'}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = ''}
                  >
                    <td style={{ padding: '8px 12px', color: '#1e6b40', fontWeight: 500, fontFamily: 'monospace', fontSize: '11px' }}>
                      {a.numeroDossier}
                    </td>
                    <td style={{ padding: '8px 12px', fontWeight: 500, color: '#1e2329' }}>
                      {a.prenom} {a.nom}
                      {a.prioritaire && (
                        <span style={{ marginLeft: '5px', fontSize: '9px', backgroundColor: '#fdecea', color: '#c0392b', padding: '1px 5px', borderRadius: '3px', fontWeight: 600 }}>
                          PRIORITAIRE
                        </span>
                      )}
                    </td>
                    <td style={{ padding: '8px 12px', color: '#5a6478' }}>{a.metierPrincipal}</td>
                    <td style={{ padding: '8px 12px', color: '#5a6478' }}>{a.localisation.prefecture}</td>
                    <td style={{ padding: '8px 12px', color: '#5a6478' }}>
                      {a.dateSoumission ? new Date(a.dateSoumission).toLocaleDateString('fr-FR') : '—'}
                    </td>
                    <td style={{ padding: '8px 12px' }}>
                      <StatusBadge variant="dossier" value={a.dossierStatus} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Alerts */}
          <div
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e0e3e8',
              borderRadius: '6px',
              overflow: 'hidden',
            }}
          >
            <div style={{ padding: '12px 16px', borderBottom: '1px solid #e0e3e8' }}>
              <SectionTitle>Alertes & Notifications</SectionTitle>
            </div>
            <div style={{ padding: '8px 12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {alerts.map((a, i) => (
                <div
                  key={i}
                  style={{
                    backgroundColor: a.niveau === 'CRITICAL' ? '#fdecea' : a.niveau === 'WARN' ? '#fff7ed' : '#f0faf4',
                    border: `1px solid ${a.niveau === 'CRITICAL' ? '#f5c6c2' : a.niveau === 'WARN' ? '#fed7aa' : '#a0d8b8'}`,
                    borderRadius: '5px',
                    padding: '8px 10px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '6px' }}>
                    <span
                      style={{
                        fontSize: '10px',
                        fontWeight: 600,
                        color: a.niveau === 'CRITICAL' ? '#c0392b' : a.niveau === 'WARN' ? '#92400e' : '#1a5c38',
                        letterSpacing: '0.06em',
                      }}
                    >
                      {a.niveau}
                    </span>
                    <button
                      style={{
                        fontSize: '10px',
                        color: a.niveau === 'CRITICAL' ? '#c0392b' : '#1e6b40',
                        border: 'none',
                        background: 'none',
                        cursor: 'pointer',
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {a.action} →
                    </button>
                  </div>
                  <div style={{ fontSize: '11px', color: '#3d4554', marginTop: '3px', lineHeight: 1.4 }}>{a.msg}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
          {/* Dossiers par statut */}
          <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', padding: '14px 16px' }}>
            <SectionTitle>Répartition des dossiers</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
              {[
                { label: 'Brouillon', count: drafts, color: '#a8b0be', total: artisans.length },
                { label: 'Soumis', count: pending, color: '#3b82f6', total: artisans.length },
                { label: 'En validation', count: inValidation, color: '#f59e0b', total: artisans.length },
                { label: 'À corriger', count: toCorrect, color: '#f97316', total: artisans.length },
                { label: 'Validé', count: validated, color: '#2d8653', total: artisans.length },
                { label: 'Rejeté', count: rejected, color: '#ef4444', total: artisans.length },
              ].map(item => (
                <div key={item.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
                    <span style={{ fontSize: '11px', color: '#5a6478' }}>{item.label}</span>
                    <span style={{ fontSize: '11px', fontWeight: 600, color: '#1e2329' }}>{item.count}</span>
                  </div>
                  <div style={{ height: '4px', backgroundColor: '#f0f2f5', borderRadius: '2px', overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        width: `${(item.count / item.total) * 100}%`,
                        backgroundColor: item.color,
                        borderRadius: '2px',
                        transition: 'width 0.3s',
                      }}
                    />
                  </div>
                </div>
              ))}
              <div style={{ borderTop: '1px solid #e0e3e8', paddingTop: '8px', marginTop: '2px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '11px', fontWeight: 600, color: '#3d4554' }}>Total dossiers</span>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: '#1e6b40' }}>{artisans.length}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Accès rapides */}
          <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', padding: '14px 16px' }}>
            <SectionTitle>Accès rapides</SectionTitle>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              {[
                { label: 'Nouveau\ndossier', icon: FileText, path: '/enrolement', color: '#1e6b40' },
                { label: 'Valider\nun dossier', icon: CheckCircle, path: '/validation', color: '#2563eb' },
                { label: 'Entreprises', icon: Building2, path: '/entreprises', color: '#7c4a2d' },
                { label: 'Cotisations', icon: AlertTriangle, path: '/cotisations', color: '#c0392b' },
                { label: 'Cartes\nartisan', icon: CreditCard, path: '/cartes-artisan', color: '#1a5c38' },
                { label: 'Reporting', icon: TrendingUp, path: '/reporting', color: '#8b5e3c' },
              ].map(item => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '10px 8px',
                      border: '1px solid #e0e3e8',
                      borderRadius: '6px',
                      backgroundColor: '#f7f8fa',
                      cursor: 'pointer',
                      transition: 'all 0.12s',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLElement).style.borderColor = item.color;
                      (e.currentTarget as HTMLElement).style.backgroundColor = '#ffffff';
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.borderColor = '#e0e3e8';
                      (e.currentTarget as HTMLElement).style.backgroundColor = '#f7f8fa';
                    }}
                  >
                    <Icon size={16} style={{ color: item.color }} />
                    <span style={{ fontSize: '10px', fontWeight: 500, color: '#3d4554', textAlign: 'center', whiteSpace: 'pre-line', lineHeight: 1.2 }}>
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sync & Système */}
          <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', padding: '14px 16px' }}>
            <SectionTitle>État du système</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[
                { label: 'Sync. répertoire national', status: 'OK', time: 'Il y a 2h' },
                { label: 'Sync. registre structures', status: 'OK', time: 'Il y a 4h' },
                { label: 'Export DGI cotisations', status: 'EN_ATTENTE', time: 'En file d\'attente' },
                { label: 'Sync. Bangoura Paul', status: 'ECHEC', time: 'Échec il y a 6h' },
              ].map(item => (
                <div
                  key={item.label}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '7px 10px',
                    backgroundColor: '#f7f8fa',
                    borderRadius: '5px',
                    border: '1px solid #e0e3e8',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '11px', fontWeight: 500, color: '#1e2329' }}>{item.label}</div>
                    <div style={{ fontSize: '10px', color: '#8490a0' }}>{item.time}</div>
                  </div>
                  <StatusBadge variant="sync" value={item.status} />
                </div>
              ))}
            </div>
            <div style={{ marginTop: '10px', padding: '8px', backgroundColor: '#f0faf4', borderRadius: '5px', border: '1px solid #a0d8b8' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <Users size={11} style={{ color: '#1e6b40' }} />
                  <span style={{ fontSize: '11px', color: '#1a5c38', fontWeight: 500 }}>Total artisans enregistrés</span>
                </div>
                <span style={{ fontSize: '15px', fontWeight: 700, color: '#1e6b40' }}>{artisans.length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}