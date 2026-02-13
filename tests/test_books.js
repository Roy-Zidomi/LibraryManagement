const axios = require('axios');

const API_URL = 'http://localhost:3000/api';
let token = '';

async function testBooks() {
    try {
        // Login as admin
        console.log('Logging in...');
        const loginRes = await axios.post(`${API_URL}/auth/login`, {
            email: 'admin@test.com',
            password: 'password123'
        });
        token = loginRes.data.accessToken;
        console.log('Logged in. Token:', token ? 'Received' : 'Missing');

        const config = {
            headers: { 'x-access-token': token }
        };

        // Create Book
        console.log('\nCreating Book...');
        const createRes = await axios.post(`${API_URL}/books`, {
            title: 'The Great Gatsby',
            author: 'F. Scott Fitzgerald',
            stock: 5,
            categoryId: 1 // Assuming category 1 exists or will be created? Wait, we didn't seed categories.
        }, config);
        console.log('Book Created:', createRes.data);
        const bookId = createRes.data.id;

        // Get Books
        console.log('\nFetching Books...');
        const getRes = await axios.get(`${API_URL}/books`);
        console.log('Books found:', getRes.data.length);

        // Update Book
        console.log('\nUpdating Book...');
        await axios.put(`${API_URL}/books/${bookId}`, {
            stock: 10
        }, config);
        console.log('Book Updated.');

        // Delete Book
        console.log('\nDeleting Book...');
        await axios.delete(`${API_URL}/books/${bookId}`, config);
        console.log('Book Deleted.');

    } catch (error) {
        console.error('Test Failed:', error.response ? error.response.data : error.message);
    }
}

testBooks();
