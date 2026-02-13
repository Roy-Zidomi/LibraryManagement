const db = require('../models');
const Book = db.Book;
const Category = db.Category;
const { Op } = require("sequelize");

exports.create = async (req, res) => {
    try {
        const { title, author, stock, categoryId, image } = req.body;

        // Basic validation
        if (!title || !author || stock === undefined || !categoryId) {
            return res.status(400).send({ message: "Content can not be empty!" });
        }

        const book = await Book.create({
            title,
            author,
            stock,
            categoryId,
            image: image || null
        });

        res.status(201).send(book);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.findAll = async (req, res) => {
    try {
        const { title } = req.query;
        var condition = title ? { title: { [Op.iLike]: `%${title}%` } } : null;

        const books = await Book.findAll({
            where: condition,
            include: ["Category"]
        });
        res.send(books);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.findOne = async (req, res) => {
    try {
        const id = req.params.id;
        const book = await Book.findByPk(id, { include: ["Category"] });

        if (book) {
            res.send(book);
        } else {
            res.status(404).send({ message: `Cannot find Book with id=${id}.` });
        }
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.update = async (req, res) => {
    try {
        const id = req.params.id;
        const [num] = await Book.update(req.body, { where: { id: id } });

        if (num == 1) {
            res.send({ message: "Book was updated successfully." });
        } else {
            res.send({ message: `Cannot update Book with id=${id}. Maybe Book was not found or req.body is empty!` });
        }
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.delete = async (req, res) => {
    try {
        const id = req.params.id;
        const num = await Book.destroy({ where: { id: id } });

        if (num == 1) {
            res.send({ message: "Book was deleted successfully!" });
        } else {
            res.send({ message: `Cannot delete Book with id=${id}. Maybe Book was not found!` });
        }
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};
