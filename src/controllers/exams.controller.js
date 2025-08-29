import examService from '../services/exam.service.js';

export const createExam = async (req, res) => {
    try {
        const exam = await examService.createOrUpdateExam(req.body);
        return res.status(201).json({ message: 'Exam created', exam });
    } catch (err) {
        console.error('createExam error', err);
        return res.status(400).json({ message: err.message });
    }
};

export const getExams = async (req, res) => {
    try {
        const result = await examService.getExams(req.query);
        return res.json(result);
    } catch (err) {
        console.error('getExams error', err);
        return res.status(500).json({ message: 'Internal server error', detail: err.message });
    }
};

export const getExam = async (req, res) => {
    try {
        const userEmail = req.headers['user-email'];
        if (!userEmail) {
            return res.status(400).json({ message: 'User email is required' });
        }

        const exam = await examService.getExamForUser(req.params.id, userEmail);
        return res.json(exam);
    } catch (err) {
        console.error('getExam error', err);
        return res.status(404).json({ message: err.message });
    }
};

export const submitExamAnswers = async (req, res) => {
    try {
        const userEmail = req.headers['user-email'];
        if (!userEmail) {
            return res.status(400).json({ message: 'User email is required' });
        }

        const result = await examService.submitExam(req.params.id, userEmail, req.body.answers);
        return res.json(result);
    } catch (err) {
        console.error('submitExam error', err);
        return res.status(400).json({ message: err.message });
    }
};