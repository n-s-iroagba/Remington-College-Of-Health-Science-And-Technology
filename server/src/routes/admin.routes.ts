import { Router } from 'express';
import { container } from '../container';
import { authenticateJWT, requireRoles } from '../middlewares/auth';
import { Roles } from '../domain/enums/Roles';

const router = Router();
const { adminController } = container;

// All admin routes require JWT and ADMIN role
router.use(authenticateJWT);
router.use(requireRoles([Roles.SYSTEM_ADMIN, Roles.SUPER_ADMIN]));

// ADMIN_GET_USERS
router.get('/', adminController.adminGetUsers);

// ADMIN_CREATE_USER
router.post('/', adminController.adminCreateUser);

// ADMIN_UPDATE_USER_STATUS
router.patch('/:id/status', adminController.adminUpdateUserStatus);

export default router;
