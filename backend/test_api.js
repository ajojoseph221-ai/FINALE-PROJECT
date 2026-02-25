const axios = require('axios');

async function testAPI() {
    try {
        const response = await axios.get('http://localhost:4000/');
        console.log('API Status:', response.data);
    } catch (error) {
        console.error('API Error:', error.message);
    }
}

testAPI();
