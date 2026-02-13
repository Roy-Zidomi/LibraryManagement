const axios = require('axios');

const API_URL = 'http://localhost:3000/api/auth';

async function testAuth() {
    try {
        console.log('Testing Register...');
        try {
            const registerRes = await axios.post(`${API_URL}/register`, {
                username: 'testadmin',
                email: 'admin@test.com',
                password: 'password123',
                role: 'admin'
            });
            console.log('Register Response:', registerRes.data);
        } catch (e) {
            console.log('Register Error (might already exist):', e.response ? e.response.data : e.message);
        }

        console.log('\nTesting Login...');
        const loginRes = await axios.post(`${API_URL}/login`, {
            email: 'admin@test.com',
            password: 'password123'
        });
        console.log('Login Response:', loginRes.data);

        if (loginRes.data.accessToken) {
            console.log('\nSUCCESS: Authentication working!');
        } else {
            console.error('\nFAILURE: No access token received.');
        }

    } catch (error) {
        console.error('Test Failed:', error.response ? error.response.data : error.message);
    }
}

testAuth();
