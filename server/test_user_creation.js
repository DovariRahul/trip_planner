const axios = require('axios');

async function testUserCreation() {
    try {
        console.log('Testing user creation...');
        const newUser = {
            name: 'Test User',
            email: 'test@example.com',
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=test',
            gender: 'male',
            age: 25
        };

        const response = await axios.post('http://localhost:5000/api/user-profile', newUser);
        console.log('Success! User created:', response.data);
    } catch (error) {
        console.error('Error creating user:');
        console.error('Status:', error.response?.status);
        console.error('Error message:', error.response?.data);
        console.error('Full error:', error.message);
    }
}

testUserCreation();
