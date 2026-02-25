
import axios from 'axios';

const backendUrl = 'http://localhost:4001';

const testFeedback = async () => {
    try {
        console.log("Submitting feedback...");
        const submitResponse = await axios.post(`${backendUrl}/api/feedback/add`, {
            name: "Test User",
            email: "test@example.com",
            type: "Complaint", // Test with Complaint
            message: "This is a test complaint."
        });
        console.log("Submit Response:", submitResponse.data);

        console.log("Fetching feedback list...");
        const listResponse = await axios.get(`${backendUrl}/api/feedback/list`);
        console.log("List Response Success:", listResponse.data.success);

        if (listResponse.data.success) {
            const feedbacks = listResponse.data.feedback;
            console.log("Total Feedbacks:", feedbacks.length);
            const complaints = feedbacks.filter(f => f.type === 'Complaint');
            console.log("Complaints found:", complaints.length);
            if (complaints.length > 0) {
                console.log("First Complaint Message:", complaints[0].message);
            } else {
                console.log("NO COMPLAINTS FOUND despite submission!");
                feedbacks.forEach(f => console.log(`Found type: '${f.type}'`));
            }
        }

    } catch (error) {
        console.error("Error:", error.message);
        if (error.response) console.error("Response data:", error.response.data);
    }
}

testFeedback();
