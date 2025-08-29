import express from 'express';
import { createOrUpdateExam, getExams, getExamForUser, submitExam } from '../controllers/exams.controller.js';

const router = express.Router();

// Admin routes
router.post('/', createOrUpdateExam);
router.put('/:id', createOrUpdateExam);
router.get('/', getExams);

// User routes
router.get('/:id/user', getExamForUser);
router.post('/:id/submit', submitExam);

export default router;