import express from 'express';
import { createExam, getExams, getExam, submitExamAnswers } from '../controllers/exams.controller.js';

const router = express.Router();

// Admin routes
router.post('/', createExam);
router.get('/', getExams);

// User routes
router.get('/:id', getExam);
router.post('/:id/submit', submitExamAnswers);

export default router;