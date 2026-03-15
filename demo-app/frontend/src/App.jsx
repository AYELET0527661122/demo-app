import { useState, useEffect } from 'react'

function App() {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('/api/message')
      .then(res => res.json())
      .then(data => {
        setMessage(data.text);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.icon}>☁️</div>
        <h1 style={styles.title}>הפרויקט שלי בענן</h1>
        <div style={styles.divider} />
        {loading && <p style={styles.loading}>טוען...</p>}
        {error && <p style={styles.error}>❌ שגיאה בחיבור לשרת</p>}
        {!loading && !error && (
          <p style={styles.message}>{message}</p>
        )}
        <div style={styles.badge}>AWS EC2 · Node.js · React</div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)',
    fontFamily: "'Segoe UI', Arial, sans-serif",
    direction: 'rtl',
  },
  card: {
    background: 'rgba(255,255,255,0.07)',
    backdropFilter: 'blur(12px)',
    border: '1px solid rgba(255,255,255,0.15)',
    borderRadius: '24px',
    padding: '48px 56px',
    textAlign: 'center',
    maxWidth: '480px',
    width: '90%',
    boxShadow: '0 24px 60px rgba(0,0,0,0.4)',
  },
  icon: { fontSize: '56px', marginBottom: '16px' },
  title: {
    color: '#ffffff',
    fontSize: '28px',
    fontWeight: '700',
    margin: '0 0 20px 0',
  },
  divider: {
    height: '2px',
    background: 'linear-gradient(90deg, transparent, #7c6aff, transparent)',
    margin: '0 0 24px 0',
    borderRadius: '2px',
  },
  message: {
    color: '#a78bfa',
    fontSize: '20px',
    lineHeight: '1.6',
    margin: '0 0 28px 0',
  },
  loading: { color: '#aaa', fontSize: '18px' },
  error: { color: '#f87171', fontSize: '18px' },
  badge: {
    display: 'inline-block',
    background: 'rgba(124,106,255,0.2)',
    border: '1px solid rgba(124,106,255,0.4)',
    color: '#c4b5fd',
    fontSize: '13px',
    padding: '6px 16px',
    borderRadius: '999px',
    letterSpacing: '0.5px',
  },
}

export default App
