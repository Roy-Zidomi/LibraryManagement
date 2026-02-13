const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database
const db = require('./models');

// Routes
require('./routes/authRoutes')(app);
require('./routes/bookRoutes')(app);
require('./routes/loanRoutes')(app);

app.get('/', (req, res) => {
    res.json({ message: "Welcome to Library Management System API." });
});

module.exports = app;

if (require.main === module) {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}.`);
    });
}
