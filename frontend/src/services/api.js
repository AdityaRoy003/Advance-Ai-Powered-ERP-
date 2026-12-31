import axios from 'axios';

const normalizeApiBaseUrl = (url) => {
  const cleaned = (url || '').trim().replace(/\/+$/, '');
  if (!cleaned) return 'http://localhost:5000/api/v1';
  if (cleaned.endsWith('/api/v1')) return cleaned;
  if (cleaned.endsWith('/api')) return `${cleaned}/v1`;
  return `${cleaned}/api/v1`;
};

export const API_BASE_URL = normalizeApiBaseUrl(import.meta.env.VITE_API_URL);
export const API_ORIGIN = API_BASE_URL.replace(/\/api\/v1$/, '');

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  withCredentials: true
});

apiClient.interceptors.request.use((config) => {
  // Attach CSRF token if cookie is present
  const match = document.cookie.match(/(?:^|; )XSRF-TOKEN=([^;]*)/);
  if (match && match[1]) {
    config.headers['X-XSRF-TOKEN'] = decodeURIComponent(match[1]);
  }

  const savedUser = localStorage.getItem('eduverse_user');
  if (savedUser) {
    try {
      const parsed = JSON.parse(savedUser);
      if (parsed?.token) {
        config.headers.Authorization = `Bearer ${parsed.token}`;
      } else {
        const role = parsed?.role ? String(parsed.role).toLowerCase() : 'student';
        config.headers.Authorization = `Bearer demo-${role}-token`;
      }
      if (parsed?.email) config.headers['X-User-Email'] = parsed.email;
      if (parsed?.role) config.headers['X-User-Role'] = parsed.role;
      if (parsed?.id || parsed?._id) config.headers['X-User-Id'] = String(parsed.id || parsed._id);
    } catch (e) {
      console.error('Error parsing token from storage', e);
      config.headers.Authorization = 'Bearer demo-student-token';
    }
  } else {
    config.headers.Authorization = 'Bearer demo-student-token';
  }
  return config;
});

export const AuthAPI = {
  forgotPassword: async (email) => {
    const res = await apiClient.post('/auth/forgot-password', { email });
    return res.data;
  },
  resetPassword: async ({ email, otp, newPassword }) => {
    const res = await apiClient.post('/auth/reset-password', { email, otp, newPassword });
    return res.data;
  },
  updateProfile: async (profileData) => {
    const res = await apiClient.put('/auth/profile', profileData);
    return res.data?.data || res.data;
  },
  deleteAccount: async (payload = {}) => {
    const res = await apiClient.delete('/auth/delete-account', { data: payload });
    return res.data;
  }
};

export const UsersAPI = {
  getAll: async (params = {}) => {
    try {
      const res = await apiClient.get('/users', { params });
      return res.data?.data || res.data || [];
    } catch (err) {
      return [];
    }
  },
  create: async (userData) => {
    const res = await apiClient.post('/users', userData);
    return res.data?.data || res.data;
  },
  update: async (id, userData) => {
    const res = await apiClient.put(`/users/${id}`, userData);
    return res.data?.data || res.data;
  },
  getById: async (id) => {
    const res = await apiClient.get(`/users/${id}`);
    return res.data?.data || res.data;
  },
  updateStatus: async (id, status) => {
    const res = await apiClient.patch(`/users/${id}/status`, { status });
    return res.data?.data || res.data;
  },
  resetPassword: async (id, password) => {
    const res = await apiClient.patch(`/users/${id}/password`, { password });
    return res.data?.data || res.data;
  },
  delete: async (id) => {
    const res = await apiClient.delete(`/users/${id}`);
    return res.data;
  },
  deleteMyAccount: async (payload = {}) => {
    let email = payload.email;
    let userId = payload.userId;
    try {
      const savedUser = localStorage.getItem('eduverse_user');
      if (savedUser) {
        const parsed = JSON.parse(savedUser);
        if (!email) email = parsed.email;
        if (!userId) userId = parsed.id || parsed._id;
      }
    } catch {
      // ignore
    }
    const res = await apiClient.delete('/users/me/permanent-delete', {
      data: { ...payload, email, userId }
    });
    return res.data;
  },
  restore: async (id) => {
    const res = await apiClient.post(`/users/${id}/restore`);
    return res.data?.data || res.data;
  },
  bulkImport: async (usersArray) => {
    const res = await apiClient.post('/users/bulk-import', { users: usersArray });
    return res.data;
  }
};

