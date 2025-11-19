import React from 'react';
import { Link } from 'react-router-dom';

const styles = {
  container: { minHeight: '100vh', background: 'linear-gradient(135deg, #eff6ff 0%, #e0e7ff 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  card: { backgroundColor: 'white', borderRadius: '0.75rem', boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)', padding: '1.5rem', textAlign: 'center' },
  title: { fontSize: '6rem', fontWeight: 'bold', background: 'linear-gradient(to right, #2563eb, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '1rem' },
  subtitle: { fontSize: '1.5rem', fontWeight: 'bold', color: '#4b5563', marginBottom: '1.5rem' },
  link: { display: 'inline-block', padding: '0.75rem 2rem', backgroundColor: '#2563eb', color: 'white', borderRadius: '0.5rem', fontSize: '1.125rem', fontWeight: 'bold', textDecoration: 'none', cursor: 'pointer' },
};

export default function NotFound() {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>404</h1>
        <p style={styles.subtitle}>Page not found</p>
        <Link
          to="/"
          style={styles.link}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#1e40af'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#2563eb'}
        >
          ← Go Home
        </Link>
      </div>
    </div>
  );
}
