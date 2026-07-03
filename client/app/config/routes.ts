export const ROUTES = {
  LANDING: '/',
  AUTH: {
    LOGIN: '/login',
    STAFF_LOGIN: '/staff/login',
    REGISTER: '/register',
    FORGOT_PASSWORD: '/forgot-password',
    RESET_PASSWORD: '/reset-password',
    VERIFY_EMAIL: '/verify-email',
  },
  DASHBOARD: {
    APPLICANT: '/dashboard/applicant',
    ADMIN: '/dashboard/admin',
    BOARD: '/dashboard/board',
    HEAD_ADMISSIONS: '/dashboard/head-admissions',
    HEAD_ICT: '/dashboard/head-ict',
    ICT_OFFICER: '/dashboard/ict-officer',
  },
  APPLICATION: {
    WIZARD_BIODATA: '/application/biodata',
    STATUS: '/application/status',
  },
  ADMINISTRATION: {
    SYSTEM_ADMIN_PANEL: '/admin/system',
    ADMIN_REVIEW: '/admin/review',
    SCORE_ENTRY_APPROVAL: '/admin/scores',
    BOARD_PANEL: '/admin/board-panel',
    ACADEMIC_STRUCTURE_MANAGEMENT: '/admin/academic-structure',
    ADMISSIONS_COHORT_MANAGEMENT: '/admin/cohorts',
  },
  PAYMENT: {
    CHECKOUT: '/payment/checkout',
    RECEIPT: (id: string) => `/payment/${id}/receipt`,
  },
  DOCUMENTS: {
    EXAM_SLIP: (id: string) => `/documents/exam-slip/${id}`,
    ADMISSION_LETTER: (id: string) => `/documents/admission-letter/${id}`,
  }
} as const;
