'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Loan extends Model {
        static associate(models) {
            Loan.belongsTo(models.User, { foreignKey: 'userId' });
            Loan.belongsToMany(models.Book, { through: models.LoanItem, foreignKey: 'loanId' });
        }
    }
    Loan.init({
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'Users',
                key: 'id'
            }
        },
        status: {
            type: DataTypes.ENUM('draft', 'pending', 'borrowed', 'returned', 'rejected'),
            defaultValue: 'draft',
            allowNull: false
        },
        borrowDate: {
            type: DataTypes.DATE,
            allowNull: true
        },
        returnDate: {
            type: DataTypes.DATE,
            allowNull: true
        },
        totalPenalty: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
            defaultValue: 0.00
        }
    }, {
        sequelize,
        modelName: 'Loan',
    });
    return Loan;
};
