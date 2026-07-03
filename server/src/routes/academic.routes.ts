import { Router } from 'express';
import { container } from '../container';
import { authenticateJWT, requireRoles } from '../middlewares/auth';
import { Roles } from '../domain/enums/Roles';

const router = Router();
const { academicController } = container;

// ACADEMIC_GET_FACULTIES
router.get('/faculties', academicController.academicGetFaculties);
router.post('/faculties', authenticateJWT, requireRoles([Roles.SYSTEM_ADMIN, Roles.SUPER_ADMIN]), academicController.academicCreateFaculty);

// ACADEMIC_GET_DEPARTMENTS
router.get('/departments', academicController.academicGetDepartments);
router.post('/departments', authenticateJWT, requireRoles([Roles.SYSTEM_ADMIN, Roles.SUPER_ADMIN]), academicController.academicCreateDepartment);

// ACADEMIC_GET_PROGRAMS
router.get('/programs', academicController.academicGetPrograms);
router.post('/programs', authenticateJWT, requireRoles([Roles.SYSTEM_ADMIN, Roles.SUPER_ADMIN]), academicController.academicCreateProgram);

// ACADEMIC_GET_WINDOWS
router.get('/windows', academicController.academicGetWindows);
router.post('/windows', authenticateJWT, requireRoles([Roles.SYSTEM_ADMIN, Roles.SUPER_ADMIN]), academicController.academicCreateWindow);

export default router;
