import { GoogleGenerativeAI } from '@google/generative-ai';
import dbService from './dbService.js';
import logger from '../utils/logger.js';

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  logger.error('CRITICAL: GEMINI_API_KEY environment variable is missing!');
}

// Instantiate the Google Generative AI client directly
const genAI = new GoogleGenerativeAI(apiKey || 'placeholder-key');

const aiService = {
  analyzeTicket: async (title, description) => {
    // 1. Fetch recent tickets from Supabase to analyze duplicates in context
    let recentTickets = [];
    try {
      recentTickets = await dbService.getAllTickets();
    } catch (e) {
      logger.warn(`Failed to fetch recent tickets for duplicate analysis: ${e.message}`);
    }

    // 2. Prepare recent tickets context list for Gemini
    const ticketsCtx = (recentTickets || []).slice(0, 15).map(t => ({
      id: t.id,
      title: t.title,
      description: t.description,
      category: t.category
    }));

    // 3. Trigger Gemini Request
    const model = genAI.getGenerativeModel({ 
      model: 'gemini-2.5-flash-lite',
      generationConfig: { responseMimeType: 'application/json' }
    });

    const systemInstruction = `
You are an expert customer support ticket intelligence router. Analyze the ticket title and description, and output a valid JSON object matching this schema.

VALID VALUES:
- category: "Authentication", "Payment", "Database", "Frontend/UI", "Backend/API", "Network", "Security", "Performance", "Other"
- priority: "Low", "Medium", "High", "Critical"
- sentiment: "Positive", "Neutral", "Frustrated", "Angry"
- assigned_team: "Frontend Team", "Backend Team", "Database Team", "DevOps Team", "Security Team"

DUPLICATE DETECTION RULE:
Compare the new ticket against these recent tickets in our system: ${JSON.stringify(ticketsCtx)}.
If the new ticket covers the exact same problem by the same user or a closely matching bug/issue, set "duplicate_ticket" to "Yes - Ticket #X" where X is the matching ticket's ID. Otherwise set "duplicate_ticket" to "No".

AUTO REPLY RULE:
Generate a polite and personalized auto-reply to the customer acknowledging their issue, stating the team working on it, and suggesting the solution.

RESPONSE FORMAT (JSON ONLY):
{
  "category": "category_name",
  "priority": "priority_level",
  "sentiment": "sentiment_type",
  "assigned_team": "assigned_team_name",
  "suggested_solution": "technical solution steps",
  "duplicate_ticket": "No OR Yes - Ticket #X",
  "auto_reply": "draft response"
}
`;

    const prompt = `
Ticket Title: ${title}
Ticket Description: ${description}
`;

    const result = await model.generateContent([
      { text: systemInstruction },
      { text: prompt }
    ]);

    const responseText = result.response.text();
    logger.info(`Gemini API raw response: ${responseText}`);
    
    // Parse response
    const parsed = JSON.parse(responseText.trim());
    return parsed;
  }
};

export default aiService;
