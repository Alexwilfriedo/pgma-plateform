import React from 'react';
import { Bell, HelpCircle, ChevronRight, AlertTriangle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface TopbarProps {
  breadcrumb?: string[];
  title?: string;
  actions?: React.ReactNode;
}

export function Topbar({ breadcrumb, title, actions }: TopbarProps) {
  const { user } = useAuth();

  return (
    <div
      style={{
        height: '52px',
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e0e3e8',
        display: 'flex',
        alignItems: 'center',
        padding: '0 24px',
        gap: '16px',
        flexShrink: 0,
        position: 'sticky',
        top: 0,
        zIndex: 10,
      }}
    >
      {/* Breadcrumb / title */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '6px', overflow: 'hidden' }}>
        {breadcrumb && breadcrumb.length > 0 ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            {breadcrumb.map((item, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <ChevronRight size={12} style={{ color: '#a8b0be', flexShrink: 0 }} />}
                <span
                  style={{
                    fontSize: '13px',
                    color: idx === breadcrumb.length - 1 ? '#1e2329' : '#8490a0',
                    fontWeight: idx === breadcrumb.length - 1 ? 600 : 400,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item}
                </span>
              </React.Fragment>
            ))}
          </div>
        ) : title ? (
          <span style={{ fontSize: '14px', fontWeight: 600, color: '#1e2329' }}>{title}</span>
        ) : null}
      </div>

      {/* Actions */}
      {actions && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          {actions}
        </div>
      )}

      {/* Right side */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
        {/* Sync alert */}
        <button
          title="1 synchronisation en échec"
          style={{
            width: '32px',
            height: '32px',
            border: 'none',
            borderRadius: '6px',
            backgroundColor: '#fdecea',
            color: '#c0392b',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            position: 'relative',
          }}
        >
          <AlertTriangle size={14} />
        </button>

        {/* Notifications */}
        <button
          style={{
            width: '32px',
            height: '32px',
            border: 'none',
            borderRadius: '6px',
            backgroundColor: 'transparent',
            color: '#5a6478',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            position: 'relative',
          }}
        >
          <Bell size={15} />
          <span
            style={{
              position: 'absolute',
              top: '5px',
              right: '5px',
              width: '7px',
              height: '7px',
              backgroundColor: '#c0392b',
              borderRadius: '50%',
              border: '1px solid #fff',
            }}
          />
        </button>

        {/* Help */}
        <button
          style={{
            width: '32px',
            height: '32px',
            border: 'none',
            borderRadius: '6px',
            backgroundColor: 'transparent',
            color: '#5a6478',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <HelpCircle size={15} />
        </button>

        {/* Divider */}
        <div style={{ width: '1px', height: '20px', backgroundColor: '#e0e3e8', margin: '0 4px' }} />

        {/* User avatar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '5px',
              backgroundColor: '#1a5c38',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '11px',
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            {user?.prenom?.[0]}{user?.nom?.[0]}
          </div>
          <div>
            <div style={{ fontSize: '12px', fontWeight: 600, color: '#1e2329', lineHeight: 1.2 }}>
              {user?.prenom} {user?.nom}
            </div>
            <div style={{ fontSize: '10px', color: '#8b5e3c', fontWeight: 500 }}>
              {user?.structure?.split(' – ')[0] || user?.structure}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