export const CoursesAPI = {
  getAll: async (params = {}) => {
    try {
      const res = await apiClient.get('/courses', { params });
      return res.data?.data || res.data || [];
    } catch (err) {
      return [];
    }
  },
  create: async (courseData) => {
    const res = await apiClient.post('/courses', courseData);
    return res.data?.data || res.data;
  },
  update: async (id, courseData) => {
    const res = await apiClient.put(`/courses/${id}`, courseData);
    return res.data?.data || res.data;
  },
  delete: async (id) => {
    const res = await apiClient.delete(`/courses/${id}`);
    return res.data;
  }
};

export const TimetableAPI = {
  getSchedule: async (params = {}) => {
    try {
      const res = await apiClient.get('/timetable', { params });
      return res.data?.data || res.data || [];
    } catch (err) {
      return [];
    }
  },
  createSlot: async (slotData) => {
    const res = await apiClient.post('/timetable', slotData);
    return res.data?.data || res.data;
  },
  deleteSlot: async (id) => {
    const res = await apiClient.delete(`/timetable/${id}`);
    return res.data;
  }
};

export const PlacementAPI = {
  getDrives: async () => {
    try {
      const res = await apiClient.get('/placement');
      return res.data?.data || res.data || [];
    } catch (err) {
      return [];
    }
  },
  createDrive: async (driveData) => {
    const res = await apiClient.post('/placement', driveData);
    return res.data?.data || res.data;
  },
  apply: async (id) => {
    const res = await apiClient.post(`/placement/${id}/apply`);
    return res.data?.data || res.data;
  }
};

export const DepartmentsAPI = {
  getAll: async () => {
    try {
      const res = await apiClient.get('/departments');
      return res.data?.data || res.data || [];
    } catch (err) {
      return [];
    }
  },
  create: async (deptData) => {
    const res = await apiClient.post('/departments', deptData);
    return res.data?.data || res.data;
  }
};

export const StudentsAPI = {
  getAll: async () => {
    try {
      const res = await apiClient.get('/students');
      return res.data?.data?.students || res.data?.data || [];
    } catch {
      return [];
    }
  },
  getMyProfile: async () => {
    try {
      const res = await apiClient.get('/students/me');
      return res.data?.data || res.data;
    } catch {
      return null;
    }
  },
  getById: async (id) => {
    try {
      const res = await apiClient.get(`/students/${id}`);
      return res.data?.data || res.data;
    } catch {
      return null;
    }
  }
};

export const ExamsAPI = {
  getAll: async () => {
    try {
      const res = await apiClient.get('/exams');
      return res.data?.data?.exams || res.data?.data || res.data || [];
    } catch (err) {
      return [];
    }
  },
  getResults: async (studentId) => {
    try {
      const res = await apiClient.get(`/exams/results/${studentId}`);
      return res.data?.data?.grades || res.data?.data || res.data || [];
    } catch (err) {
      return [];
    }
  }
};

export const AttendanceAPI = {
  getSummary: async () => {
    try {
      const res = await apiClient.get('/attendance');
      return res.data?.data || res.data || { overallPercentage: 0, totalClasses: 0, presentClasses: 0, absentClasses: 0, breakdown: [] };
    } catch (err) {
      return { overallPercentage: 0, totalClasses: 0, presentClasses: 0, absentClasses: 0, breakdown: [] };
    }
  }
};

export const FinanceAPI = {
  getOverview: async () => {
    try {
      const res = await apiClient.get('/finance');
      return res.data?.data || res.data || { totalRevenue: '₹0', pendingFees: '₹0', dispatchedSalaries: '₹0', recentTransactions: [] };
    } catch (err) {
      return { totalRevenue: '₹0', pendingFees: '₹0', dispatchedSalaries: '₹0', recentTransactions: [] };
    }
  }
};

export const LibraryAPI = {
  getBooks: async () => {
    try {
      const res = await apiClient.get('/library');
      return res.data?.data || res.data || [];
    } catch (err) {
      return [];
    }
  },
  getAll: async () => {
    try {
      const res = await apiClient.get('/library');
      return res.data?.data || res.data || [];
    } catch (err) {
      return [];
    }
  }
};

export const HostelAPI = {
  getRooms: async () => {
    try {
      const res = await apiClient.get('/hostel');
      return res.data?.data || res.data || [];
    } catch (err) {
      return [];
    }
  }
};

