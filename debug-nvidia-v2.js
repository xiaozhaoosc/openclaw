
const fs = require('fs');
const path = require('path');

async function testFetch() {
    try {
        const configPath = '/home/node/.openclaw/openclaw.json';
        const configRaw = fs.readFileSync(configPath, 'utf8');
        const config = JSON.parse(configRaw);

        const nvidiaConfig = config.models.providers.meta; // Assuming 'meta' is the key based on previous context
        console.log('Configured Models:', JSON.stringify(nvidiaConfig, null, 2));

        const modelId = nvidiaConfig.models[0].id;
        const apiKey = nvidiaConfig.apiKey;
        const baseUrl = nvidiaConfig.baseUrl; // Expected: https://integrate.api.nvidia.com/v1

        const url = `${baseUrl}/chat/completions`;
        const payload = {
            model: modelId,
            messages: [{ role: 'user', content: 'Hello, this is a connectivity test.' }],
            max_tokens: 10
        };

        console.log(`\n--- Sending Request ---`);
        console.log(`URL: ${url}`);
        console.log(`Model ID: ${modelId}`);

        // Check for double /v1/v1 issue
        if (url.includes('/v1/v1')) {
            console.warn('WARNING: URL contains double /v1 segment!');
        }

        const start = Date.now();
        const res = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify(payload)
        });

        console.log(`\n--- Response ---`);
        console.log(`Status: ${res.status} ${res.statusText}`);
        const text = await res.text();
        console.log(`Body: ${text.substring(0, 500)}...`); // Print first 500 chars

    } catch (err) {
        console.error('TEST FAILED:', err);
    }
}

testFetch();
