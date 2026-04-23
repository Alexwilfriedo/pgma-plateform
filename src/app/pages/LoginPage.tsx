import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Mail, Lock, Eye, EyeOff, AlertCircle, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function LoginPage() {
  const navigate = useNavigate();
  const { login, user } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) navigate('/dashboard', { replace: true });
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim()) { setError('Veuillez saisir votre adresse email.'); return; }
    if (!password) { setError('Veuillez saisir votre mot de passe.'); return; }
    setLoading(true);
    const result = await login(email.trim(), password);
    setLoading(false);
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error || 'Erreur de connexion.');
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      {/* Left panel */}
      <div
        style={{
          width: '42%',
          backgroundColor: '#0f2d1a',
          display: 'flex',
          flexDirection: 'column',
          padding: '48px 44px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background pattern */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `radial-gradient(circle at 20% 80%, rgba(45,134,83,0.15) 0%, transparent 50%),
                               radial-gradient(circle at 80% 20%, rgba(139,94,60,0.1) 0%, transparent 40%)`,
            pointerEvents: 'none',
          }}
        />
        {/* Grid overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(rgba(45,134,83,0.04) 1px, transparent 1px),
                               linear-gradient(90deg, rgba(45,134,83,0.04) 1px, transparent 1px)`,
            backgroundSize: '32px 32px',
            pointerEvents: 'none',
          }}
        />

        {/* Logo */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '48px' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                backgroundColor: '#2d8653',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <div>
              <div style={{ color: '#ffffff', fontWeight: 700, fontSize: '16px', letterSpacing: '0.06em' }}>PGMA</div>
              <div style={{ color: '#4a8060', fontSize: '9px', letterSpacing: '0.04em' }}>PORTAIL INSTITUTIONNEL</div>
            </div>
          </div>

          <div style={{ marginBottom: '32px' }}>
            <div
              style={{
                display: 'inline-block',
                backgroundColor: 'rgba(45,134,83,0.15)',
                border: '1px solid rgba(45,134,83,0.3)',
                color: '#52b87a',
                fontSize: '10px',
                fontWeight: 600,
                letterSpacing: '0.08em',
                padding: '4px 10px',
                borderRadius: '4px',
                marginBottom: '16px',
              }}
            >
              ACCÈS RESTREINT — AGENTS HABILITÉS
            </div>
            <h1
              style={{
                color: '#ffffff',
                fontSize: '26px',
                fontWeight: 700,
                lineHeight: 1.25,
                marginBottom: '12px',
              }}
            >
              Plateforme de Gestion<br />des Métiers de l'Artisanat
            </h1>
            <p style={{ color: '#7ab09a', fontSize: '14px', lineHeight: 1.6, maxWidth: '320px' }}>
              Accédez à la plateforme institutionnelle de gestion des enrôlements, validations et suivi des artisans.
            </p>
          </div>

          {/* Modules list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[
              'Enrôlement & validation des dossiers',
              'Gestion des entreprises et structures',
              'Cotisations & Carte Artisan',
              'Reporting institutionnel & audit',
            ].map((item) => (
              <div
                key={item}
                style={{ display: 'flex', alignItems: 'center', gap: '9px' }}
              >
                <div
                  style={{
                    width: '18px',
                    height: '18px',
                    borderRadius: '4px',
                    backgroundColor: 'rgba(45,134,83,0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <ChevronRight size={10} color="#52b87a" />
                </div>
                <span style={{ color: '#9abfaa', fontSize: '13px' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div style={{ marginTop: 'auto', position: 'relative', zIndex: 1 }}>
          <div
            style={{
              borderTop: '1px solid rgba(45,134,83,0.2)',
              paddingTop: '16px',
              color: '#4a8060',
              fontSize: '11px',
            }}
          >
            République de Côte d'Ivoire — Ministère de l'Artisanat et de la Promotion des PME<br />
            Version MVP 1.0 — {new Date().getFullYear()}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div
        style={{
          flex: 1,
          backgroundColor: '#f4f5f7',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px',
        }}
      >
        <div style={{ width: '100%', maxWidth: '380px' }}>
          <div style={{ marginBottom: '28px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#1e2329', marginBottom: '6px' }}>
              Connexion sécurisée
            </h2>
            <p style={{ fontSize: '13px', color: '#5a6478' }}>
              Utilisez votre email professionnel et mot de passe institutionnel.
            </p>
          </div>

          {/* Demo credentials */}
          <div
            style={{
              backgroundColor: '#f0faf4',
              border: '1px solid #a0d8b8',
              borderRadius: '6px',
              padding: '10px 12px',
              marginBottom: '20px',
            }}
          >
            <div style={{ fontSize: '11px', fontWeight: 600, color: '#1a5c38', marginBottom: '6px' }}>
              Comptes de démonstration
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
              {[
                ['admin@pgma.gouv.ci', 'Administrateur'],
                ['superviseur@pgma.gouv.ci', 'Superviseur'],
                ['validation@pgma.gouv.ci', 'Agent validation'],
                ['enrolement@pgma.gouv.ci', 'Agent enrôlement'],
              ].map(([em, role]) => (
                <button
                  key={em}
                  onClick={() => setEmail(em)}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '3px 0',
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <span style={{ fontSize: '11px', color: '#1e6b40', fontFamily: 'monospace' }}>{em}</span>
                  <span style={{ fontSize: '10px', color: '#8b5e3c' }}>{role}</span>
                </button>
              ))}
            </div>
            <div style={{ fontSize: '10px', color: '#5a6478', marginTop: '5px' }}>
              Mot de passe : <code style={{ backgroundColor: '#e8f5ee', padding: '1px 5px', borderRadius: '3px' }}>pgma2025</code>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Email */}
            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#3d4554', marginBottom: '5px' }}>
                Adresse email professionnelle
              </label>
              <div style={{ position: 'relative' }}>
                <Mail
                  size={14}
                  style={{ position: 'absolute', left: '11px', top: '50%', transform: 'translateY(-50%)', color: '#8490a0' }}
                />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="agent@pgma.gouv.ci"
                  autoComplete="email"
                  style={{
                    width: '100%',
                    padding: '9px 11px 9px 34px',
                    border: `1px solid ${error ? '#e74c3c' : '#d0d5de'}`,
                    borderRadius: '6px',
                    fontSize: '13px',
                    color: '#1e2329',
                    backgroundColor: '#ffffff',
                    outline: 'none',
                    boxSizing: 'border-box',
                    transition: 'border-color 0.15s',
                  }}
                  onFocus={e => { e.target.style.borderColor = '#1e6b40'; e.target.style.boxShadow = '0 0 0 2px rgba(30,107,64,0.1)'; }}
                  onBlur={e => { e.target.style.borderColor = error ? '#e74c3c' : '#d0d5de'; e.target.style.boxShadow = 'none'; }}
                />
              </div>
            </div>

            {/* Password */}
            <div style={{ marginBottom: '6px' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#3d4554', marginBottom: '5px' }}>
                Mot de passe
              </label>
              <div style={{ position: 'relative' }}>
                <Lock
                  size={14}
                  style={{ position: 'absolute', left: '11px', top: '50%', transform: 'translateY(-50%)', color: '#8490a0' }}
                />
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  style={{
                    width: '100%',
                    padding: '9px 36px 9px 34px',
                    border: `1px solid ${error ? '#e74c3c' : '#d0d5de'}`,
                    borderRadius: '6px',
                    fontSize: '13px',
                    color: '#1e2329',
                    backgroundColor: '#ffffff',
                    outline: 'none',
                    boxSizing: 'border-box',
                  }}
                  onFocus={e => { e.target.style.borderColor = '#1e6b40'; e.target.style.boxShadow = '0 0 0 2px rgba(30,107,64,0.1)'; }}
                  onBlur={e => { e.target.style.borderColor = error ? '#e74c3c' : '#d0d5de'; e.target.style.boxShadow = 'none'; }}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  style={{
                    position: 'absolute',
                    right: '10px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    border: 'none',
                    background: 'none',
                    color: '#8490a0',
                    cursor: 'pointer',
                    padding: '2px',
                  }}
                >
                  {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            {/* Forgot password */}
            <div style={{ textAlign: 'right', marginBottom: '18px' }}>
              <button
                type="button"
                style={{
                  border: 'none',
                  background: 'none',
                  color: '#1e6b40',
                  fontSize: '12px',
                  cursor: 'pointer',
                  fontWeight: 500,
                  textDecoration: 'underline',
                }}
              >
                Mot de passe oublié ?
              </button>
            </div>

            {/* Error */}
            {error && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '8px',
                  padding: '10px 12px',
                  backgroundColor: '#fdecea',
                  border: '1px solid #f5c6c2',
                  borderRadius: '6px',
                  marginBottom: '16px',
                }}
              >
                <AlertCircle size={14} style={{ color: '#c0392b', flexShrink: 0, marginTop: '1px' }} />
                <span style={{ fontSize: '12px', color: '#9b1c1c' }}>{error}</span>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '10px',
                backgroundColor: loading ? '#5a8a6a' : '#1e6b40',
                color: '#ffffff',
                border: 'none',
                borderRadius: '6px',
                fontSize: '13px',
                fontWeight: 600,
                cursor: loading ? 'not-allowed' : 'pointer',
                letterSpacing: '0.02em',
                transition: 'background-color 0.15s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
              }}
            >
              {loading ? (
                <>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" style={{ animation: 'spin 0.8s linear infinite' }} />
                  </svg>
                  Connexion en cours…
                </>
              ) : (
                'Se connecter'
              )}
            </button>
          </form>

          <div style={{ marginTop: '24px', textAlign: 'center', fontSize: '11px', color: '#a8b0be' }}>
            Accès réservé aux agents habilités du PGMA.<br />
            Toute tentative d'accès non autorisée est tracée et sanctionnée.
          </div>
        </div>
      </div>
    </div>
  );
}