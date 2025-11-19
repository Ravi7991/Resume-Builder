import React, { useState } from 'react';
import FormInput from '../components/FormInput';
import VoiceInput from '../components/VoiceInput';
import ResumePreview from '../components/ResumePreview';
import { useResume } from '../context/ResumeContext';

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #eff6ff 0%, #faf5ff 50%, #fdf2f8 100%)',
    padding: '1.5rem',
  },
  maxWidth: {
    maxWidth: '80rem',
    margin: '0 auto',
  },
  header: {
    textAlign: 'center',
    marginBottom: '2rem',
  },
  title: {
    fontSize: '3rem',
    fontWeight: 'bold',
    background: 'linear-gradient(to right, #2563eb, #9333ea)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    marginBottom: '0.75rem',
  },
  subtitle: {
    fontSize: '1.25rem',
    color: '#4b5563',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '2rem',
  },
};

export default function Builder() {
  const { currentResume, addResume } = useResume();

  const handleFormSave = async (formData) => {
    try {
      console.log('📤 Sending form data:', formData);
      const response = await fetch('/api/resumes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      console.log('📥 Response status:', response.status);
      if (!response.ok) {
        const errorData = await response.json();
        console.error('Response error:', errorData);
        throw new Error(errorData.error || 'Failed to save');
      }

      const data = await response.json();
      console.log('✅ Save successful:', data);
      // backend returns { success: true, resume }
      addResume(data.resume || data);
      alert('✅ Resume saved successfully!');
    } catch (error) {
      console.error('❌ Error:', error);
      alert('❌ Failed to save resume: ' + error.message);
    }
  };

  const handleVoiceSave = async (resumeData) => {
    try {
      console.log('📤 Sending voice data:', resumeData);
      const response = await fetch('/api/resumes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(resumeData),
      });

      console.log('📥 Response status:', response.status);
      if (!response.ok) {
        const errorData = await response.json();
        console.error('Response error:', errorData);
        throw new Error(errorData.error || 'Failed to save');
      }
      
      const data = await response.json();
      console.log('✅ Save successful:', data);
      addResume(data.resume || data);
      alert('✅ Voice resume saved!');
    } catch (error) {
      console.error('❌ Error:', error);
      alert('❌ Failed to save resume: ' + error.message);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.maxWidth}>
        <div style={styles.header}>
          <h1 style={styles.title}>🇮🇳 Universal Resume Builder — Bharat</h1>
          <p style={styles.subtitle}>
            Create your professional resume via form or voice. Get instant PDF, QR code & public profile!
          </p>
        </div>

        <div style={styles.grid}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <FormInput onSave={handleFormSave} />
            <VoiceInput onSave={handleVoiceSave} />
          </div>

          <div style={{
            backgroundColor: 'white',
            borderRadius: '0.75rem',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
            padding: '1.5rem',
            minHeight: '500px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            {currentResume ? (
              <ResumePreview resume={currentResume} />
            ) : (
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#9ca3af', marginBottom: '0.75rem' }}>
                  📄 Preview Area
                </p>
                <p style={{ color: '#6b7280' }}>Create a resume to see preview here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
