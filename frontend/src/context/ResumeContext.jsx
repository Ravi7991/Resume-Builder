import React, { createContext, useState, useContext } from 'react';

const ResumeContext = createContext();

function ResumeProvider({ children }) {
  const [currentResume, setCurrentResume] = useState(null);
  const [allResumes, setAllResumes] = useState([]);

  const addResume = (resume) => {
    setCurrentResume(resume);
    setAllResumes((prev) => [resume, ...prev]);
  };

  const value = {
    currentResume,
    setCurrentResume,
    allResumes,
    setAllResumes,
    addResume,
  };

  return <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>;
}

function useResume() {
  const context = useContext(ResumeContext);
  if (!context) throw new Error('useResume must be used within ResumeProvider');
  return context;
}

export { ResumeProvider, useResume };
