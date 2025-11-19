import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';

const styles = {
  card: { backgroundColor: 'white', borderRadius: '0.75rem', boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)', padding: '1.5rem' },
  cardTitle: { fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#16a34a', display: 'flex', alignItems: 'center', gap: '0.5rem' },
  resumeContent: { backgroundColor: 'white', borderRadius: '0.5rem', padding: '1.5rem', border: '2px solid #d1d5db', marginBottom: '1.5rem', maxHeight: '24rem', overflowY: 'auto' },
  resumeName: { fontSize: '1.875rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '0.5rem' },
  contactInfo: { color: '#4b5563', marginBottom: '0.25rem', fontSize: '0.875rem' },
  skillsContainer: { display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.75rem' },
  skillBadge: { background: 'linear-gradient(to right, #3b82f6, #a855f7)', color: 'white', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 600 },
  qrSection: { marginBottom: '1.5rem', textAlign: 'center' },
  qrLabel: { fontWeight: 'bold', color: '#1f2937', marginBottom: '0.75rem' },
  qrImage: { width: '10rem', height: '10rem', margin: '0 auto', border: '4px solid #d1d5db', borderRadius: '0.5rem' },
  buttonContainer: { display: 'flex', flexDirection: 'column', gap: '0.75rem' },
  button: { width: '100%', padding: '0.75rem 1rem', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '0.5rem', fontSize: '1.125rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' },
  buttonSecondary: { width: '100%', padding: '0.75rem 1rem', backgroundColor: '#8b5cf6', color: 'white', border: 'none', borderRadius: '0.5rem', fontSize: '1.125rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' },
  buttonOutline: { width: '100%', padding: '0.75rem 1rem', backgroundColor: 'white', color: '#2563eb', border: '2px solid #2563eb', borderRadius: '0.5rem', fontSize: '1.125rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', textDecoration: 'none' },
};

export default function ResumePreview({ resume }) {
  const [qrCodeUrl, setQrCodeUrl] = useState('');

  useEffect(() => {
    if (resume && resume._id) {
      const profileUrl = `${window.location.origin}/profile/${resume._id}`;
      console.log('Generating QR for', profileUrl);
      QRCode.toDataURL(profileUrl, { errorCorrectionLevel: 'H' })
        .then((dataUrl) => {
          console.log('QR generated');
          setQrCodeUrl(dataUrl);
        })
        .catch((err) => {
          console.error('QR Generation Error:', err);
          setQrCodeUrl('');
        });
    }
  }, [resume]);

  if (!resume) {
    return (
      <div style={{...styles.card, textAlign: 'center'}}>
        <p style={{fontSize: '1.25rem', color: '#9ca3af'}}>No resume to preview</p>
      </div>
    );
  }

  const downloadPDF = async () => {
    try {
      const response = await fetch(`/api/resumes/${resume._id}/pdf`, { method: 'GET' });
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${resume.basic.name}-resume.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading PDF:', error);
      alert('❌ Failed to download PDF');
    }
  };

  const shareQR = () => {
    if (!qrCodeUrl) {
      alert('QR code not ready yet');
      return;
    }

    // If it's a data URL, download directly
    if (qrCodeUrl.startsWith('data:')) {
      const link = document.createElement('a');
      link.href = qrCodeUrl;
      link.download = `resume-qr-${resume._id}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }

    // Otherwise fetch the image as blob and download
    fetch(qrCodeUrl)
      .then((res) => res.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `resume-qr-${resume._id}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      })
      .catch((err) => {
        console.error('Failed to download QR:', err);
        alert('❌ Failed to download QR');
      });
  };

  return (
    <div style={styles.card}>
      <h2 style={styles.cardTitle}>👁️ Resume Preview</h2>

      <div style={styles.resumeContent}>
        <h3 style={styles.resumeName}>{resume.basic.name}</h3>

        {resume.basic.email && (
          <p style={styles.contactInfo}>📧 {resume.basic.email}</p>
        )}
        {resume.basic.phone && (
          <p style={styles.contactInfo}>📱 {resume.basic.phone}</p>
        )}

        {resume.basic.summary && (
          <div style={{marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid #e5e7eb'}}>
            <h4 style={{fontWeight: 'bold', color: '#1f2937', marginBottom: '0.5rem', fontSize: '0.875rem'}}>Summary</h4>
            <p style={{color: '#374151', fontSize: '0.875rem', lineHeight: '1.625'}}>
              {resume.basic.summary}
            </p>
          </div>
        )}

        {resume.skills && resume.skills.length > 0 && (
          <div>
            <h4 style={{fontWeight: 'bold', color: '#1f2937', marginBottom: '0.75rem', fontSize: '0.875rem'}}>Skills</h4>
            <div style={styles.skillsContainer}>
              {resume.skills.map((skill, i) => (
                <span key={i} style={styles.skillBadge}>{skill}</span>
              ))}
            </div>
          </div>
        )}
      </div>

      {qrCodeUrl && (
        <div style={styles.qrSection}>
          <h4 style={styles.qrLabel}>📱 QR Code</h4>
          <img
            src={qrCodeUrl}
            alt="QR Code"
            style={styles.qrImage}
          />
        </div>
      )}

      <div style={styles.buttonContainer}>
        <button
          onClick={downloadPDF}
          style={styles.button}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#1e40af'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#2563eb'}
        >
          📥 Download PDF
        </button>
        <button
          onClick={shareQR}
          style={styles.buttonSecondary}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#7c3aed'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#8b5cf6'}
        >
          📤 Share QR Code
        </button>
        <a
          href={`/profile/${resume._id}`}
          target="_blank"
          rel="noopener noreferrer"
          style={styles.buttonOutline}
          onMouseEnter={(e) => {e.target.style.backgroundColor = '#eff6ff'; e.target.style.color = '#2563eb'}}
          onMouseLeave={(e) => {e.target.style.backgroundColor = 'white'; e.target.style.color = '#2563eb'}}
        >
          👤 View Public Profile
        </a>
      </div>
    </div>
  );
}
