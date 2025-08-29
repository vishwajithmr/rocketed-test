const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const UserExam = sequelize.define('user_exam', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        score: {
            type: DataTypes.FLOAT,
        },
        status: {
            type: DataTypes.ENUM('PASS', 'FAIL'),
        },
        submitted_at: {
            type: DataTypes.DATE,
        },
    });

    return UserExam;
};
