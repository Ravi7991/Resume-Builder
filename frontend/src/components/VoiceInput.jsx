import React, { useState, useEffect } from 'react';

const styles = {
  card: { backgroundColor: 'white', borderRadius: '0.75rem', boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)', padding: '1.5rem' },
  cardTitle: { fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#a855f7', display: 'flex', alignItems: 'center', gap: '0.5rem' },
  buttonContainer: { display: 'flex', gap: '0.75rem', marginBottom: '1.5rem' },
  buttonStart: { flex: 1, padding: '0.75rem 1rem', backgroundColor: '#8b5cf6', color: 'white', border: 'none', borderRadius: '0.5rem', fontSize: '1.125rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' },
  buttonStop: { flex: 1, padding: '0.75rem 1rem', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '0.5rem', fontSize: '1.125rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', animation: 'pulse 2s infinite' },
  transcriptBox: { backgroundColor: '#f3f4f6', borderRadius: '0.5rem', padding: '1rem', minHeight: '150px', maxHeight: '300px', overflowY: 'auto', marginBottom: '1rem', border: '2px solid #d8b4fe', color: '#374151', whiteSpace: 'pre-wrap', lineHeight: '1.625' },
  button: { width: '100%', padding: '0.75rem 1rem', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '0.5rem', fontSize: '1.125rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s ease' },
};

export default function VoiceInput({ onSave }) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [recognition, setRecognition] = useState(null);

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.warn('Speech Recognition not supported');
      return;
    }

    const recognitionInstance = new SpeechRecognition();
    recognitionInstance.continuous = true;
    recognitionInstance.interimResults = true;
    recognitionInstance.lang = 'en-IN';

    recognitionInstance.onstart = () => {
      setIsListening(true);
    };

    recognitionInstance.onresult = (event) => {
      let interimTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcriptSegment = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          setTranscript((prev) => prev + ' ' + transcriptSegment);
        } else {
          interimTranscript += transcriptSegment;
        }
      }
    };

    recognitionInstance.onerror = (event) => {
      console.error('Speech recognition error', event.error);
    };

    recognitionInstance.onend = () => {
      setIsListening(false);
    };

    setRecognition(recognitionInstance);

    return () => {
      recognitionInstance.abort();
    };
  }, []);

  const startListening = () => {
    if (recognition) {
      setTranscript('');
      recognition.start();
    }
  };

  const stopListening = () => {
    if (recognition) {
      recognition.stop();
    }
  };

  const handleSaveFromVoice = async () => {
    if (!transcript.trim()) {
      alert('❌ Please record your resume first');
      return;
    }

    const resumeData = {
      basic: {
        name: 'Voice Resume ' + new Date().toLocaleTimeString(),
        email: '',
        phone: '',
        summary: transcript,
      },
      experience: [],
      education: [],
      skills: extractSkills(transcript),
    };

    onSave(resumeData);
  };

  const extractSkills = (text) => {
    const commonSkills = [
      'JavaScript',
      'React',
      'Node',
      'Python',
      'Java',
      'CSS',
      'HTML',
      'SQL',
      'MongoDB',
      'AWS',
      'Docker',
      'Git',
      'Express',
      'Vue',
      'Angular',
      'TypeScript',
    ];
    return commonSkills.filter((skill) =>
      text.toLowerCase().includes(skill.toLowerCase())
    );
  };

  return (
    <div style={styles.card}>
      <h2 style={styles.cardTitle}>🎤 Voice Input</h2>

      <div style={styles.buttonContainer}>
        {!isListening ? (
          <button
            onClick={startListening}
            style={{...styles.buttonStart}}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#7c3aed'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#8b5cf6'}
          >
            🎙️ Start Listening
          </button>
        ) : (
          <button
            onClick={stopListening}
            style={{...styles.buttonStop}}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#1e40af'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#2563eb'}
          >
            ⏹️ Stop Recording
          </button>
        )}
      </div>

      <div style={styles.transcriptBox}>
        {transcript || '🎵 Your speech will appear here...'}
      </div>

      <button
        onClick={handleSaveFromVoice}
        disabled={!transcript.trim()}
        style={{...styles.button, opacity: transcript.trim() ? 1 : 0.5, cursor: transcript.trim() ? 'pointer' : 'not-allowed'}}
        onMouseEnter={(e) => !transcript.trim() || (e.target.style.backgroundColor = '#1e40af')}
        onMouseLeave={(e) => !transcript.trim() || (e.target.style.backgroundColor = '#2563eb')}
      >
        ✅ Save Resume from Voice
      </button>
    </div>
  );
}
