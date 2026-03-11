import apiClient from './apiClient';

export const authService = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (credentials) => apiClient.post('/auth/login', credentials),
  refreshToken: (refreshToken) => apiClient.post('/auth/refresh-token', { refreshToken }),
  getCurrentUser: () => apiClient.get('/auth/me'),
  updateProfile: (data) => apiClient.put('/auth/profile', data),
};

export const projectService = {
  createProject: (data) => apiClient.post('/projects', data),
  getProjects: (params) => apiClient.get('/projects', { params }),
  getProjectById: (projectId) => apiClient.get(`/projects/${projectId}`),
  updateProject: (projectId, data) => apiClient.put(`/projects/${projectId}`, data),
  deleteProject: (projectId) => apiClient.delete(`/projects/${projectId}`),
  addProjectMember: (projectId, data) => apiClient.post(`/projects/${projectId}/members`, data),
  removeProjectMember: (projectId, userId) => apiClient.delete(`/projects/${projectId}/members/${userId}`),
};

export const taskService = {
  createTask: (data) => apiClient.post('/tasks', data),
  getTasks: (params) => apiClient.get('/tasks', { params }),
  getTaskById: (taskId) => apiClient.get(`/tasks/${taskId}`),
  updateTask: (taskId, data) => apiClient.put(`/tasks/${taskId}`, data),
  deleteTask: (taskId) => apiClient.delete(`/tasks/${taskId}`),
  updateTaskStatus: (taskId, status) => apiClient.patch(`/tasks/${taskId}/status`, { status }),
  reorderTasks: (tasks) => apiClient.post('/tasks/reorder', { tasks }),
  addComment: (taskId, comment) => apiClient.post(`/tasks/${taskId}/comments`, { text: comment }),
  addWatcher: (taskId) => apiClient.post(`/tasks/${taskId}/watchers`),
};

export const sprintService = {
  createSprint: (data) => apiClient.post('/sprints', data),
  getSprints: (params) => apiClient.get('/sprints', { params }),
  getSprintById: (sprintId) => apiClient.get(`/sprints/${sprintId}`),
  updateSprint: (sprintId, data) => apiClient.put(`/sprints/${sprintId}`, data),
  startSprint: (sprintId) => apiClient.post(`/sprints/${sprintId}/start`),
  completeSprint: (sprintId, data) => apiClient.post(`/sprints/${sprintId}/complete`, data),
  getSprintBurndown: (sprintId) => apiClient.get(`/sprints/${sprintId}/burndown`),
};

export const teamService = {
  createTeam: (data) => apiClient.post('/teams', data),
  getTeams: () => apiClient.get('/teams'),
  getTeamById: (teamId) => apiClient.get(`/teams/${teamId}`),
  updateTeam: (teamId, data) => apiClient.put(`/teams/${teamId}`, data),
  addTeamMember: (teamId, data) => apiClient.post(`/teams/${teamId}/members`, data),
  removeTeamMember: (teamId, userId) => apiClient.delete(`/teams/${teamId}/members/${userId}`),
  updateMemberRole: (teamId, userId, role) => apiClient.put(`/teams/${teamId}/members/${userId}/role`, { role }),
};
