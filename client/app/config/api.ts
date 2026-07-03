export const API = {
  AUTH: {
    LOGIN: '/api/v1/auth/login',
    REGISTER: '/api/v1/auth/register',
    REFRESH_TOKEN: '/api/v1/auth/refresh-token',
    FORGOT_PASSWORD: '/api/v1/auth/forgot-password',
    RESET_PASSWORD: '/api/v1/auth/reset-password',
    VERIFY_EMAIL: '/api/v1/auth/verify-email',
    RESEND_VERIFICATION: '/api/v1/auth/resend-verification',
    ME: '/api/v1/auth/me',
  },
  ADMIN: {
    USERS: '/api/v1/admin/users',
    USER_STATUS: (id: string) => `/api/v1/admin/users/${id}/status`,
  },
  ACADEMIC: {
    FACULTIES: '/api/v1/academic/faculties',
    DEPARTMENTS: '/api/v1/academic/departments',
    PROGRAMS: '/api/v1/academic/programs',
    WINDOWS: '/api/v1/academic/windows',
  },
  APPLICATIONS: {
    BASE: '/api/v1/applications',
    MY: '/api/v1/applications/my',
    DETAILS: (id: string) => `/api/v1/applications/${id}`,
    BIO_DATA: (id: string) => `/api/v1/applications/${id}/bio-data`,
    SSC_QUALIFICATIONS: (id: string) => `/api/v1/applications/${id}/ssc-qualifications`,
    PROGRAM_QUALIFICATIONS: (id: string) => `/api/v1/applications/${id}/program-qualifications`,
    SUBMIT: (id: string) => `/api/v1/applications/${id}/submit`,
    EXAM_CENTRE: (id: string) => `/api/v1/applications/${id}/exam-centre`,
    SCORE: (id: string) => `/api/v1/applications/${id}/score`,
    PUBLISH_SCORES: '/api/v1/applications/scores/publish',
    RECOMMEND: (id: string) => `/api/v1/applications/${id}/recommend`,
    APPROVE: (id: string) => `/api/v1/applications/${id}/approve`,
    REJECT: (id: string) => `/api/v1/applications/${id}/reject`,
  },
  PAYMENTS: {
    INITIALIZE: '/api/v1/payments/initialize',
    WEBHOOK: '/api/v1/payments/webhook',
  },
  FILES: {
    UPLOAD_PRESET: '/api/v1/files/upload-preset',
  },
  DOCUMENTS: {
    EXAM_SLIP: (id: string) => `/api/v1/applications/${id}/exam-slip`,
    ADMISSION_LETTER: (id: string) => `/api/v1/applications/${id}/admission-letter`,
    RECEIPT: (id: string) => `/api/v1/payments/${id}/receipt`,
  },
  ICT: {
    TICKETS: '/api/v1/tickets',
    WEBHOOKS: '/api/v1/webhooks',
  },
  VENUES: {
    BASE: '/api/v1/venues',
  }
} as const;
