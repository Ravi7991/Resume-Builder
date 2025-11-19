// Simple skill inference from transcribed text
// In production, use NLP or ML models

const commonSkills = [
  'JavaScript',
  'Python',
  'Java',
  'React',
  'Node.js',
  'MongoDB',
  'SQL',
  'AWS',
  'Docker',
  'Git',
  'Communication',
  'Leadership',
  'Problem Solving',
  'Data Analysis',
  'Project Management',
];

const inferSkillsFromText = (text) => {
  if (!text || typeof text !== 'string') return [];
  
  const textLower = text.toLowerCase();
  const skills = commonSkills.filter((skill) => textLower.includes(skill.toLowerCase()));
  
  return skills.length > 0 ? skills : [];
};

module.exports = { inferSkillsFromText };