export const TransportAPI = {
  getRoutes: async () => {
    try {
      const res = await apiClient.get('/transport');
      return res.data?.data || res.data || [];
    } catch (err) {
      return [];
    }
  }
};

export const CybersecurityAPI = {
  getAuditLogs: async () => {
    try {
      const res = await apiClient.get('/cybersecurity');
      return res.data?.data || res.data || [];
    } catch (err) {
      return [];
    }
  }
};

export const NotificationsAPI = {
  getAll: async (params = {}) => {
    try {
      const res = await apiClient.get('/notifications', { params });
      return res.data?.data || res.data || [];
    } catch (err) {
      return [];
    }
  },
  create: async (notifData) => {
    const res = await apiClient.post('/notifications', notifData);
    return res.data?.data || res.data;
  },
  markAsRead: async (id, userId) => {
    const res = await apiClient.patch(`/notifications/${id}/read`, { userId });
    return res.data;
  },
  markAllAsRead: async (userId) => {
    const res = await apiClient.patch('/notifications/mark-all-read', { userId });
    return res.data;
  },
  delete: async (id) => {
    const res = await apiClient.delete(`/notifications/${id}`);
    return res.data;
  }
};

export const InstitutionsAPI = {
  getAll: async (params = {}) => {
    try {
      const res = await apiClient.get('/institutions', { params });
      return res.data?.data || res.data || [];
    } catch (err) {
      return [];
    }
  },
  get: async (id) => {
    try {
      const res = await apiClient.get(`/institutions/${id}`);
      return res.data?.data || res.data;
    } catch (err) {
      return null;
    }
  },
  create: async (data) => {
    const res = await apiClient.post('/institutions', data);
    return res.data?.data || res.data;
  },
  update: async (id, data) => {
    const res = await apiClient.put(`/institutions/${id}`, data);
    return res.data?.data || res.data;
  },
  suspend: async (id) => {
    const res = await apiClient.patch(`/institutions/${id}/suspend`);
    return res.data?.data || res.data;
  },
  reactivate: async (id) => {
    const res = await apiClient.patch(`/institutions/${id}/reactivate`);
    return res.data?.data || res.data;
  },
  delete: async (id) => {
    const res = await apiClient.delete(`/institutions/${id}`);
    return res.data;
  },
  getUsers: async (id, params = {}) => {
    try {
      const res = await apiClient.get(`/institutions/${id}/users`, { params });
      return res.data?.data || res.data || [];
    } catch (err) {
      return [];
    }
  },
  getPublicList: async () => {
    try {
      const res = await apiClient.get('/institutions/public-list');
      return res.data?.data || res.data || [];
    } catch (err) {
      return [];
    }
  },
  onboardWorkspace: async (data) => {
    const res = await apiClient.post('/institutions/onboard-workspace', data);
    return res.data;
  },
  getBilling: async (id = 'current') => {
    try {
      const res = await apiClient.get(`/institutions/${id}/billing`);
      return res.data?.data || res.data;
    } catch (err) {
      return null;
    }
  },
  upgradeSubscription: async (id, data) => {
    const res = await apiClient.post(`/institutions/${id}/billing/upgrade`, data);
    return res.data?.data || res.data;
  }
};

export const AdmissionsAPI = {
  getAll: async (params = {}) => {
    try {
      const res = await apiClient.get('/admissions', { params });
      return res.data?.data || res.data || { applications: [], stageCounts: {} };
    } catch (err) {
      console.error('AdmissionsAPI.getAll error:', err);
      return { applications: [], stageCounts: {} };
    }
  },
  create: async (data) => {
    try {
      const res = await apiClient.post('/admissions/apply', data);
      return res.data?.data || res.data;
    } catch (err) {
      console.error('AdmissionsAPI.create error:', err);
      throw err;
    }
  },
  updateStage: async (id, stage, note = '') => {
    try {
      const res = await apiClient.patch(`/admissions/${id}/stage`, { stage, note });
      return res.data?.data || res.data;
    } catch (err) {
      console.error('AdmissionsAPI.updateStage error:', err);
      throw err;
    }
  },
  track: async (appNumber) => {
    try {
      const res = await apiClient.get(`/admissions/track/${appNumber}`);
      return res.data?.data || res.data;
    } catch (err) {
      console.error('AdmissionsAPI.track error:', err);
      throw err;
    }
  }
};

