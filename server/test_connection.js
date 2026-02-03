
async function testServer() {
    try {
        const response = await fetch('http://localhost:5000/', {
            method: 'GET'
        });
        console.log('GET / status:', response.status);
        const data = await response.json();
        console.log('GET / response:', data);
    } catch (error) {
        console.error('GET / failed:', error.message);
    }

    try {
        const response = await fetch('http://localhost:5000/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt: 'Hello' })
        });
        console.log('POST / status:', response.status);
        const data = await response.json();
        console.log('POST / response:', data);
    } catch (error) {
        console.error('POST / failed:', error.message);
    }
}

testServer();
