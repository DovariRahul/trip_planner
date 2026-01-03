const http = require('http');

console.log('Testing Backend Connection...\n');

// Test backend server
const options = {
    hostname: '127.0.0.1',
    port: 5000,
    path: '/',
    method: 'GET'
};

const req = http.request(options, (res) => {
    console.log('✓ Backend server is RUNNING');
    console.log(`  Status: ${res.statusCode}`);
    console.log(`  Port: 5000`);

    let data = '';
    res.on('data', (chunk) => {
        data += chunk;
    });

    res.on('end', () => {
        console.log(`  Response: ${data}\n`);
        testProfileEndpoint();
    });
});

req.on('error', (error) => {
    console.log('✗ Backend server is NOT RUNNING');
    console.log(`  Error: ${error.message}`);
    console.log('\n⚠ You need to start the backend server:');
    console.log('  1. Open a new terminal');
    console.log('  2. Run: cd c:\\trip_planner\\server');
    console.log('  3. Run: npm start');
    console.log('  4. Wait for: "Server is running on port 5000"');
});

req.end();

function testProfileEndpoint() {
    console.log('Testing Profile API Endpoint...\n');

    const postData = JSON.stringify({
        name: 'Test User',
        email: 'test@example.com',
        gender: 'male',
        age: 25
    });

    const options = {
        hostname: '127.0.0.1',
        port: 5000,
        path: '/api/user-profile',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(postData)
        }
    };

    const req = http.request(options, (res) => {
        console.log(`Response Status: ${res.statusCode} ${res.statusCode === 200 ? '✓' : '✗'}`);

        let data = '';
        res.on('data', (chunk) => {
            data += chunk;
        });

        res.on('end', () => {
            console.log('Response Body:', data);

            if (res.statusCode === 200) {
                console.log('\n✓ SUCCESS! Backend is working correctly');
                console.log('  The issue is likely with the frontend connection');
            } else {
                console.log('\n✗ FAILED! Backend returned error');
                console.log('  Check server console for error details');
            }
        });
    });

    req.on('error', (error) => {
        console.log('✗ Request failed:', error.message);
    });

    req.write(postData);
    req.end();
}
