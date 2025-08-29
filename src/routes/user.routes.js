import { Router } from 'express';
import {
  createExam,
  editExam,
  getExams,
  addQuestion,
  getExamById,
} from '../controllers/exams.controller';
import { validateExam } from '../validators/exam.validator';

const router = Router();

router.post('/', validateExam, createExam);

router.put('/:id', validateExam, editExam);

router.get('/', getExams);

router.post('/:id/questions', addQuestion);

router.get('/:id', getExamById);

export default router;