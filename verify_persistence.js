import axios from 'axios';
import { spawn, execSync } from 'child_process';
import path from 'path';

const backendUrl = 'http://localhost:4001';
const serverPath = path.join(process.cwd(), 'backend', 'server.js');

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const startServer = () => {
    console.log("Starting server...");
    const server = spawn('node', [serverPath], { stdio: 'inherit' });
    return server;
}

const testPersistence = async () => {
    let server = startServer();

    // Wait for server to start
    await sleep(5000);

    try {
        console.log("Creating user...");
        const email = `test_${Date.now()}@example.com`;
        const password = 'password123';

        const regRes = await axios.post(`${backendUrl}/api/user/register`, {
            name: 'Test User',
            email,
            password
        });

        if (!regRes.data.success) throw new Error("Registration failed: " + regRes.data.message);
        const token = regRes.data.token;
        console.log("User registered. Token received.");

        console.log("Adding item to cart...");
        // Assuming there's at least one product. If not, this might fail, but let's try adding a dummy ID if we don't have products list endpoint ready for test without auth
        // Actually, let's get product list first
        const prodRes = await axios.get(`${backendUrl}/api/product/list`);
        let itemId;
        if (prodRes.data.success && prodRes.data.products.length > 0) {
            itemId = prodRes.data.products[0]._id;
        } else {
            console.log("No products found, skipping cart test, but user existence will be tested.");
        }

        if (itemId) {
            await axios.post(`${backendUrl}/api/cart/add`, { itemId }, { headers: { token } });
            console.log("Item added to cart.");
        }

        console.log("Stopping server...");
        server.kill();
        await sleep(3000);

        console.log("Restarting server...");
        server = startServer();
        await sleep(5000);

        console.log("Verifying data persistence...");
        const loginRes = await axios.post(`${backendUrl}/api/user/login`, {
            email,
            password
        });

        if (loginRes.data.success) {
            console.log("SUCCESS: User login successful after restart! Data persisted.");

            if (itemId) {
                const cartRes = await axios.post(`${backendUrl}/api/cart/get`, {}, { headers: { token: loginRes.data.token } });
                if (cartRes.data.success && cartRes.data.cartData[itemId] > 0) {
                    console.log("SUCCESS: Cart data persisted!");
                } else {
                    console.log("FAILURE: Cart data lost.");
                }
            }

        } else {
            console.log("FAILURE: User login failed. Data lost.");
        }

    } catch (error) {
        console.error("Test failed:", error.message);
        if (error.response) console.error("Response data:", error.response.data);
    } finally {
        server.kill();
        process.exit(0);
    }
}

testPersistence();
