import { DataTypes, Model } from 'sequelize';
import sequelize from '../db/sequelize.js';

class Exam extends Model {}

Exam.init(
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    name: { type: DataTypes.STRING, allowNull: false },
    total_questions: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
    questions_in_exam: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
    passing_percentage: { type: DataTypes.FLOAT.UNSIGNED, allowNull: false },
    start_date: { type: DataTypes.DATE, allowNull: false },
    status: { type: DataTypes.ENUM('DRAFT', 'PUBLISHED'), defaultValue: 'DRAFT' },
  },
  {
    sequelize,
    modelName: 'Exam',
    tableName: 'exams',
    timestamps: true,
  }
);

export default Exam;