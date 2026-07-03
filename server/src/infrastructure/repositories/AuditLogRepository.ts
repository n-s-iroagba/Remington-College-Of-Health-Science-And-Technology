import { AuditLog } from '../../models/AuditLog';

export interface IAuditLogRepository {
  create(data: {
    entityName: string;
    entityId: string;
    action: string;
    performedBy: string;
    oldData?: any;
    newData?: any;
  }): Promise<AuditLog>;
  findByEntity(entityName: string, entityId: string): Promise<AuditLog[]>;
}

export class AuditLogRepository implements IAuditLogRepository {
  async create(data: {
    entityName: string;
    entityId: string;
    action: string;
    performedBy: string;
    oldData?: any;
    newData?: any;
  }): Promise<AuditLog> {
    return AuditLog.create(data);
  }

  async findByEntity(entityName: string, entityId: string): Promise<AuditLog[]> {
    return AuditLog.findAll({
      where: {
        entityName,
        entityId,
      },
      order: [['createdAt', 'DESC']],
    });
  }
}