export const MigrationAPI = {
  validate: async (entityOrPayload, maybeRows) => {
    const payload = typeof entityOrPayload === 'string'
      ? { entity: entityOrPayload, rows: maybeRows }
      : { entity: entityOrPayload.entity || entityOrPayload.targetEntity, rows: entityOrPayload.rows };
    const res = await apiClient.post('/migration/validate', payload);
    return res.data?.data || res.data;
  },
  execute: async (entityOrPayload, maybeRows, maybeMappings) => {
    const payload = typeof entityOrPayload === 'string'
      ? { entity: entityOrPayload, rows: maybeRows, mappings: maybeMappings }
      : { entity: entityOrPayload.entity || entityOrPayload.targetEntity, rows: entityOrPayload.rows, mappings: entityOrPayload.mappings };
    const res = await apiClient.post('/migration/execute', payload);
    return res.data?.data || res.data;
  }
};

export const PlagiarismAPI = {
  scan: async (payloadOrTitle, maybeText, maybeAuthor) => {
    const payload = typeof payloadOrTitle === 'string'
      ? { title: payloadOrTitle, text: maybeText, student: maybeAuthor }
      : payloadOrTitle;
    const res = await apiClient.post('/plagiarism/scan', payload);
    return res;
  }
};

export const LectureSummarizerAPI = {
  process: async (payloadOrTitle, maybeSubject, maybeInstructor, maybeDuration) => {
    const payload = typeof payloadOrTitle === 'string'
      ? { title: payloadOrTitle, course: maybeSubject, lecturer: maybeInstructor, duration: maybeDuration }
      : payloadOrTitle;
    const res = await apiClient.post('/lecture-ai/process', payload);
    return res;
  }
};

export const SSRCompilerAPI = {
  getMetrics: async (paramsOrFramework = {}) => {
    const params = typeof paramsOrFramework === 'string'
      ? { framework: paramsOrFramework }
      : paramsOrFramework;
    const res = await apiClient.get('/ssr/metrics', { params });
    return res;
  }
};

export const AlumniAPI = {
  getDirectory: async (params = {}) => {
    const res = await apiClient.get('/alumni/directory', { params });
    return res;
  },
  getJobs: async (params = {}) => {
    const res = await apiClient.get('/alumni/jobs', { params });
    return res;
  },
  getEndowments: async (params = {}) => {
    const res = await apiClient.get('/alumni/endowments', { params });
    return res;
  },
  pledge: async (payloadOrCampaign, maybeAmount, maybeDonor) => {
    const payload = typeof payloadOrCampaign === 'string'
      ? { campaignId: payloadOrCampaign, amount: maybeAmount, donorName: maybeDonor }
      : payloadOrCampaign;
    const res = await apiClient.post('/alumni/pledge', payload);
    return res;
  }
};

export const LMSAPI = {
  getCourses: async () => {
    try {
      const res = await apiClient.get('/lms/courses');
      return res.data?.data || res.data || [];
    } catch (err) {
      return [];
    }
  },
  getCourse: async (id) => {
    try {
      const res = await apiClient.get(`/lms/courses/${id}`);
      return res.data?.data || res.data;
    } catch (err) {
      return null;
    }
  },
  createCourse: async (data) => {
    const res = await apiClient.post('/lms/courses', data);
    return res.data?.data || res.data;
  },
  completeLesson: async (courseId, studentId, lessonTitle) => {
    const res = await apiClient.post(`/lms/courses/${courseId}/complete-lesson`, { studentId, lessonTitle });
    return res.data?.data || res.data;
  },
  getAdaptiveRecommendations: async (studentId) => {
    try {
      const res = await apiClient.get(`/lms/adaptive-recommendations/${studentId}`);
      return res.data?.data || res.data;
    } catch (err) {
      return null;
    }
  }
};

export const ResearchAPI = {
  getAll: async () => {
    try {
      const res = await apiClient.get('/research');
      return res.data?.data || res.data || [];
    } catch (err) {
      return [];
    }
  },
  create: async (data) => {
    const res = await apiClient.post('/research', data);
    return res.data?.data || res.data;
  },
  runLiteratureDiscovery: async (topic) => {
    const res = await apiClient.post('/research/literature-discovery', { topic });
    return res.data?.data || res.data;
  }
};

export const InnovationAPI = {
  getHackathons: async () => {
    try {
      const res = await apiClient.get('/innovation/hackathons');
      return res.data?.data || res.data || [];
    } catch (err) {
      return [];
    }
  },
  createHackathon: async (data) => {
    const res = await apiClient.post('/innovation/hackathons', data);
    return res.data?.data || res.data;
  },
  matchTeammates: async (studentSkills, targetDomain) => {
    const res = await apiClient.post('/innovation/match-teammates', { studentSkills, targetDomain });
    return res.data?.data || res.data;
  },
  bookMentor: async (bookingData) => {
    const res = await apiClient.post('/innovation/mentorship/book', bookingData);
    return res.data?.data || res.data;
  }
};

