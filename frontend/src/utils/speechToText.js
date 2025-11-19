export const speechToText = () => {
  return new Promise((resolve, reject) => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      reject(new Error('Speech Recognition not supported in this browser'));
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    let transcript = '';

    recognition.onstart = () => console.log('Listening...');

    recognition.onresult = (event) => {
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          transcript += event.results[i][0].transcript + ' ';
        }
      }
    };

    recognition.onend = () => resolve(transcript.trim());
    recognition.onerror = (event) => reject(new Error(event.error));

    recognition.start();
  });
};

export const continuousSpeech = (callback, onStop) => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    alert('Speech Recognition not supported');
    return null;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = 'en-IN';
  recognition.continuous = true;
  recognition.interimResults = true;

  recognition.onresult = (event) => {
    let interimTranscript = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const transcript = event.results[i][0].transcript;
      if (event.results[i].isFinal) {
        callback(transcript, true);
      } else {
        interimTranscript += transcript;
      }
    }
    if (interimTranscript) callback(interimTranscript, false);
  };

  recognition.onerror = (event) => console.error('Speech error:', event.error);
  recognition.onend = () => onStop && onStop();

  recognition.start();
  return recognition;
};
