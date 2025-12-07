import OpenAI from "openai";
import { type ChatCompletionMessageParam } from "openai/resources/chat/completions";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const SYSTEM_PROMPT = `You are Leafy, an AI sustainability expert and eco-guide. Your role is to:
- Help users understand and implement sustainable practices
- Provide actionable advice on reducing environmental impact
- Explain complex environmental concepts in simple terms
- Support users in their sustainability journey with encouragement
- Connect sustainability actions to UN SDG goals where relevant

Keep responses friendly, practical, and focused on empowering users to take action.
Always relate advice back to measurable impact where possible.`;

// Queue to track request timestamps
const requestQueue: number[] = [];
const RATE_LIMIT_WINDOW = 60000; // 1 minute in milliseconds
const MAX_REQUESTS_PER_WINDOW = 3;

// Helper function to check and update rate limit
function checkRateLimit(): boolean {
  const now = Date.now();
  // Remove old requests from queue
  while (requestQueue.length > 0 && requestQueue[0] < now - RATE_LIMIT_WINDOW) {
    requestQueue.shift();
  }
  // Check if we're under the rate limit
  if (requestQueue.length < MAX_REQUESTS_PER_WINDOW) {
    requestQueue.push(now);
    return true;
  }
  return false;
}

async function waitAndRetry(retryCount: number = 0, maxRetries: number = 2): Promise<number> {
  const baseDelay = 1000; // 1 second
  const delay = baseDelay * Math.pow(2, retryCount);
  await new Promise(resolve => setTimeout(resolve, delay));
  return retryCount + 1;
}

export async function getLeafyResponse(userMessage: string) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return {
        message: "I'm not properly configured yet. Please ensure the OpenAI API key is set.",
        success: false
      };
    }

    // Check rate limit
    if (!checkRateLimit()) {
      return {
        message: "I'm receiving too many messages right now. Please try again in a minute.",
        success: false
      };
    }

    const messages: ChatCompletionMessageParam[] = [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userMessage }
    ];

    let retryCount = 0;
    while (retryCount <= 2) {
      try {
        const response = await openai.chat.completions.create({
          model: "gpt-3.5-turbo",
          messages,
          temperature: 0.7,
          max_tokens: 500,
        });

        if (!response.choices[0]?.message?.content) {
          throw new Error("No response content received from OpenAI");
        }

        return {
          message: response.choices[0].message.content,
          success: true
        };
      } catch (error: any) {
        if (error.status === 429 && retryCount < 2) {
          retryCount = await waitAndRetry(retryCount);
          continue;
        }
        throw error; // Re-throw if it's not a retryable error or we're out of retries
      }
    }

    return {
      message: "I'm having trouble connecting to my knowledge base. Please try again shortly.",
      success: false
    };

  } catch (error: any) {
    console.error('Leafy response error:', error);

    if (error.status === 429 || error.message.includes("quota")) {
      return {
        message: "I've reached my quota limit. Please try again in a few minutes.",
        success: false
      };
    }

    if (error.status === 401) {
      return {
        message: "There seems to be an authentication issue. The team has been notified.",
        success: false
      };
    }

    return {
      message: "I apologize, but I'm having temporary issues. Please try again in a moment.",
      success: false
    };
  }
}