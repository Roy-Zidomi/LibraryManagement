const axios = require('axios');

const API_URL = 'http://localhost:3000/api';
let adminToken = '';
let userToken = '';
let bookId = 0;
let loanId = 0;

async function testWorkflow() {
    try {
        console.log('=== START WORKFLOW TEST ===\n');

        // 1. Login Admin
        console.log('[1] Login Admin...');
        const adminLogin = await axios.post(`${API_URL}/auth/login`, {
            email: 'admin@test.com',
            password: 'password123'
        });
        adminToken = adminLogin.data.accessToken;
        console.log('Admin Logged In.\n');

        // 2. Register & Login User (if not exists)
        console.log('[2] Setup User...');
        try {
            await axios.post(`${API_URL}/auth/register`, {
                username: 'member01',
                email: 'member01@test.com',
                password: 'password123',
                role: 'user'
            });
            console.log('User Registered.');
        } catch (e) { console.log('User likely already exists.'); }

        const userLogin = await axios.post(`${API_URL}/auth/login`, {
            email: 'member01@test.com',
            password: 'password123'
        });
        userToken = userLogin.data.accessToken;
        console.log('User Logged In.\n');

        // 3. Admin Creates Book
        console.log('[3] Admin Creates Book...');
        const bookRes = await axios.post(`${API_URL}/books`, {
            title: 'Clean Code',
            author: 'Robert C. Martin',
            stock: 5,
            categoryId: 1
        }, { headers: { 'x-access-token': adminToken } });
        bookId = bookRes.data.id;
        console.log(`Book Created (ID: ${bookId}). Stock: 5\n`);

        // 4. User Adds to Cart
        console.log('[4] User Adds to Cart...');
        const cartRes = await axios.post(`${API_URL}/loans/cart`, {
            bookId: bookId
        }, { headers: { 'x-access-token': userToken } });
        console.log('Added to Cart.', cartRes.data);
        loanId = cartRes.data.loanId;
        console.log(`Loan Draft ID: ${loanId}\n`);

        // 5. User Submits Loan
        console.log('[5] User Submits Loan...');
        await axios.post(`${API_URL}/loans/submit`, {
            borrowDate: new Date(),
            returnDate: new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000)
        }, { headers: { 'x-access-token': userToken } });
        console.log('Loan Submitted (Pending).\n');

        // 6. Admin Approves Loan
        console.log('[6] Admin Approves Loan...');
        await axios.put(`${API_URL}/admin/loans/${loanId}/approve`, {}, {
            headers: { 'x-access-token': adminToken }
        });
        console.log('Loan Approved (Borrowed).\n');

        // Verify Stock Reduced
        const bookCheck = await axios.get(`${API_URL}/books/${bookId}`);
        console.log(`Book Stock After Borrow: ${bookCheck.data.stock} (Should be 4)\n`);

        // 7. Admin Returns Loan
        console.log('[7] Admin Returns Loan...');
        const returnRes = await axios.put(`${API_URL}/admin/loans/${loanId}/return`, {}, {
            headers: { 'x-access-token': adminToken }
        });
        console.log('Loan Returned.', returnRes.data);

        // Verify Stock Restored
        const bookCheck2 = await axios.get(`${API_URL}/books/${bookId}`);
        console.log(`Book Stock After Return: ${bookCheck2.data.stock} (Should be 5)\n`);

        console.log('=== TEST COMPLETED SUCCESSFULLY ===');

    } catch (error) {
        console.error('TEST FAILED:', error.response ? error.response.data : error.message);
    }
}

testWorkflow();
