import { User } from '../../models/User';

export interface IUserRepository {
  findByEmail(email: string): Promise<User | null>;
  findById(id: string): Promise<User | null>;
  findAll(): Promise<User[]>;
  findByResetToken(token: string): Promise<User | null>;
  findByVerificationToken(token: string): Promise<User | null>;
  create(data: Partial<User>): Promise<User>;
  update(id: string, data: Partial<User>): Promise<[number, User[]]>;
}

export class UserRepository implements IUserRepository {
  async findByEmail(email: string): Promise<User | null> {
    return User.findOne({ where: { email } });
  }

  async findById(id: string): Promise<User | null> {
    return User.findByPk(id);
  }

  async findAll(): Promise<User[]> {
    return User.findAll();
  }

  async findByResetToken(token: string): Promise<User | null> {
    return User.findOne({ where: { resetPasswordToken: token } });
  }

  async findByVerificationToken(token: string): Promise<User | null> {
    return User.findOne({ where: { verificationToken: token } });
  }

  async create(data: Partial<User>): Promise<User> {
    return User.create(data as any);
  }

  async update(id: string, data: Partial<User>): Promise<[number, User[]]> {
    return User.update(data as any, { where: { id }, returning: true });
  }
}