export const AccreditationAPI = {
  getReport: async () => {
    try {
      const res = await apiClient.get('/accreditation');
      return res.data?.data || res.data;
    } catch (err) {
      return null;
    }
  },
  updateScore: async (id, data) => {
    const res = await apiClient.put(`/accreditation/${id}`, data);
    return res.data?.data || res.data;
  }
};

export const DocumentsAPI = {
  getAll: async (studentId) => {
    try {
      const res = await apiClient.get('/documents', { params: { studentId } });
      return res.data?.data || res.data || [];
    } catch (err) {
      return [];
    }
  },
  issue: async (data) => {
    const res = await apiClient.post('/documents', data);
    return res.data?.data || res.data;
  },
  verifyHash: async (txHash) => {
    const res = await apiClient.get(`/documents/verify/${txHash}`);
    return res.data?.data || res.data;
  }
};

export const CampusAPI = {
  getDigitalTwin: async () => {
    try {
      const res = await apiClient.get('/campus/digital-twin');
      return res.data?.data || res.data || [];
    } catch (err) {
      return [];
    }
  },
  getClinicRecords: async () => {
    try {
      const res = await apiClient.get('/campus/health/clinic-records');
      return res.data?.data || res.data || [];
    } catch (err) {
      return [];
    }
  },
  createClinicRecord: async (data) => {
    const res = await apiClient.post('/campus/health/clinic-record', data);
    return res.data?.data || res.data;
  },
  logCVDetection: async (data) => {
    const res = await apiClient.post('/campus/cv/detection', data);
    return res.data?.data || res.data;
  }
};

export const AIEngineAPI = {
  gatewayQuery: async (query, pipeline, userRole) => {
    const res = await apiClient.post('/ai/gateway', { query, pipeline, userRole });
    return res.data?.data || res.data;
  },
  inspectFirewall: async (prompt) => {
    const res = await apiClient.post('/ai/firewall/inspect', { prompt });
    return res.data?.data || res.data;
  },
  getStudentRiskRoster: async () => {
    try {
      const res = await apiClient.get('/ai/student-risk-engine');
      return res.data?.data || res.data;
    } catch (err) {
      return null;
    }
  },
  getCareerAnalysis: async (currentSkills) => {
    const res = await apiClient.post('/ai/career-engine', { currentSkills });
    return res.data?.data || res.data;
  },
  sendVoiceCommand: async (transcript) => {
    const res = await apiClient.post('/ai/voice-command', { transcript });
    return res.data?.data || res.data;
  }
};

