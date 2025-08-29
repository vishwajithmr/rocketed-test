import { DataTypes, Model } from 'sequelize';
import sequelize from '../db/sequelize.js';

class Exam extends Model {}

Exam.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    total_no_of_questions: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    no_of_questions_in_exam: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    passing_percentage: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    start_date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: 'Exam',
    tableName: 'exams',
    timestamps: true,
  }
);

export default Exam;