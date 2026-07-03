import { Router } from 'express';
import { container } from '../container';
import { authenticateJWT, requireRoles } from '../middlewares/auth';
import { Roles } from '../domain/enums/Roles';

const router = Router();
const { applicationController } = container;

router.use(authenticateJWT);

// APP_LIST_ALL
router.get('/', requireRoles([Roles.SYSTEM_ADMIN, Roles.SUPER_ADMIN]), applicationController.appListAll);

// APP_INITIALIZE
router.post('/', applicationController.appInitialize);

// APP_LIST_MY
router.get('/my', applicationController.appListMy);

// APP_GET_DETAILS
router.get('/:id', applicationController.appGetDetails);

// APP_SUBMIT_BIODATA
router.put('/:id/bio-data', applicationController.appSubmitBiodata);

// APP_SUBMIT_SSC
router.put('/:id/ssc-qualifications', applicationController.appSubmitSsc);

// APP_SUBMIT_PROGRAM_QUAL
router.put('/:id/program-qualifications', applicationController.appSubmitProgramQual);

// APP_FINALIZE_SUBMISSION
router.post('/:id/submit', applicationController.appFinalizeSubmission);

// APP_ASSIGN_EXAM_CENTRE
router.post('/:id/exam-centre', applicationController.appAssignExamCentre);

// APP_MAKER_ENTER_SCORE
router.post('/:id/score', applicationController.appMakerEnterScore);

// APP_CHECKER_PUBLISH_SCORES
router.post('/scores/publish', applicationController.appCheckerPublishScores);

// APP_MAKER_RECOMMEND
router.post('/:id/recommend', applicationController.appMakerRecommend);

// APP_CHECKER_APPROVE
router.post('/:id/approve', applicationController.appCheckerApprove);

// APP_CHECKER_REJECT
router.post('/:id/reject', applicationController.appCheckerReject);

export default router;
