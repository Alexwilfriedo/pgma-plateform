import React, { useState } from 'react';
import { Search, ShieldCheck, Download } from 'lucide-react';
import { Topbar } from '../components/layout/Topbar';
import { StatusBadge } from '../components/ui/StatusBadge';
import { auditLogs } from '../data/mockData';
import type { AlertNiveau } from '../types';

export function AuditPage() {
  const [search, setSearch] = useState('');
  const [niveauFilter, setNiveauFilter] = useState<AlertNiveau | 'TOUS'>('TOUS');
  const [moduleFilter, setModuleFilter] = useState('TOUS');

  const modules = ['TOUS', ...Array.from(new Set(auditLogs.map(l => l.module)))];

  const filtered = auditLogs.filter(l => {
    const matchNiveau = niveauFilter === 'TOUS' || l.niveau === niveauFilter;
    const matchModule = moduleFilter === 'TOUS' || l.module === moduleFilter;
    const matchSearch = !search ||
      l.userName.toLowerCase().includes(search.toLowerCase()) ||
      l.action.toLowerCase().includes(search.toLowerCase()) ||
      l.details.toLowerCase().includes(search.toLowerCase());
    return matchNiveau && matchModule && matchSearch;
  });

  const niveauConfig = {
    INFO:     { bg: '#f0faf4', text: '#1a5c38', border: '#a0d8b8', dot: '#2d8653' },
    WARN:     { bg: '#fff7ed', text: '#92400e', border: '#fed7aa', dot: '#f59e0b' },
    CRITICAL: { bg: '#fdecea', text: '#9b1c1c', border: '#f5c6c2', dot: '#ef4444' },
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar
        breadcrumb={['PGMA', 'Rapports', 'Journal d\'audit']}
        actions={
          <button style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 14px', backgroundColor: '#1e6b40', color: '#ffffff', border: 'none', borderRadius: '5px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>
            <Download size={13} /> Exporter
          </button>
        }
      />
      <div style={{ flex: 1, padding: '20px 24px', overflowY: 'auto' }}>
        <div style={{ marginBottom: '16px' }}>
          <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#1e2329', marginBottom: '4px' }}>Journal d'audit</h1>
          <p style={{ fontSize: '12px', color: '#5a6478' }}>Traçabilité complète des actions sensibles — confidentiel, accès restreint</p>
        </div>

        {/* Alerte sécurité */}
        <div style={{ backgroundColor: '#fdecea', border: '1px solid #f5c6c2', borderRadius: '6px', padding: '10px 14px', marginBottom: '16px', display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
          <ShieldCheck size={14} style={{ color: '#c0392b', marginTop: '1px', flexShrink: 0 }} />
          <div style={{ fontSize: '12px', color: '#9b1c1c' }}>
            <strong>{auditLogs.filter(l => l.niveau === 'CRITICAL').length} action(s) critique(s)</strong> détectée(s) récemment. Vérifiez les entrées marquées CRITICAL.
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginBottom: '16px' }}>
          {[
            { label: 'Total actions', count: auditLogs.length, color: '#1e6b40' },
            { label: 'INFO', count: auditLogs.filter(l => l.niveau === 'INFO').length, color: '#2d8653' },
            { label: 'WARN', count: auditLogs.filter(l => l.niveau === 'WARN').length, color: '#d97706' },
            { label: 'CRITICAL', count: auditLogs.filter(l => l.niveau === 'CRITICAL').length, color: '#c0392b' },
          ].map(s => (
            <div key={s.label} style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', padding: '10px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '11px', fontWeight: 500, color: '#5a6478' }}>{s.label}</span>
              <span style={{ fontSize: '20px', fontWeight: 700, color: s.color }}>{s.count}</span>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative' }}>
            <Search size={13} style={{ position: 'absolute', left: '9px', top: '50%', transform: 'translateY(-50%)', color: '#8490a0' }} />
            <input
              type="text"
              placeholder="Rechercher dans le journal…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ padding: '7px 10px 7px 28px', border: '1px solid #d0d5de', borderRadius: '5px', fontSize: '12px', width: '240px', outline: 'none', backgroundColor: '#ffffff' }}
            />
          </div>
          <div style={{ display: 'flex', gap: '4px', backgroundColor: '#f4f5f7', padding: '4px', borderRadius: '6px' }}>
            {(['TOUS', 'INFO', 'WARN', 'CRITICAL'] as const).map(n => (
              <button
                key={n}
                onClick={() => setNiveauFilter(n)}
                style={{ padding: '4px 10px', borderRadius: '4px', border: 'none', cursor: 'pointer', fontSize: '11px', fontWeight: niveauFilter === n ? 600 : 400, backgroundColor: niveauFilter === n ? '#ffffff' : 'transparent', color: niveauFilter === n ? (n === 'CRITICAL' ? '#c0392b' : n === 'WARN' ? '#d97706' : '#1e2329') : '#5a6478', boxShadow: niveauFilter === n ? '0 1px 3px rgba(0,0,0,0.08)' : 'none' }}
              >
                {n}
              </button>
            ))}
          </div>
          <select
            value={moduleFilter}
            onChange={e => setModuleFilter(e.target.value)}
            style={{ padding: '6px 10px', border: '1px solid #d0d5de', borderRadius: '5px', fontSize: '12px', backgroundColor: '#ffffff', cursor: 'pointer', outline: 'none' }}
          >
            {modules.map(m => <option key={m} value={m}>{m === 'TOUS' ? 'Tous les modules' : m}</option>)}
          </select>
        </div>

        {/* Log entries */}
        <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f7f8fa', borderBottom: '1px solid #e0e3e8' }}>
                {['Horodatage', 'Agent', 'Rôle', 'Module', 'Action', 'Détails', 'IP', 'Niveau'].map(h => (
                  <th key={h} style={{ padding: '8px 12px', textAlign: 'left', fontWeight: 600, color: '#5a6478', fontSize: '11px', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((log, i) => {
                const nc = niveauConfig[log.niveau];
                return (
                  <tr key={log.id}
                    style={{ borderBottom: i < filtered.length - 1 ? '1px solid #f0f2f5' : 'none', backgroundColor: log.niveau === 'CRITICAL' ? '#fffafa' : '' }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#f7f8fa'}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = log.niveau === 'CRITICAL' ? '#fffafa' : ''}
                  >
                    <td style={{ padding: '8px 12px', color: '#5a6478', fontSize: '11px', fontFamily: 'monospace', whiteSpace: 'nowrap' }}>
                      {new Date(log.timestamp).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                    </td>
                    <td style={{ padding: '8px 12px', fontWeight: 600, color: '#1e2329' }}>{log.userName}</td>
                    <td style={{ padding: '8px 12px' }}>
                      <StatusBadge variant="role" value={log.userRole} />
                    </td>
                    <td style={{ padding: '8px 12px' }}>
                      <span style={{ fontSize: '11px', backgroundColor: '#faf3eb', color: '#7c4a2d', padding: '2px 6px', borderRadius: '4px', border: '1px solid #d4a882' }}>
                        {log.module}
                      </span>
                    </td>
                    <td style={{ padding: '8px 12px', color: '#1e2329', fontWeight: 500, fontSize: '11px', whiteSpace: 'nowrap' }}>
                      {log.action.replace(/_/g, ' ')}
                    </td>
                    <td style={{ padding: '8px 12px', color: '#5a6478', maxWidth: '280px' }}>
                      <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: '11px' }} title={log.details}>
                        {log.details}
                      </div>
                    </td>
                    <td style={{ padding: '8px 12px', color: '#8490a0', fontFamily: 'monospace', fontSize: '11px' }}>{log.ipAdresse}</td>
                    <td style={{ padding: '8px 12px' }}>
                      <span style={{
                        display: 'inline-flex', alignItems: 'center', gap: '4px',
                        backgroundColor: nc.bg, color: nc.text, border: `1px solid ${nc.border}`,
                        padding: '2px 7px', borderRadius: '4px', fontSize: '10px', fontWeight: 700, letterSpacing: '0.04em',
                      }}>
                        <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: nc.dot }} />
                        {log.niveau}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div style={{ padding: '10px 16px', borderTop: '1px solid #e0e3e8', backgroundColor: '#f7f8fa' }}>
            <span style={{ fontSize: '11px', color: '#8490a0' }}>{filtered.length} entrée(s) affichée(s) sur {auditLogs.length} total</span>
          </div>
        </div>
      </div>
    </div>
  );
}
