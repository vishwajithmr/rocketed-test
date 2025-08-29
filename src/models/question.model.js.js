import { DataTypes, Model } from 'sequelize';
import sequelize from '../db/sequelize.js';
import Exam from './exam.model.js';

class Question extends Model {}

Question.init(
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    examId: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      references: { model: 'exams', key: 'id' },
      onDelete: 'CASCADE',
    },
    question_number: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
    type: { type: DataTypes.ENUM('single', 'multi'), allowNull: false },
    text: { type: DataTypes.TEXT, allowNull: false },
    options: { type: DataTypes.JSON, allowNull: false }, 
    answers: { type: DataTypes.JSON, allowNull: false }, 
  },
  {
    sequelize,
    modelName: 'Question',
    tableName: 'questions',
    timestamps: true,
    indexes: [
      { unique: true, fields: ['examId', 'question_number'] },
    ],
  }
);

Exam.hasMany(Question, { foreignKey: 'examId', as: 'questions' });
Question.belongsTo(Exam, { foreignKey: 'examId' });

export default Question;