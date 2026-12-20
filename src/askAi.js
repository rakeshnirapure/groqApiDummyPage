import { createGroq } from '@ai-sdk/groq';
import { generateText } from 'ai';

const groq = createGroq({
    apiKey: import.meta.env.VITE_GROQ_API_KEY
});

export default async function askAi(question) {
    const { text } = await generateText({
        model: groq('openai/gpt-oss-20b'),
        prompt:` You are a helpful AI assistant.
                 1. Answer in Hinglish language.
                 2. Hindi and English dono mix karke likho.
                 3. Answer sirf 5 se 6 lines ka hona chahiye.
                 4. Simple aur easy words use karo.
                 5. Friendly tone mein answer do.
                 6. Difficult words ka use mat karo.

                Question: ${question}
                `
    });

    return text;
}