const axios = require('axios');

async function testDirectly() {
    console.log('Testing Profile Endpoint (Enhanced Diagnostics)...\n');

    const testUser = {
        name: 'Diagnostic Test',
        email: 'diagnostic@test.com',
        gender: 'male',
        age: 30,
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Test'
    };

    try {
        console.log('Sending request to: http://127.0.0.1:5000/api/user-profile');
        console.log('Request payload:', JSON.stringify(testUser, null, 2));

        const res = await axios.post('http://127.0.0.1:5000/api/user-profile', testUser, {
            headers: {
                'Content-Type': 'application/json'
            },
            timeout: 5000
        });

        console.log('\n✓ SUCCESS!');
        console.log('Status:', res.status);
        console.log('Response:', JSON.stringify(res.data, null, 2));

    } catch (err) {
        console.log('\n✗ FAILED!');

        if (err.response) {
            // Server responded with error
            console.log('Status Code:', err.response.status);
            console.log('Status Text:', err.response.statusText);
            console.log('Response Headers:', JSON.stringify(err.response.headers, null, 2));
            console.log('Error Response Body:', JSON.stringify(err.response.data, null, 2));
        } else if (err.request) {
            // Request made but no response
            console.log('No response received from server');
            console.log('Error:', err.message);
            console.log('\nPossible causes:');
            console.log('  1. Server is not running');
            console.log('  2. Server crashed during request');
            console.log('  3. Network connectivity issue');
        } else {
            // Error setting up request
            console.log('Error setting up request:', err.message);
        }

        console.log('\n\nFull error:', err);
    }
}

// First check if server is alive
axios.get('http://127.0.0.1:5000/')
    .then(() => {
        console.log('✓ Server is running\n');
        return testDirectly();
    })
    .catch((err) => {
        console.log('✗ Server is NOT accessible at http://127.0.0.1:5000/');
        console.log('Error:', err.message);
        console.log('\nPlease start the server first with:');
        console.log('  npm start');
    });
