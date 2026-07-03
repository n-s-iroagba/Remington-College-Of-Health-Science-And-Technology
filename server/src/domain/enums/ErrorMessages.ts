export enum ErrorMessages {
  USER_EXISTS = 'User already exists',
  INVALID_CREDENTIALS = 'Invalid credentials',
  ACCOUNT_DISABLED = 'Account disabled',
  USER_NOT_FOUND = 'User not found',
  INVALID_OR_EXPIRED_TOKEN = 'Invalid or expired token',
  INVALID_TOKEN = 'Invalid token',
  NOT_AUTHORIZED_MANAGE_USERS = 'Not authorized to manage users',
  CANNOT_DISABLE_SUPER_ADMIN = 'Cannot disable a super admin account',
  NOT_AUTHORIZED = 'Not authorized',
  APPLICANT_NOT_FOUND = 'Applicant profile not found',
  PROGRAM_NOT_FOUND = 'Program not found',
  ACTIVE_WINDOW_NOT_FOUND = 'No active application window available',
  APPLICATION_EXISTS = 'Application already exists for this program',
  APPLICATION_NOT_FOUND = 'Application not found',
  APPLICATION_ALREADY_SUBMITTED = 'Application already submitted',
  INVALID_SIGNATURE = 'Invalid webhook signature',
  PAYMENT_NOT_FOUND = 'Payment reference not found'
}
