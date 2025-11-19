// In-memory storage for development when MongoDB is unavailable
const store = {
  resumes: [],
  versions: [],
  comments: [],
  nextResumeId: 1,
};

const memoryStore = {
  // Resume operations
  createResume: async (data) => {
    const resume = {
      _id: `mem-${store.nextResumeId++}`,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    store.resumes.push(resume);
    return resume;
  },

  getResumeById: async (id) => {
    return store.resumes.find((r) => r._id === id);
  },

  getAllResumes: async () => {
    return store.resumes;
  },

  updateResume: async (id, data) => {
    const resume = store.resumes.find((r) => r._id === id);
    if (!resume) throw new Error('Resume not found');
    Object.assign(resume, data, { updatedAt: new Date() });
    return resume;
  },

  deleteResume: async (id) => {
    const index = store.resumes.findIndex((r) => r._id === id);
    if (index === -1) throw new Error('Resume not found');
    store.resumes.splice(index, 1);
    return true;
  },

  // Version operations
  createVersion: async (resumeId, versionNumber, data) => {
    const version = {
      _id: `ver-${store.nextResumeId++}`,
      resumeId,
      versionNumber,
      data,
      createdAt: new Date(),
    };
    store.versions.push(version);
    return version;
  },

  getVersionsByResumeId: async (resumeId) => {
    return store.versions.filter((v) => v.resumeId === resumeId);
  },

  // Comment operations
  createComment: async (resumeId, data) => {
    const comment = {
      _id: `com-${store.nextResumeId++}`,
      resumeId,
      ...data,
      createdAt: new Date(),
    };
    store.comments.push(comment);
    return comment;
  },

  getCommentsByResumeId: async (resumeId) => {
    return store.comments.filter((c) => c.resumeId === resumeId);
  },
};

module.exports = memoryStore;
