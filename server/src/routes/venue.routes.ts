import { Router } from 'express';
import { container } from '../container';
import { authenticateJWT, requireRoles } from '../middlewares/auth';
import { Roles } from '../domain/enums/Roles';

const router = Router();
const { venueController } = container;

router.use(authenticateJWT);
router.use(requireRoles([Roles.SYSTEM_ADMIN, Roles.HEAD_ADMISSIONS]));

router.get('/', venueController.getAllVenues);
router.post('/', venueController.createVenue);
router.patch('/:id/availability', venueController.updateVenueAvailability);

export default router;
