const dotenv = require('dotenv');
dotenv.config();

const { Sequelize } = require('sequelize');

const {
  DB_NAME,
  DB_USER,
  DB_PASSWORD,
  DB_HOST,
  DB_PORT = 3306,
} = process.env;

if (!DB_NAME || !DB_USER || !DB_PASSWORD || !DB_HOST) {
  console.error('Missing required DB env vars: DB_NAME, DB_USER, DB_PASSWORD, DB_HOST');
}

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
  host: DB_HOST,
  port: DB_PORT,
  dialect: 'mysql',
  pool: {
    max: 5,
    min: 0,
    acquire: 60000,
    idle: 10000,
  },
  logging: false,
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.exams = require('../models/exam.model.js')(sequelize);
db.users = require('../models/user.model.js')(sequelize);
db.questions = require('../models/question.model.js')(sequelize);
db.options = require('../models/option.model.js')(sequelize);
db.userExams = require('../models/userExam.model.js')(sequelize);
db.userExamAnswers = require('../models/userExamAnswer.model.js')(sequelize);

db.exams.hasMany(db.questions, { as: 'questions' });
db.questions.belongsTo(db.exams, {
	foreignKey: 'examId',
	as: 'exam',
});

db.questions.hasMany(db.options, { as: 'options' });
db.options.belongsTo(db.questions, {
	foreignKey: 'questionId',
	as: 'question',
});

db.users.belongsToMany(db.exams, { through: db.userExams });
db.exams.belongsToMany(db.users, { through: db.userExams });
db.userExams.hasMany(db.userExamAnswers);
db.userExamAnswers.belongsTo(db.userExams);
db.questions.hasMany(db.userExamAnswers);
db.options.hasMany(db.userExamAnswers);

async function connectDB() {
  try {
    console.log('Connecting to the database...', DB_NAME, DB_USER, DB_HOST);
    await sequelize.authenticate();
    console.log('Connection has been established successfully.');
   
  } catch (error) {
    console.error('Unable to connect to the database:', error.message || error);
    throw error; 
  }
}

module.exports = { connectDB, sequelize, db };