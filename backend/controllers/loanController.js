const db = require('../models');
const Loan = db.Loan;
const LoanItem = db.LoanItem;
const Book = db.Book;
const User = db.User;
const { Op } = require("sequelize");

// Borrow Cart: Add Book to Cart (Draft Loan)
exports.addToCart = async (req, res) => {
    try {
        const userId = req.userId; // From authJwt
        const { bookId } = req.body;

        if (!bookId) {
            return res.status(400).send({ message: "Book ID is required!" });
        }

        // Check Book Stock
        const book = await Book.findByPk(bookId);
        if (!book) {
            return res.status(404).send({ message: "Book not found!" });
        }
        if (book.stock <= 0) {
            return res.status(400).send({ message: "Book is out of stock!" });
        }

        // Check/Create Draft Loan
        let loan = await Loan.findOne({
            where: { userId: userId, status: 'draft' }
        });

        if (!loan) {
            loan = await Loan.create({ userId: userId, status: 'draft' });
        }

        // Check if book already in cart
        const existingItem = await LoanItem.findOne({
            where: { loanId: loan.id, bookId: bookId }
        });

        if (existingItem) {
            return res.status(400).send({ message: "Book already in cart!" });
        }

        await LoanItem.create({
            loanId: loan.id,
            bookId: bookId
        });

        res.status(200).send({ message: "Book added to cart successfully.", loanId: loan.id });

    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

// Get Cart
exports.getCart = async (req, res) => {
    try {
        const userId = req.userId;
        const loan = await Loan.findOne({
            where: { userId: userId, status: 'draft' },
            include: [{
                model: Book,
                through: { attributes: [] } // Hide junction table attributes
            }]
        });

        if (!loan) {
            return res.status(200).send({ message: "Cart is empty.", books: [] });
        }

        res.status(200).send(loan);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

// Remove Book from Cart
exports.removeFromCart = async (req, res) => {
    try {
        const userId = req.userId;
        const bookId = req.params.bookId;

        const loan = await Loan.findOne({ where: { userId: userId, status: 'draft' } });
        if (!loan) {
            return res.status(404).send({ message: "Cart not found!" });
        }

        const num = await LoanItem.destroy({
            where: { loanId: loan.id, bookId: bookId }
        });

        if (num == 1) {
            res.send({ message: "Book removed from cart." });
        } else {
            res.send({ message: "Book not found in cart." });
        }

    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

// Submit Loan
exports.submitLoan = async (req, res) => {
    try {
        const userId = req.userId;
        const { borrowDate, returnDate } = req.body; // Optional dates, or set defaults

        const loan = await Loan.findOne({ where: { userId: userId, status: 'draft' } });
        if (!loan) {
            return res.status(404).send({ message: "No draft loan found to submit." });
        }

        // Verify items exist
        const items = await LoanItem.findAll({ where: { loanId: loan.id } });
        if (items.length === 0) {
            return res.status(400).send({ message: "Cart is empty!" });
        }

        // Update status to pending
        await loan.update({
            status: 'pending',
            borrowDate: borrowDate || new Date(),
            returnDate: returnDate || new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000) // Default 7 days
        });

        res.status(200).send({ message: "Loan submitted for approval." });

    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

// Get My Loans
exports.getMyLoans = async (req, res) => {
    try {
        const userId = req.userId;
        const loans = await Loan.findAll({
            where: {
                userId: userId,
                status: { [Op.ne]: 'draft' }
            },
            include: [Book]
        });
        res.status(200).send(loans);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

// Admin: Get Pending Loans
exports.getPendingLoans = async (req, res) => {
    try {
        const loans = await Loan.findAll({
            where: { status: 'pending' },
            include: [User, Book]
        });
        res.status(200).send(loans);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

// Admin: Approve Loan
exports.approveLoan = async (req, res) => {
    const t = await db.sequelize.transaction();
    try {
        const loanId = req.params.id;
        const loan = await Loan.findByPk(loanId, { include: [Book] });

        if (!loan) {
            return res.status(404).send({ message: "Loan not found." });
        }
        if (loan.status !== 'pending') {
            return res.status(400).send({ message: "Loan is not pending approval." });
        }

        // Check and Reduce Stock
        for (const book of loan.Books) {
            if (book.stock <= 0) {
                await t.rollback();
                return res.status(400).send({ message: `Book '${book.title}' is out of stock! Cannot approve.` });
            }
            await book.update({ stock: book.stock - 1 }, { transaction: t });
        }

        await loan.update({ status: 'borrowed' }, { transaction: t });

        await t.commit();
        res.status(200).send({ message: "Loan approved successfully." });

    } catch (error) {
        await t.rollback();
        res.status(500).send({ message: error.message });
    }
};

// Admin: Reject Loan
exports.rejectLoan = async (req, res) => {
    try {
        const loanId = req.params.id;
        const loan = await Loan.findByPk(loanId);

        if (!loan) {
            return res.status(404).send({ message: "Loan not found." });
        }

        await loan.update({ status: 'rejected' });
        res.status(200).send({ message: "Loan rejected." });

    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

// Admin: Return Loan
exports.returnLoan = async (req, res) => {
    const t = await db.sequelize.transaction();
    try {
        const loanId = req.params.id;
        const loan = await Loan.findByPk(loanId, { include: [Book] });

        if (!loan) {
            return res.status(404).send({ message: "Loan not found." });
        }
        if (loan.status !== 'borrowed') {
            return res.status(400).send({ message: "Loan is not currently borrowed." });
        }

        // Calculate Penalty (Example: 5000 per day late)
        let penalty = 0;
        const now = new Date();
        if (now > loan.returnDate) {
            const diffTime = Math.abs(now - loan.returnDate);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            penalty = diffDays * 5000;
        }

        // Restore Stock
        for (const book of loan.Books) {
            await book.update({ stock: book.stock + 1 }, { transaction: t });
        }

        await loan.update({
            status: 'returned',
            totalPenalty: penalty
        }, { transaction: t });

        await t.commit();
        res.status(200).send({ message: "Loan returned successfully.", penalty: penalty });

    } catch (error) {
        await t.rollback();
        res.status(500).send({ message: error.message });
    }
};
