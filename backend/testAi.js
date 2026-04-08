const { generateReviewSummary } = require('./services/aiService');
const dotenv = require('dotenv');

dotenv.config();

const testReviews = [
    { rating: 5, text: "Great product, I love the battery life!" },
    { rating: 2, text: "The battery is okay but the screen is too dim." }
];

async function test() {
    console.log("Testing AI Service...");
    const res = await generateReviewSummary(testReviews);
    console.log("Result:", res);
}

test();
