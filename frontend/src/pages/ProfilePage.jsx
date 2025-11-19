import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const styles = {
  container: { minHeight: '100vh', background: 'linear-gradient(135deg, #eff6ff 0%, #e0e7ff 100%)', padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  maxWidth: { maxWidth: '48rem', margin: '0 auto' },
  header: { marginBottom: '2rem', textAlign: 'center' },
  title: { fontSize: '2.25rem', fontWeight: 'bold', background: 'linear-gradient(to right, #2563eb, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '0.5rem' },
  subtitle: { color: '#4b5563' },
  card: { backgroundColor: 'white', borderRadius: '0.75rem', boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)', padding: '1.5rem' },
  contactSection: { marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '2px solid #e5e7eb', color: '#4b5563' },
  contactItem: { marginBottom: '0.25rem' },
  section: { marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '2px solid #e5e7eb' },
  sectionTitle: { fontSize: '1.5rem', fontWeight: 'bold', color: '#2563eb', marginBottom: '1rem' },
  skillsContainer: { display: 'flex', flexWrap: 'wrap', gap: '0.75rem' },
  skillBadge: { background: 'linear-gradient(to right, #3b82f6, #a855f7)', color: 'white', padding: '0.5rem 1rem', borderRadius: '9999px', fontWeight: 600, fontSize: '0.875rem' },
  footer: { marginTop: '2rem', padding: '1rem', backgroundColor: '#eff6ff', borderRadius: '0.5rem', textAlign: 'center', border: '2px solid #bfdbfe', color: '#4b5563' },
  backLink: { textAlign: 'center', marginTop: '2rem' },
  backButton: { display: 'inline-block', padding: '0.75rem 2rem', backgroundColor: 'white', color: '#2563eb', border: '2px solid #2563eb', borderRadius: '0.5rem', fontSize: '1.125rem', fontWeight: 'bold', textDecoration: 'none', cursor: 'pointer' },
};

export default function ProfilePage() {
  const { id } = useParams();
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchResume = async () => {
      try {
        console.log('Fetching resume', id);
        const response = await fetch(`/api/resumes/${id}`);
        console.log('Response status', response.status);
        if (!response.ok) throw new Error('Resume not found');
        const data = await response.json();
        // API may return { success: true, resume }
        const resolved = data.resume || data;
        console.log('Fetched resume data', resolved);
        setResume(resolved);
      } catch (err) {
        setError('❌ Resume not found');
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchResume();
  }, [id]);

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={{fontSize: '1.5rem', fontWeight: 'bold', color: '#4b5563'}}>⏳ Loading profile...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <p style={{fontSize: '1.5rem', fontWeight: 'bold', color: '#dc2626', textAlign: 'center'}}>{error}</p>
          <a href="/" style={{...styles.backButton, display: 'block', textAlign: 'center', marginTop: '1rem'}}>
            Back to Builder
          </a>
        </div>
      </div>
    );
  }

  if (!resume) {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <p style={{fontSize: '1.25rem', color: '#4b5563', textAlign: 'center'}}>No resume data available</p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.maxWidth}>
        <div style={styles.header}>
          <h1 style={styles.title}>📄 {resume.basic.name}</h1>
          <p style={styles.subtitle}>Public Resume Profile</p>
        </div>

        <div style={styles.card}>
          <div style={styles.contactSection}>
            {resume.basic.email && (
              <p style={styles.contactItem}>📧 {resume.basic.email}</p>
            )}
            {resume.basic.phone && (
              <p style={styles.contactItem}>📱 {resume.basic.phone}</p>
            )}
          </div>

          {resume.basic.summary && (
            <div style={styles.section}>
              <h2 style={styles.sectionTitle}>Professional Summary</h2>
              <p style={{color: '#374151', lineHeight: '1.625', fontSize: '1.125rem'}}>
                {resume.basic.summary}
              </p>
            </div>
          )}

          {resume.skills && resume.skills.length > 0 && (
            <div style={{marginBottom: '2rem'}}>
              <h2 style={styles.sectionTitle}>Skills</h2>
              <div style={styles.skillsContainer}>
                {resume.skills.map((skill, i) => (
                  <span key={i} style={styles.skillBadge}>{skill}</span>
                ))}
              </div>
            </div>
          )}

          <div style={styles.footer}>
            <p>
              📄 Created with{' '}
              <span style={{fontWeight: 'bold', color: '#2563eb'}}>
                Universal Resume Builder - Bharat 🇮🇳
              </span>
            </p>
          </div>
        </div>

        <div style={styles.backLink}>
          <a
            href="/"
            style={{...styles.backButton, onMouseEnter: 'this.style.backgroundColor = "#eff6ff"', onMouseLeave: 'this.style.backgroundColor = "white"'}}
          >
            ← Back to Builder
          </a>
        </div>
      </div>
    </div>
  );
}
