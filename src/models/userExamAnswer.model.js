const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const UserExamAnswer = sequelize.define('user_exam_answer', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        }
    });

    return UserExamAnswer;
};
