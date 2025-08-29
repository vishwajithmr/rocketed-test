import sequelize from '../db/sequelize.js';
import Exam from '../models/exam.model.js';
import Question from '../models/question.model.js';
import { Op } from 'sequelize';

export const createExamWithQuestions = async (examData) => {
    const tx = await sequelize.transaction();
    try {
        const startDate = new Date(examData.start_date);
        if (startDate <= new Date()) {
            throw new Error('Exam start date must be in the future');
        }

        if (examData.total_questions <= 0) {
            throw new Error('Total questions must be greater than 0');
        }

        if (examData.questions_in_exam > examData.total_questions) {
            throw new Error('Questions in exam cannot exceed total questions');
        }

        const exam = await Exam.create({
            name: examData.name,
            total_questions: examData.total_questions,
            questions_in_exam: examData.questions_in_exam,
            passing_percentage: examData.passing_percentage,
            start_date: startDate,
            status: 'DRAFT'
        }, { transaction: tx });

        if (examData.questions) {
            const questionsToCreate = examData.questions.map(q => ({
                examId: exam.id,
                question_number: Number(q.question_number),
                type: q.type,
                text: q.text,
                options: q.options,
                answers: q.answers
            }));

            await Question.bulkCreate(questionsToCreate, { 
                transaction: tx,
                validate: true
            });
        }

        await tx.commit();
        return await Exam.findByPk(exam.id, { 
            include: [{ model: Question, as: 'questions' }] 
        });
    } catch (err) {
        await tx.rollback();
        throw err;
    }
};

export const listExams = async (query = {}) => {
    const page = parseInt(query.page) || 1;
    const limit = parseInt(query.size) || 10;
    const offset = (page - 1) * limit;

    const where = {};
    const order = [];

    if (query.name) {
        where.name = { [Op.like]: `%${query.name}%` };
    }

    if (query.startDate) {
        where.start_date = { [Op.gte]: new Date(query.startDate) };
    }

    if (query.sort) {
        const [field, direction] = query.sort.split(',');
        order.push([field, direction.toUpperCase()]);
    } else {
        order.push(['createdAt', 'DESC']);
    }

    const { count, rows } = await Exam.findAndCountAll({
        where,
        order,
        limit,
        offset,
        include: [{ 
            model: Question,
            as: 'questions',
            attributes: ['id']
        }]
    });

    return {
        total: count,
        page,
        size: limit,
        exams: rows
    };
};

export const getExamForUser = async (examId, userEmail) => {
    const exam = await Exam.findByPk(examId, {
        include: [{
            model: Question,
            as: 'questions',
            include: ['options']
        }]
    });

    if (!exam) {
        throw new Error('Exam not found');
    }

    if (exam.start_date > new Date()) {
        throw new Error('Exam has not started yet');
    }

    const questions = exam.questions
        .sort(() => Math.random() - 0.5)
        .slice(0, exam.questions_in_exam)
        .map(q => ({
            ...q.toJSON(),
            options: q.options.sort(() => Math.random() - 0.5)
        }));

    return {
        id: exam.id,
        name: exam.name,
        questions
    };
};

export const submitExam = async (examId, userEmail, answers) => {
    const exam = await Exam.findByPk(examId, {
        include: [{
            model: Question,
            as: 'questions',
            include: ['options']
        }]
    });

    if (!exam) {
        throw new Error('Exam not found');
    }

    let correctAnswers = 0;
    const totalQuestions = answers.length;

    for (const answer of answers) {
        const question = exam.questions.find(q => q.id === answer.questionId);
        if (!question) continue;

        const correctOptions = question.options
            .filter(o => o.is_correct)
            .map(o => o.id);

        const isCorrect = question.type === 'SINGLE' 
            ? correctOptions.includes(answer.selectedOptions[0])
            : correctOptions.length === answer.selectedOptions.length && 
              correctOptions.every(o => answer.selectedOptions.includes(o));

        if (isCorrect) correctAnswers++;
    }

    const score = (correctAnswers / totalQuestions) * 100;
    const status = score >= exam.passing_percentage ? 'PASS' : 'FAIL';

    await exam.createUserExam({
        user_email: userEmail,
        score,
        total_questions: totalQuestions,
        correct_answers: correctAnswers,
        status
    });

    return {
        score: `${score} of 100`,
        right_questions: correctAnswers,
        status
    };
};