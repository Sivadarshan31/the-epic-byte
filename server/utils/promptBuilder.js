/**
 * Prompt Builder Utility for AI Career Agent
 * Formats user messages and database search results for LLMs or Rule-based engines.
 */

/**
 * Builds system prompt for OpenAI / LLM completions
 */
function buildSystemPrompt() {
  return `You are CareerAgent AI, an expert career advice assistant for students and early-career developers. 
Your goal is to analyze the user's inquiry, examine the provided database opportunity listings, and deliver concise, encouraging, actionable career advice highlighting the best matches.

Guidelines:
1. Be professional, supportive, and direct.
2. Summarize key matching opportunities succinctly.
3. If no exact matches are found, explain that you are presenting related high-quality opportunities.
4. Keep responses under 4 sentences.`;
}

/**
 * Builds user prompt containing message and matched opportunity records
 */
function buildUserPrompt(userMessage, opportunities = []) {
  const formattedResults = opportunities.map((op, idx) => 
    `${idx + 1}. [${op.category}] ${op.title} at ${op.organization} (${op.location}) - Deadline: ${op.deadline || 'N/A'}`
  ).join('\n');

  return `User Request: "${userMessage}"

Matching Opportunities Found (${opportunities.length}):
${formattedResults || 'No direct matches found.'}

Synthesize a helpful 2-3 sentence career agent answer guiding the user based on these options.`;
}

/**
 * Rule-based fallback answer generator when no LLM API key is present
 */
function buildRuleBasedAnswer(userMessage, category, location, opportunities, isFallback = false) {
  const count = opportunities.length;

  if (count === 0) {
    return "I searched our live database, but couldn't find any opportunities matching those specific criteria. Check back soon as new listings are added daily!";
  }

  let criteriaText = [];
  if (category) criteriaText.push(`${category.toLowerCase()}s`);
  else criteriaText.push("opportunities");
  if (location) criteriaText.push(`in ${location}`);

  const criteriaStr = criteriaText.join(" ");

  if (isFallback) {
    return `I couldn't find exact matches for your query, but here are ${count} top-rated ${criteriaStr} that match your profile interests!`;
  }

  return `I found ${count} matching ${criteriaStr} based on your search request. Here are the top recommendations tailored for you:`;
}

module.exports = {
  buildSystemPrompt,
  buildUserPrompt,
  buildRuleBasedAnswer
};
