const db = require('../models');
const User = db.User;
const Role = db.Role;
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    try {
        const { username, email, password, role } = req.body;

        // Check if user exists
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).send({ message: "Email is already in use!" });
        }

        // Handle Role: if role is verified as 'admin' (this logic might need refinement for security in prod)
        // For now, let's allow passing 'admin' for testing purposes, or default to 'user'
        let userRole;
        if (role) {
            userRole = await Role.findOne({ where: { name: role } });
        } else {
            userRole = await Role.findOne({ where: { name: 'user' } });
        }

        if (!userRole) {
            return res.status(400).send({ message: "Role not found!" });
        }

        const hashedPassword = await bcrypt.hash(password, 8);

        const user = await User.create({
            username,
            email,
            password: hashedPassword,
            roleId: userRole.id
        });

        res.status(201).send({ message: "User registered successfully!" });

    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({
            where: { email },
            include: [{ model: Role }]
        });

        if (!user) {
            return res.status(404).send({ message: "User Not found." });
        }

        const passwordIsValid = await bcrypt.compare(password, user.password);

        if (!passwordIsValid) {
            return res.status(401).send({
                accessToken: null,
                message: "Invalid Password!"
            });
        }

        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
            expiresIn: 86400 // 24 hours
        });

        res.status(200).send({
            id: user.id,
            username: user.username,
            email: user.email,
            role: user.Role.name,
            accessToken: token
        });

    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};