export const FacilitiesAPI = {
  getMessMenu: async () => {
    try {
      const res = await apiClient.get('/facilities/mess/menu');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  markMealAttendance: async (data) => {
    const res = await apiClient.post('/facilities/mess/attendance', data);
    return res.data?.data || res.data;
  },
  getMessWasteStats: async () => {
    try {
      const res = await apiClient.get('/facilities/mess/waste-stats');
      return res.data?.data || res.data || { logs: [], aiForecast: null };
    } catch { return { logs: [], aiForecast: null }; }
  },
  getMaintenanceTickets: async () => {
    try {
      const res = await apiClient.get('/facilities/maintenance/tickets');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  createMaintenanceTicket: async (data) => {
    const res = await apiClient.post('/facilities/maintenance/tickets', data);
    return res.data?.data || res.data;
  },
  updateTicketStatus: async (id, data) => {
    const res = await apiClient.patch(`/facilities/maintenance/tickets/${id}`, data);
    return res.data?.data || res.data;
  },
  getInventoryItems: async () => {
    try {
      const res = await apiClient.get('/facilities/inventory/items');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  getProcurementRequests: async () => {
    try {
      const res = await apiClient.get('/facilities/procurement/requests');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  createProcurementRequest: async (data) => {
    const res = await apiClient.post('/facilities/procurement/requests', data);
    return res.data?.data || res.data;
  }
};

export const IoTAPI = {
  getSensors: async () => {
    try {
      const res = await apiClient.get('/iot/sensors');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  ingestTelemetry: async (data) => {
    const res = await apiClient.post('/iot/telemetry/ingest', data);
    return res.data?.data || res.data;
  },
  getSustainability: async () => {
    try {
      const res = await apiClient.get('/iot/sustainability');
      return res.data?.data || res.data || null;
    } catch { return null; }
  }
};

export const AutomationAPI = {
  getWorkflows: async () => {
    try {
      const res = await apiClient.get('/automation/workflows');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  createWorkflow: async (data) => {
    const res = await apiClient.post('/automation/workflows', data);
    return res.data?.data || res.data;
  },
  toggleWorkflow: async (id) => {
    const res = await apiClient.patch(`/automation/workflows/${id}/toggle`);
    return res.data?.data || res.data;
  },
  getIntegrations: async () => {
    try {
      const res = await apiClient.get('/automation/integrations');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  toggleIntegration: async (appKey) => {
    const res = await apiClient.patch(`/automation/integrations/${appKey}/toggle`);
    return res.data?.data || res.data;
  },
  getApiKeys: async () => {
    try {
      const res = await apiClient.get('/automation/developer/keys');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  createApiKey: async (data) => {
    const res = await apiClient.post('/automation/developer/keys', data);
    return res.data?.data || res.data;
  }
};

export const ExecutiveAPI = {
  getBriefing: async () => {
    try {
      const res = await apiClient.get('/executive/briefing');
      return res.data?.data || res.data || null;
    } catch { return null; }
  },
  getWhatChanged: async () => {
    try {
      const res = await apiClient.get('/executive/what-changed');
      return res.data?.data || res.data || null;
    } catch { return null; }
  },
  simulate: async (data) => {
    const res = await apiClient.post('/executive/simulate', data);
    return res.data?.data || res.data;
  },
  getRecommendations: async () => {
    try {
      const res = await apiClient.get('/executive/recommendations');
      return res.data?.data || res.data || [];
    } catch { return []; }
  }
};

export const SystemOpsAPI = {
  getModels: async () => {
    try {
      const res = await apiClient.get('/system-ops/mlops/models');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  rollbackModel: async (id) => {
    const res = await apiClient.patch(`/system-ops/mlops/models/${id}/rollback`);
    return res.data?.data || res.data;
  },
  getITDiagnostics: async () => {
    try {
      const res = await apiClient.get('/system-ops/it/diagnostics');
      return res.data?.data || res.data || { incidents: [], systemHealth: null };
    } catch { return { incidents: [], systemHealth: null }; }
  },
  getPrivacyConsent: async () => {
    try {
      const res = await apiClient.get('/system-ops/privacy/consent');
      return res.data?.data || res.data || null;
    } catch { return null; }
  },
  updatePrivacyConsent: async (data) => {
    const res = await apiClient.patch('/system-ops/privacy/consent', data);
    return res.data?.data || res.data;
  },
  requestDataExport: async () => {
    const res = await apiClient.post('/system-ops/privacy/export');
    return res.data?.data || res.data;
  }
};

export const PrivacyAPI = {
  recordConsent: async (payload) => {
    const res = await apiClient.post('/privacy/cookie-consent', payload);
    return res.data?.data || res.data;
  },
  getConsent: async (visitorId) => {
    try {
      const res = await apiClient.get('/privacy/cookie-consent', { params: { visitorId } });
      return res.data?.data || res.data;
    } catch { return null; }
  },
  getConsentStats: async (institutionId) => {
    try {
      const res = await apiClient.get('/privacy/consent-stats', { params: institutionId ? { institutionId } : {} });
      return res.data?.data || res.data;
    } catch { return null; }
  },
  getPolicy: async () => {
    try {
      const res = await apiClient.get('/privacy/policy');
      return res.data?.data || res.data;
    } catch { return null; }
  },
  requestDataExport: async () => {
    const res = await apiClient.post('/privacy/export');
    return res.data?.data || res.data;
  },
  requestAccountDeletion: async () => {
    const res = await apiClient.post('/privacy/delete-request');
    return res.data?.data || res.data;
  }
};

export const SocialGamificationAPI = {
  getClubs: async () => {
    try {
      const res = await apiClient.get('/social/clubs');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  getPosts: async () => {
    try {
      const res = await apiClient.get('/social/posts');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  createPost: async (data) => {
    const res = await apiClient.post('/social/posts', data);
    return res.data?.data || res.data;
  },
  getGamificationProfile: async () => {
    try {
      const res = await apiClient.get('/social/gamification/profile');
      return res.data?.data || res.data || { profile: null, leaderboard: [] };
    } catch { return { profile: null, leaderboard: [] }; }
  }
};

export const PolicySimulatorAPI = {
  simulate: async (data) => {
    const res = await apiClient.post('/operations/policy/simulate', data);
    return res.data?.data || res.data;
  },
  getVersions: async () => {
    try {
      const res = await apiClient.get('/operations/policy/versions');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  saveVersion: async (data) => {
    const res = await apiClient.post('/operations/policy/versions', data);
    return res.data?.data || res.data;
  },
  rollback: async (versionId) => {
    const res = await apiClient.post(`/operations/policy/rollback/${versionId}`);
    return res.data?.data || res.data;
  }
};

export const OperationsAPI = {
  // Student & Academic
  getLifecycle: async () => {
    try {
      const res = await apiClient.get('/operations/lifecycle');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  createLifecycle: async (data) => {
    const res = await apiClient.post('/operations/lifecycle', data);
    return res.data?.data || res.data;
  },
  getTransfers: async () => {
    try {
      const res = await apiClient.get('/operations/transfers');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  requestTransfer: async (data) => {
    const res = await apiClient.post('/operations/transfers', data);
    return res.data?.data || res.data;
  },
  getEmergencyContacts: async () => {
    try {
      const res = await apiClient.get('/operations/emergency-contacts');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  getDocuments: async () => {
    try {
      const res = await apiClient.get('/operations/documents');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  getCalendar: async () => {
    try {
      const res = await apiClient.get('/operations/calendar');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  getCertificates: async () => {
    try {
      const res = await apiClient.get('/operations/certificates');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  generateCertificate: async (data) => {
    const res = await apiClient.post('/operations/certificates', data);
    return res.data?.data || res.data;
  },

  // Finance & Admin
  getAdjustments: async () => {
    try {
      const res = await apiClient.get('/operations/finance/adjustments');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  createAdjustment: async (data) => {
    const res = await apiClient.post('/operations/finance/adjustments', data);
    return res.data?.data || res.data;
  },
  getReceipts: async () => {
    try {
      const res = await apiClient.get('/operations/finance/receipts');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  createReceipt: async (data) => {
    const res = await apiClient.post('/operations/finance/receipts', data);
    return res.data?.data || res.data;
  },
  getVendorBills: async () => {
    try {
      const res = await apiClient.get('/operations/finance/bills');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  getCashbook: async () => {
    try {
      const res = await apiClient.get('/operations/finance/cashbook');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  getNoDues: async () => {
    try {
      const res = await apiClient.get('/operations/no-dues');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },

  // Faculty & Staff
  getSubstitutes: async () => {
    try {
      const res = await apiClient.get('/operations/faculty/substitutes');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  assignSubstitute: async (data) => {
    const res = await apiClient.post('/operations/faculty/substitutes', data);
    return res.data?.data || res.data;
  },
  getFacultyWorkload: async () => {
    try {
      const res = await apiClient.get('/operations/faculty/workload');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  getStaffLifecycle: async () => {
    try {
      const res = await apiClient.get('/operations/staff/lifecycle');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },

  // Communication
  sendAnnouncement: async (data) => {
    const res = await apiClient.post('/operations/communication/announcements', data);
    return res.data?.data || res.data;
  },
  getDispatchLogs: async () => {
    try {
      const res = await apiClient.get('/operations/communication/dispatch-logs');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  retryDispatch: async (messageId) => {
    const res = await apiClient.post(`/operations/communication/retry/${messageId}`);
    return res.data?.data || res.data;
  },
  getEventRegistrations: async () => {
    try {
      const res = await apiClient.get('/operations/events/registrations');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },

  // Data & System Consistency
  validateImport: async (data) => {
    const res = await apiClient.post('/operations/data/validate-import', data);
    return res.data?.data || res.data;
  },
  getDuplicates: async () => {
    try {
      const res = await apiClient.get('/operations/data/duplicates');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  resolveDuplicate: async (duplicateId, resolutionAction) => {
    const res = await apiClient.patch(`/operations/data/duplicates/${duplicateId}`, { resolutionAction });
    return res.data?.data || res.data;
  },
  getRecycleBin: async () => {
    try {
      const res = await apiClient.get('/operations/data/recycle-bin');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  restoreRecord: async (id) => {
    const res = await apiClient.post(`/operations/data/restore/${id}`);
    return res.data?.data || res.data;
  },
  runTenantIsolationTest: async () => {
    const res = await apiClient.get('/operations/data/tenant-isolation-test');
    return res.data?.data || res.data;
  }
};

export const AcademicAPI = {
  getSummary: async () => {
    try {
      const res = await apiClient.get('/academic/summary');
      return res.data?.data || res.data;
    } catch { return null; }
  },
  getCalendar: async () => {
    try {
      const res = await apiClient.get('/academic/calendar');
      return res.data?.data || res.data;
    } catch { return null; }
  },
  addCalendarEvent: async (eventData) => {
    const res = await apiClient.post('/academic/calendar/events', eventData);
    return res.data?.data || res.data;
  },
  toggleFreezeCalendar: async () => {
    const res = await apiClient.post('/academic/calendar/freeze');
    return res.data?.data || res.data;
  },
  publishCalendar: async () => {
    const res = await apiClient.post('/academic/calendar/publish');
    return res.data?.data || res.data;
  },
  getTimetable: async (params) => {
    try {
      const res = await apiClient.get('/academic/timetable', { params });
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  runAITimetableSolver: async (config) => {
    const res = await apiClient.post('/academic/timetable/ai-solve', config || {});
    return res.data?.data || res.data;
  },
  getClassrooms: async () => {
    try {
      const res = await apiClient.get('/academic/classrooms');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  getRoomSuggestions: async (params) => {
    try {
      const res = await apiClient.get('/academic/classrooms/suggestions', { params });
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  getExams: async () => {
    try {
      const res = await apiClient.get('/academic/exams');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  createExam: async (examData) => {
    const res = await apiClient.post('/academic/exams', examData);
    return res.data?.data || res.data;
  },
  updateExamWorkflow: async (id, statusData) => {
    const res = await apiClient.patch(`/academic/exams/${id}/workflow`, statusData);
    return res.data?.data || res.data;
  },
  generateSeatingPlan: async (id) => {
    const res = await apiClient.post(`/academic/exams/${id}/seating-plan`);
    return res.data?.data || res.data;
  },
  getFacultyDuties: async () => {
    try {
      const res = await apiClient.get('/academic/duties');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  runAIFacultyDutyAllocation: async () => {
    const res = await apiClient.post('/academic/duties/ai-allocate');
    return res.data?.data || res.data;
  },
  getHallTickets: async () => {
    try {
      const res = await apiClient.get('/academic/hall-tickets');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  generateHallTickets: async (criteria) => {
    const res = await apiClient.post('/academic/hall-tickets/generate', criteria || {});
    return res.data?.data || res.data;
  },
  verifyHallTicket: async (id) => {
    const res = await apiClient.get(`/academic/hall-tickets/verify/${id}`);
    return res.data?.data || res.data;
  },
  getResults: async () => {
    try {
      const res = await apiClient.get('/academic/results');
      return res.data?.data || res.data || [];
    } catch { return []; }
  },
  applyGradeModeration: async (moderationData) => {
    const res = await apiClient.post('/academic/results/moderation', moderationData);
    return res.data?.data || res.data;
  },
  getFacultyWorkload: async () => {
    try {
      const res = await apiClient.get('/academic/workload');
      return res.data?.data || res.data;
    } catch { return null; }
  },
  getReports: async () => {
    try {
      const res = await apiClient.get('/academic/reports');
      return res.data?.data || res.data;
    } catch { return null; }
  },
  queryAIAssistant: async (payload) => {
    const res = await apiClient.post('/academic/ai-assistant', payload);
    return res.data?.data || res.data;
  }
};

export const IssuesAPI = {
  reportIssue: async (data) => {
    const res = await apiClient.post('/issues', data);
    return res.data?.data || res.data;
  },
  getAll: async (params = {}) => {
    try {
      const res = await apiClient.get('/issues', { params });
      return res.data?.data || res.data || [];
    } catch {
      return [];
    }
  },
  getStats: async () => {
    try {
      const res = await apiClient.get('/issues/stats');
      return res.data?.data || res.data || { total: 0, open: 0, inProgress: 0, resolved: 0, critical: 0 };
    } catch {
      return { total: 0, open: 0, inProgress: 0, resolved: 0, critical: 0 };
    }
  },
  track: async (ticketId) => {
    const res = await apiClient.get(`/issues/track/${ticketId}`);
    return res.data?.data || res.data;
  },
  update: async (id, data) => {
    const res = await apiClient.patch(`/issues/${id}`, data);
    return res.data?.data || res.data;
  }
};

export default apiClient;


