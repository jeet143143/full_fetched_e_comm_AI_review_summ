const { ChatGroq } = require('@langchain/groq');
const { z } = require('zod');

const generateReviewSummary = async (reviews) => {
    if (!reviews || reviews.length === 0) {
        return {
            summary: "No reviews available yet.",
            pros: [],
            cons: [],
            sentiment: "neutral"
        };
    }

    const reviewTexts = reviews.map(r => `[Rating: ${r.rating}/5] ${r.text}`).join('\n');

    // Make sure GROQ_API_KEY is available in the environment
    const model = new ChatGroq({
        model: 'llama-3.1-8b-instant',
        temperature: 0,
        apiKey: process.env.GROQ_API_KEY
    });

    const schema = z.object({
        summary: z.string().describe("A condensed version of the long customer reviews, explicitly stating whether the product is considered good or not overall."),
        pros: z.array(z.string()).describe("A list of 2-4 key pros mentioned in the reviews."),
        cons: z.array(z.string()).describe("A list of 1-3 key cons mentioned in the reviews. Can be empty if none."),
        sentiment: z.enum(["positive", "neutral", "negative"]).describe("The overall sentiment of the reviews.")
    });

    try {
        const structuredModel = model.withStructuredOutput(schema);
        
        const prompt = `You are an AI assistant tasked with analyzing product reviews.
        Your goal is to condense the customers' long reviews into a smaller, easy-to-read portion. 
        You must explicitly state whether the reviews indicate that the product is good or not, along with extracting a list of pros, cons, and determining the overall sentiment.

        Reviews:
        ${reviewTexts}
        `;

        const response = await structuredModel.invoke(prompt);
        return response;
    } catch (error) {
        console.error("AI Summarization Error:", error);
        // Fallback to mock data so the UI doesn't break due to Groq API errors
        return {
            summary: "[MOCK AI] Based on the reviews, this product is generally considered good, but experiences may vary. Please note this is mock data due to AI service issues.",
            pros: ["High quality build", "Fast delivery time"],
            cons: ["Price is a bit steep"],
            sentiment: "positive"
        };
    }
};

module.exports = { generateReviewSummary };
