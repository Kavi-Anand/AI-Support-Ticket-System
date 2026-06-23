import { GoogleGenerativeAI } from '@google/generative-ai';
import 'dotenv/config';

const apiKey = process.env.GEMINI_API_KEY;
console.log('Testing with API Key length:', apiKey ? apiKey.length : 0);

const genAI = new GoogleGenerativeAI(apiKey);

async function run() {
  try {
    console.log('\n--- Testing gemini-3.5-flash ---');
    const model = genAI.getGenerativeModel({ model: 'gemini-3.5-flash' });
    const result = await model.generateContent('Hello');
    console.log('Success gemini-3.5-flash:', result.response.text());
  } catch (error) {
    console.error('FAILED gemini-3.5-flash:', error.message);
  }

  try {
    console.log('\n--- Testing gemini-2.5-flash ---');
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    const result = await model.generateContent('Hello');
    console.log('Success gemini-2.5-flash:', result.response.text());
  } catch (error) {
    console.error('FAILED gemini-2.5-flash:', error.message);
  }
}

run();
