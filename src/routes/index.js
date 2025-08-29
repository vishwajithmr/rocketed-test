import { Router } from 'express';
import usersRoute from './users.route';
import examsRoute from './exams.route';
import submissionsRoute from './submissions.route';

const router = Router();
router.use('/users', usersRoute);
router.use('/exams', examsRoute);
router.use('/submissions', submissionsRoute);

export default router;