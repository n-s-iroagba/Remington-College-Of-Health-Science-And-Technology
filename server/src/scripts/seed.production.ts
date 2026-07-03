import { sequelize } from '../infrastructure/config/database';
import { User } from '../models/User';
import { HashService } from '../infrastructure/services/HashService';
import { Roles } from '../domain/enums/Roles';

const hashService = new HashService();

async function seedProduction() {
  try {
    await sequelize.authenticate();
    console.log('Connection has been established successfully.');
    
    // WARNING: In real production, force: true should NOT be used.
    await sequelize.sync({ force: true });
    console.log('Database synced.');

    // 1. Seed Users
    const passwordHash = await hashService.hash('SecureProdAdmin2026!');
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
      email: 'chairman@remington.edu',
      passwordHash,
      firstName: 'Board',
      lastName: 'Chairman',
      roles: [Roles.BOARD_CHAIRMAN],
      isActive: true,
      lastLogin: new Date()
    } as any);

    console.log('Production Seeding completed successfully! Only core administrative users created.');
    process.exit(0);
  } catch (error) {
    console.error('Production Seeding failed:', error);
    process.exit(1);
  }
}

seedProduction();
