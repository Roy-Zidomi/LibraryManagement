const db = require('../backend/models');

const syncDatabase = async () => {
    try {
        await db.sequelize.authenticate();
        console.log('Connection has been established successfully.');

        // Sync all models (match with existing tables)
        // Sync all models (match with existing tables)
        await db.sequelize.sync({ alter: true });
        console.log('Database synced (models match tables).');

        // Seed basic roles
        try {
            await db.Role.bulkCreate([
                { id: 1, name: 'admin' },
                { id: 2, name: 'user' }
            ], { ignoreDuplicates: true });
            console.log('Roles seeded.');
        } catch (e) {
            console.log('Roles already seeded or error:', e.message);
        }

        // Seed Basic Categories
        try {
            await db.Category.bulkCreate([
                { id: 1, name: 'Fiction' },
                { id: 2, name: 'Non-Fiction' },
                { id: 3, name: 'Science' }
            ], { ignoreDuplicates: true });
            console.log('Categories seeded.');
        } catch (e) {
            console.log('Categories already seeded or error:', e.message);
        }

        const roles = await db.Role.findAll();
        console.log('Roles in DB:', JSON.stringify(roles, null, 2));

    } catch (error) {
        console.error('Unable to connect to the database:', error);
    } finally {
        await db.sequelize.close();
    }
};

syncDatabase();
