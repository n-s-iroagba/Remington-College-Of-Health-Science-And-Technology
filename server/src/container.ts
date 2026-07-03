import { UserRepository } from './infrastructure/repositories/UserRepository';
import { ApplicantRepository } from './infrastructure/repositories/ApplicantRepository';
import { ApplicationRepository } from './infrastructure/repositories/ApplicationRepository';
import { AcademicRepository } from './infrastructure/repositories/AcademicRepository';
import { AuditLogRepository } from './infrastructure/repositories/AuditLogRepository';
import { TicketRepository } from './infrastructure/repositories/TicketRepository';
import { WebhookRepository } from './infrastructure/repositories/WebhookRepository';
import { VenueRepository } from './infrastructure/repositories/VenueRepository';
import { AuthUseCase } from './usecases/AuthUseCase';
import { AuthController } from './controllers/auth.controller';
import { UserManagementUseCase } from './usecases/UserManagementUseCase';
import { AdminController } from './controllers/admin.controller';
import { ApplicationUseCase } from './usecases/ApplicationUseCase';
import { ApplicationController } from './controllers/application.controller';
import { AcademicUseCase } from './usecases/AcademicUseCase';
import { AcademicController } from './controllers/academic.controller';
import { PaymentUseCase } from './usecases/PaymentUseCase';
import { PaymentController } from './controllers/payment.controller';
import { FileUseCase } from './usecases/FileUseCase';
import { FileController } from './controllers/file.controller';
import { DocumentUseCase } from './usecases/DocumentUseCase';
import { DocumentController } from './controllers/document.controller';
import { EmailService } from './infrastructure/services/EmailService';
import { HashService } from './infrastructure/services/HashService';
import { TokenService } from './infrastructure/services/TokenService';
import { CloudinaryService } from './infrastructure/services/CloudinaryService';
import { PaymentRepository } from './infrastructure/repositories/PaymentRepository';
import { PaystackService } from './infrastructure/services/PaystackService';
import { TicketUseCase } from './usecases/TicketUseCase';
import { WebhookUseCase } from './usecases/WebhookUseCase';
import { VenueUseCase } from './usecases/VenueUseCase';
import { TicketController } from './controllers/ticket.controller';
import { WebhookController } from './controllers/webhook.controller';
import { VenueController } from './controllers/venue.controller';

// Repositories & Services
const userRepository = new UserRepository();
const applicantRepository = new ApplicantRepository();
const applicationRepository = new ApplicationRepository();
const academicRepository = new AcademicRepository();
const auditLogRepository = new AuditLogRepository();
const paymentRepository = new PaymentRepository();
const ticketRepository = new TicketRepository();
const webhookRepository = new WebhookRepository();
const venueRepository = new VenueRepository();
const emailService = new EmailService();

// Services
const tokenService = new TokenService();
const hashService = new HashService();
const cloudinaryService = new CloudinaryService();
const paystackService = new PaystackService();

// Use Cases
const authUseCase = new AuthUseCase(userRepository, applicantRepository, emailService, tokenService, hashService);
const userManagementUseCase = new UserManagementUseCase(userRepository, hashService);
const applicationUseCase = new ApplicationUseCase(applicationRepository, applicantRepository, academicRepository, auditLogRepository);
const academicUseCase = new AcademicUseCase(academicRepository);
const paymentUseCase = new PaymentUseCase(paymentRepository, applicationRepository, paystackService);
const fileUseCase = new FileUseCase(cloudinaryService);
const documentUseCase = new DocumentUseCase(cloudinaryService);
const ticketUseCase = new TicketUseCase(ticketRepository);
const webhookUseCase = new WebhookUseCase(webhookRepository);
const venueUseCase = new VenueUseCase(venueRepository);

// Controllers
const authController = new AuthController(authUseCase);
const adminController = new AdminController(userManagementUseCase);
const applicationController = new ApplicationController(applicationUseCase);
const academicController = new AcademicController(academicUseCase);
const paymentController = new PaymentController(paymentUseCase);
const fileController = new FileController(fileUseCase);
const documentController = new DocumentController(documentUseCase);
const ticketController = new TicketController(ticketUseCase);
const webhookController = new WebhookController(webhookUseCase);
const venueController = new VenueController(venueUseCase);

export const container = {
  userRepository,
  applicantRepository,
  applicationRepository,
  academicRepository,
  auditLogRepository,
  emailService,
  cloudinaryService,
  authUseCase,
  userManagementUseCase,
  applicationUseCase,
  academicUseCase,
  paymentUseCase,
  fileUseCase,
  documentUseCase,
  authController,
  adminController,
  applicationController,
  academicController,
  paymentController,
  fileController,
  documentController,
  ticketController,
  webhookController,
  venueController,
  paymentRepository,
  paystackService
};
