const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Question = sequelize.define('question', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    question_text: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM('single', 'multi'),
      allowNull: false,
    },
  });

  return Question;
};
