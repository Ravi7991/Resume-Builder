import React, { useState } from 'react';

const styles = {
  card: {
    backgroundColor: 'white',
    borderRadius: '0.75rem',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
    padding: '1.5rem',
  },
  cardTitle: {
    fontSize: '1.875rem',
    fontWeight: 'bold',
    marginBottom: '1.5rem',
    color: '#2563eb',
  },
  sectionDivider: {
    marginBottom: '1.5rem',
    paddingBottom: '1.5rem',
    borderBottom: '2px solid #e5e7eb',
  },
  sectionTitle: {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
    color: '#1f2937',
  },
  input: {
    width: '100%',
    padding: '0.75rem 1rem',
    border: '2px solid #d1d5db',
    borderRadius: '0.5rem',
    fontSize: '1rem',
    marginBottom: '0.75rem',
    fontFamily: 'inherit',
    transition: 'all 0.2s ease',
    boxSizing: 'border-box',
  },
  textarea: {
    width: '100%',
    padding: '0.75rem 1rem',
    border: '2px solid #d1d5db',
    borderRadius: '0.5rem',
    fontSize: '1rem',
    marginBottom: '0.75rem',
    fontFamily: 'inherit',
    minHeight: '6rem',
    resize: 'none',
    transition: 'all 0.2s ease',
    boxSizing: 'border-box',
  },
  button: {
    width: '100%',
    padding: '0.75rem 1rem',
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none',
    borderRadius: '0.5rem',
    fontSize: '1.125rem',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
};

export default function FormInput({ onSave }) {
  const [formData, setFormData] = useState({
    basic: { name: '', email: '', phone: '', summary: '' },
    skills: [],
  });

  const handleBasicChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      basic: { ...prev.basic, [name]: value },
    }));
  };

  const handleSkillChange = (value) => {
    const skillsArray = value.split(',').map((s) => s.trim());
    setFormData((prev) => ({ ...prev, skills: skillsArray }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.basic.name.trim()) {
      alert('❌ Please enter your name');
      return;
    }
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} style={styles.card}>
      <h2 style={styles.cardTitle}>📝 Form Input</h2>

      <div style={styles.sectionDivider}>
        <h3 style={styles.sectionTitle}>Basic Information</h3>
        <input
          type="text"
          name="name"
          placeholder="Full Name *"
          value={formData.basic.name}
          onChange={handleBasicChange}
          required
          style={{...styles.input, marginBottom: '0.75rem'}}
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.basic.email}
          onChange={handleBasicChange}
          style={{...styles.input, marginBottom: '0.75rem'}}
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.basic.phone}
          onChange={handleBasicChange}
          style={{...styles.input, marginBottom: '0.75rem'}}
        />
        <textarea
          name="summary"
          placeholder="Professional Summary"
          value={formData.basic.summary}
          onChange={handleBasicChange}
          style={{...styles.textarea, height: '6rem'}}
        />
      </div>

      <div style={{marginBottom: '1.5rem'}}>
        <h3 style={styles.sectionTitle}>Skills</h3>
        <input
          type="text"
          placeholder="e.g., JavaScript, React, Node.js (comma-separated)"
          defaultValue={formData.skills.join(', ')}
          onChange={(e) => handleSkillChange(e.target.value)}
          style={styles.input}
        />
      </div>

      <button
        type="submit"
        style={styles.button}
        onMouseEnter={(e) => e.target.style.backgroundColor = '#1e40af'}
        onMouseLeave={(e) => e.target.style.backgroundColor = '#2563eb'}
      >
        ✅ Save Resume from Form
      </button>
    </form>
  );
}
