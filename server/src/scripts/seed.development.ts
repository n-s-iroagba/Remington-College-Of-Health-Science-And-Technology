import { sequelize } from '../infrastructure/config/database';
import { User } from '../models/User';
import { Faculty } from '../models/Faculty';
import { Department } from '../models/Department';
import { Program } from '../models/Program';
import { ApplicationWindow } from '../models/ApplicationWindow';
import { Ticket } from '../models/Ticket';
import { WebhookEndpoint } from '../models/WebhookEndpoint';
import { Venue } from '../models/Venue';
import { HashService } from '../infrastructure/services/HashService';
import { Roles } from '../domain/enums/Roles';
import { Applicant } from '../models/Applicant';
import { Application } from '../models/Application';

const hashService = new HashService();

async function seed() {
  try {
    await sequelize.authenticate();
    console.log('Connection has been established successfully.');
    
    // Sync all models
    await sequelize.sync({ force: true });
    console.log('Database synced.');

    // 1. Seed Users
    const passwordHash = await hashService.hash('Password123!');
    const admin = await User.create({
      email: 'admin@remington.edu',
      passwordHash,
      firstName: 'System',
      lastName: 'Administrator',
      roles: [Roles.SYSTEM_ADMIN],
      isActive: true,
      lastLogin: new Date()
    } as any);

    await User.create({
      email: 'admissions@remington.edu',
      passwordHash,
      firstName: 'Head',
      lastName: 'Admissions',
      roles: [Roles.HEAD_ADMISSIONS],
      isActive: true,
      lastLogin: new Date()
    } as any);

    await User.create({
      email: 'ict@remington.edu',
      passwordHash,
      firstName: 'ICT',
      lastName: 'Officer',
      roles: [Roles.ICT_OFFICER, Roles.HEAD_ICT],
      isActive: true,
      lastLogin: new Date()
    } as any);

    // 2. Seed Academic Structure
    const faculty = await Faculty.create({
      name: 'Faculty of Health Sciences',
      code: 'FHS',
      description: 'Main Health Faculty'
    } as any);

    const department = await Department.create({
      facultyId: faculty.id,
      name: 'Department of Nursing',
      code: 'NUR',
      description: 'Nursing Department'
    } as any);

    const program = await Program.create({
      departmentId: department.id,
      name: 'BSc Nursing',
      code: 'BSN',
      description: 'Bachelor of Science in Nursing',
      duration: 4,
      degreeType: 'BSc'
    } as any);

    // 3. Seed Application Window
    const appWindow = await ApplicationWindow.create({
      name: 'Fall 2026 Admissions',
      academicYear: '2026/2027',
      startDate: new Date(),
      endDate: new Date(new Date().setMonth(new Date().getMonth() + 3)),
      status: 'ACTIVE'
    } as any);

    // 4. Seed Applications (Candidates)
    const applicant1 = await Applicant.create({
      email: 'applicant1@test.com',
      passwordHash,
      firstName: 'John',
      lastName: 'Doe',
      phoneNumber: '1234567890'
    } as any);

    await Application.create({
      applicantId: applicant1.id,
      programId: program.id,
      windowId: appWindow.id,
      status: 'RECOMMENDED',
      paymentStatus: 'COMPLETED',
      applicationNumber: 'RC-2026-001'
    } as any);

    const applicant2 = await Applicant.create({
      email: 'applicant2@test.com',
      passwordHash,
      firstName: 'Jane',
      lastName: 'Smith',
      phoneNumber: '0987654321'
    } as any);

    await Application.create({
      applicantId: applicant2.id,
      programId: program.id,
      windowId: appWindow.id,
      status: 'UNDER_REVIEW',
      paymentStatus: 'COMPLETED',
      applicationNumber: 'RC-2026-002'
    } as any);

    // 5. Seed Tickets
    await Ticket.create({
      title: 'Login Issue for Applicant Portal',
      description: 'Applicants are reporting 500 errors on login.',
      status: 'OPEN',
      priority: 'HIGH',
      reporterId: admin.id
    } as any);

    await Ticket.create({
      title: 'Update Payment Webhook',
      description: 'Need to cycle the Paystack webhook secret.',
      status: 'IN_PROGRESS',
      priority: 'MEDIUM',
      reporterId: admin.id
    } as any);

    // 6. Seed Webhooks
    await WebhookEndpoint.create({
      url: 'https://api.remington.edu/webhooks/paystack',
      event: 'charge.success',
      isActive: true,
      secret: 'whsec_paystack123'
    } as any);

    // 7. Seed Venues
    await Venue.create({
      name: 'Main CBT Centre Hall A',
      capacity: 250,
      available: true,
      location: 'North Campus'
    } as any);

    await Venue.create({
      name: 'Main CBT Centre Hall B',
      capacity: 200,
      available: false,
      location: 'North Campus'
    } as any);

    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
}

seed();
