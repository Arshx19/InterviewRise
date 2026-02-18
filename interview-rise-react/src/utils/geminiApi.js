import { API_KEY, MAX_RETRIES } from '../data/constants';

const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${API_KEY}`;

/**
 * Generic AI API call function with exponential backoff, supporting multimodal input.
 * @param {string} userPrompt - The user's prompt text
 * @param {string} systemPrompt - The system instruction prompt
 * @param {object|null} imagePart - Optional image part for multimodal input
 * @param {number} retries - Current retry count
 * @returns {Promise<string>} - The AI response text
 */
export async function callGeminiApi(userPrompt, systemPrompt, imagePart = null, retries = 0) {
    const parts = [{ text: userPrompt }];
    if (imagePart) {
        parts.push(imagePart);
    }

    const payload = {
        contents: [{ role: "user", parts }],
        systemInstruction: {
            parts: [{ text: systemPrompt }]
        },
    };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            if (response.status === 429 && retries < MAX_RETRIES) {
                const delay = Math.pow(2, retries) * 1000 + Math.random() * 1000;
                await new Promise(resolve => setTimeout(resolve, delay));
                return callGeminiApi(userPrompt, systemPrompt, imagePart, retries + 1);
            }
            throw new Error(`API response failed with status: ${response.status}`);
        }

        const result = await response.json();
        const text = result.candidates?.[0]?.content?.parts?.[0]?.text;

        if (text) {
            return text;
        } else {
            console.error("Gemini API Error: No text content returned in response.", result);
            return "Error: AI response empty or malformed.";
        }

    } catch (error) {
        console.error("Gemini API Call Error:", error);
        if (retries < MAX_RETRIES) {
            const delay = Math.pow(2, retries) * 1000 + Math.random() * 1000;
            await new Promise(resolve => setTimeout(resolve, delay));
            return callGeminiApi(userPrompt, systemPrompt, imagePart, retries + 1);
        }
        return `Error communicating with AI: ${error.message}.`;
    }
}
