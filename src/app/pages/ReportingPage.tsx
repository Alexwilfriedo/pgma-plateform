import React, { useState } from 'react';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { Download, BarChart3, TrendingUp } from 'lucide-react';
import { Topbar } from '../components/layout/Topbar';
import { reportingData, artisans, cotisations, cartesArtisan, structures } from '../data/mockData';

function SectionCard({ title, children, action }: { title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderRadius: '6px', overflow: 'hidden' }}>
      <div style={{ padding: '12px 16px', borderBottom: '1px solid #e0e3e8', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '13px', fontWeight: 700, color: '#1e2329' }}>{title}</h2>
        {action}
      </div>
      <div style={{ padding: '16px' }}>{children}</div>
    </div>
  );
}

export function ReportingPage() {
  const [periode, setPeriode] = useState('6mois');

  const validated = artisans.filter(a => a.dossierStatus === 'VALIDE').length;
  const totalSoumis = artisans.filter(a => a.dossierStatus !== 'BROUILLON').length;
  const tauxValidation = totalSoumis > 0 ? Math.round((validated / totalSoumis) * 100) : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar
        breadcrumb={['PGMA', 'Rapports', 'Reporting institutionnel']}
        actions={
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <select
              value={periode}
              onChange={e => setPeriode(e.target.value)}
              style={{ padding: '6px 10px', border: '1px solid #d0d5de', borderRadius: '5px', fontSize: '12px', backgroundColor: '#ffffff', cursor: 'pointer', outline: 'none' }}
            >
              <option value="3mois">3 derniers mois</option>
              <option value="6mois">6 derniers mois</option>
              <option value="12mois">12 derniers mois</option>
            </select>
            <button style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 14px', backgroundColor: '#1e6b40', color: '#ffffff', border: 'none', borderRadius: '5px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>
              <Download size={13} /> Exporter PDF
            </button>
          </div>
        }
      />
      <div style={{ flex: 1, padding: '20px 24px', overflowY: 'auto' }}>
        <div style={{ marginBottom: '16px' }}>
          <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#1e2329', marginBottom: '4px' }}>Reporting institutionnel</h1>
          <p style={{ fontSize: '12px', color: '#5a6478' }}>Synthèse opérationnelle — volumes, validations, cotisations, structures</p>
        </div>

        {/* Summary KPIs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '10px', marginBottom: '20px' }}>
          {[
            { label: 'Total artisans', value: artisans.length, color: '#1e6b40', sub: 'enregistrés' },
            { label: 'Validés', value: validated, color: '#2d8653', sub: `${tauxValidation}% taux` },
            { label: 'Structures actives', value: structures.filter(s => s.status === 'ACTIVE').length, color: '#8b5e3c', sub: 'opérationnelles' },
            { label: 'Cartes actives', value: cartesArtisan.filter(c => c.status === 'ACTIVE').length, color: '#1a5c38', sub: 'en circulation' },
            { label: 'Cotisations à jour', value: cotisations.filter(c => c.status === 'A_JOUR').length, color: '#7c4a2d', sub: `${cotisations.length} total` },
          ].map(k => (
            <div key={k.label} style={{ backgroundColor: '#ffffff', border: '1px solid #e0e3e8', borderTop: `3px solid ${k.color}`, borderRadius: '6px', padding: '12px 14px' }}>
              <div style={{ fontSize: '10px', fontWeight: 600, color: '#5a6478', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '5px' }}>{k.label}</div>
              <div style={{ fontSize: '26px', fontWeight: 700, color: k.color }}>{k.value}</div>
              <div style={{ fontSize: '10px', color: '#8490a0', marginTop: '2px' }}>{k.sub}</div>
            </div>
          ))}
        </div>

        {/* Charts row 1 */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px', marginBottom: '16px' }}>
          <SectionCard title="Dossiers soumis vs validés — 6 derniers mois">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={reportingData.dossiersMensuels} barSize={16} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f2f5" />
                <XAxis dataKey="mois" tick={{ fontSize: 11, fill: '#5a6478' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#5a6478' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ fontSize: '11px', border: '1px solid #e0e3e8', borderRadius: '5px' }}
                  labelStyle={{ fontWeight: 600 }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="soumis" name="Soumis" fill="#3b82f6" radius={[2, 2, 0, 0]} />
                <Bar dataKey="valides" name="Validés" fill="#1e6b40" radius={[2, 2, 0, 0]} />
                <Bar dataKey="corrections" name="Corrections" fill="#f59e0b" radius={[2, 2, 0, 0]} />
                <Bar dataKey="rejetes" name="Rejetés" fill="#ef4444" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </SectionCard>

          <SectionCard title="Répartition par secteur">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={reportingData.repartitionMetiers}
                  dataKey="count"
                  nameKey="metier"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  innerRadius={45}
                  paddingAngle={2}
                  label={({ metier, pct }) => `${metier} ${pct}%`}
                  labelLine={false}
                  fontSize={10}
                >
                  {reportingData.repartitionMetiers.map((entry, index) => (
                    <Cell
                      key={entry.metier}
                      fill={['#1e6b40', '#8b5e3c', '#2563eb', '#d97706', '#7c4a2d', '#8490a0'][index % 6]}
                    />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ fontSize: '11px', border: '1px solid #e0e3e8', borderRadius: '5px' }} />
              </PieChart>
            </ResponsiveContainer>
          </SectionCard>
        </div>

        {/* Charts row 2 */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <SectionCard title="Taux de validation mensuel (%)">
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={reportingData.tauxValidation}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f2f5" />
                <XAxis dataKey="mois" tick={{ fontSize: 11, fill: '#5a6478' }} axisLine={false} tickLine={false} />
                <YAxis domain={[50, 100]} tick={{ fontSize: 11, fill: '#5a6478' }} axisLine={false} tickLine={false} unit="%" />
                <Tooltip
                  contentStyle={{ fontSize: '11px', border: '1px solid #e0e3e8', borderRadius: '5px' }}
                  formatter={(v: number) => [`${v}%`, 'Taux de validation']}
                />
                <Line
                  type="monotone"
                  dataKey="taux"
                  stroke="#1e6b40"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: '#1e6b40', strokeWidth: 0 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </SectionCard>

          <SectionCard title="Cotisations — Répartition par statut">
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center', height: '200px' }}>
              <ResponsiveContainer width="50%" height="100%">
                <PieChart>
                  <Pie
                    data={reportingData.cotisationsParStatut}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={70}
                    innerRadius={40}
                    paddingAngle={2}
                  >
                    {reportingData.cotisationsParStatut.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ fontSize: '11px', border: '1px solid #e0e3e8', borderRadius: '5px' }} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {reportingData.cotisationsParStatut.map(item => (
                  <div key={item.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                      <div style={{ width: '10px', height: '10px', borderRadius: '2px', backgroundColor: item.color }} />
                      <span style={{ fontSize: '12px', color: '#3d4554' }}>{item.name}</span>
                    </div>
                    <span style={{ fontSize: '14px', fontWeight: 700, color: item.color }}>{item.value}</span>
                  </div>
                ))}
                <div style={{ borderTop: '1px solid #e0e3e8', paddingTop: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '11px', color: '#5a6478' }}>Total</span>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: '#1e2329' }}>
                      {reportingData.cotisationsParStatut.reduce((s, i) => s + i.value, 0)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
