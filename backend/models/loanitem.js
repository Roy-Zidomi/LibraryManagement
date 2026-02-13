'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class LoanItem extends Model {
        static associate(models) {
            // Associations defined in Loan and Book
        }
    }
    LoanItem.init({
        loanId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'Loans',
                key: 'id'
            }
        },
        bookId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'Books',
                key: 'id'
            }
        }
    }, {
        sequelize,
        modelName: 'LoanItem',
    });
    return LoanItem;
};
