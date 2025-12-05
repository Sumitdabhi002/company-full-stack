import all_api from "../all_api"; 

// Create new project
export const createProject = (data) => all_api.post("projects/", data);

// Get all projects (with team members)
export const getProjects = () => all_api.get("projects/");

// Get project details by ID
export const getProjectById = (id) => all_api.get(`projects/${id}/`);

// Add member to project
export const addMemberToProject = (id, data) =>
  all_api.put(`projects/${id}/add-member/`, data);

// Delete project (if end date passed)
export const deleteProject = (id) => all_api.delete(`projects/${id}/`);

// Update project status
export const updateProject = (id, data) =>
  all_api.put(`projects/${id}/update-status/`, data);

// Get project budget
export const getProjectBudget = (id) =>
  all_api.get(`projects/${id}/budget/`);

// NEW projects
export const getNewProjects = () => all_api.get("projects/new/");

// ON-GOING projects
export const getOngoingProjects = () => all_api.get("projects/on-going/");

// ENDED projects
export const getEndedProjects = () => all_api.get("projects/ended/");
