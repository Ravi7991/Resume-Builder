import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

export const resumeApi = {
  createResume: (data) => axios.post(`${API_BASE}/resumes`, data),
  getAllResumes: () => axios.get(`${API_BASE}/resumes`),
  getResumeById: (id) => axios.get(`${API_BASE}/resumes/${id}`),
  updateResume: (id, data) => axios.put(`${API_BASE}/resumes/${id}`, data),
  deleteResume: (id) => axios.delete(`${API_BASE}/resumes/${id}`),
  generatePDF: (id) => axios.get(`${API_BASE}/resumes/${id}/pdf`),
};

export const versionApi = {
  getVersions: (resumeId) => axios.get(`${API_BASE}/versions/${resumeId}/versions`),
  restoreVersion: (resumeId, versionId) =>
    axios.post(`${API_BASE}/versions/${resumeId}/versions/${versionId}/restore`),
};

export const commentApi = {
  getComments: (resumeId) => axios.get(`${API_BASE}/comments/${resumeId}/comments`),
  addComment: (resumeId, data) => axios.post(`${API_BASE}/comments/${resumeId}/comments`, data),
  updateComment: (commentId, data) => axios.put(`${API_BASE}/comments/${commentId}`, data),
  deleteComment: (commentId) => axios.delete(`${API_BASE}/comments/${commentId}`),
};

export const uploadApi = {
  uploadImage: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return axios.post(`${API_BASE}/upload`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};
