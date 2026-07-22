const db = require('../config/db');
const { buildSystemPrompt, buildUserPrompt, buildRuleBasedAnswer } = require('../utils/promptBuilder');
const https = require('https');

const CATEGORIES = ['Job', 'Internship', 'Hackathon', 'Scholarship', 'Research Funding'];

class AIService {
    /**
     * Process AI Chat Request
     * @param {string} userMessage 
     */
    static async processChat(userMessage) {
        if (!userMessage || typeof userMessage !== 'string' || userMessage.trim().length === 0) {
            const error = new Error('Message string is required');
            error.statusCode = 400;
            throw error;
        }

        const cleanMessage = userMessage.trim();

        // 1. Intent Extraction (Rule-based NLP parser)
        const intent = this.extractIntent(cleanMessage);

        // 2. Search Database for Opportunities
        let opportunities = await this.searchDatabase(intent, cleanMessage);
        let isFallback = false;

        // 3. Fallback Search if zero exact matches found
        if (!opportunities || opportunities.length === 0) {
            opportunities = await this.getFallbackOpportunities();
            isFallback = true;
        }

        // Limit top 5
        const topResults = opportunities.slice(0, 5);

        // 4. Generate AI Guidance Response (OpenAI API if KEY exists, else Rule-Based)
        let answer = await this.generateAIResponse(cleanMessage, intent, topResults, isFallback);

        // 5. Format Output Results
        const formattedResults = topResults.map(item => ({
            id: item.id,
            title: item.title,
            category: item.category,
            organization: item.organization,
            location: item.location,
            salary_or_prize: item.salary_or_prize || 'N/A',
            deadline: item.deadline || 'Ongoing',
            application_url: item.application_url
        }));

        return {
            success: true,
            answer,
            results: formattedResults
        };
    }

    /**
     * Extract Category, Location, and Keywords from message
     */
    static extractIntent(message) {
        const lower = message.toLowerCase();

        let category = null;
        if (lower.includes('intern') || lower.includes('internship')) category = 'Internship';
        else if (lower.includes('hackathon') || lower.includes('hack')) category = 'Hackathon';
        else if (lower.includes('scholarship') || lower.includes('grant') || lower.includes('stipend')) category = 'Scholarship';
        else if (lower.includes('research') || lower.includes('phd') || lower.includes('lab')) category = 'Research Funding';
        else if (lower.includes('job') || lower.includes('engineer') || lower.includes('developer') || lower.includes('hiring')) category = 'Job';

        let location = null;
        const locations = ['remote', 'bangalore', 'bengaluru', 'san francisco', 'austin', 'new york', 'berlin', 'boston', 'seattle'];
        for (const loc of locations) {
            if (lower.includes(loc)) {
                location = loc === 'bengaluru' ? 'Bangalore' : loc.charAt(0).toUpperCase() + loc.slice(1);
                break;
            }
        }

        const keywords = [];
        const techTerms = ['ai', 'artificial intelligence', 'machine learning', 'ml', 'frontend', 'react', 'node', 'full stack', 'python', 'devops', 'quantum', 'cybersecurity', 'web3'];
        for (const term of techTerms) {
            if (lower.includes(term)) {
                keywords.push(term);
            }
        }

        return { category, location, keywords };
    }

    /**
     * Search Opportunities table in SQLite
     */
    static async searchDatabase(intent, rawMessage) {
        let whereClauses = [];
        let params = [];

        if (intent.category) {
            whereClauses.push(`category = ?`);
            params.push(intent.category);
        }

        if (intent.location) {
            whereClauses.push(`location LIKE ?`);
            params.push(`%${intent.location}%`);
        }

        if (intent.keywords && intent.keywords.length > 0) {
            const keywordConditions = intent.keywords.map(() => 
                `(title LIKE ? OR description LIKE ? OR skills_required LIKE ? OR organization LIKE ?)`
            ).join(' OR ');

            whereClauses.push(`(${keywordConditions})`);
            for (const kw of intent.keywords) {
                const term = `%${kw}%`;
                params.push(term, term, term, term);
            }
        } else {
            const rawTokens = rawMessage.split(' ').filter(w => w.length > 3);
            if (rawTokens.length > 0) {
                const tokenTerm = `%${rawTokens[0]}%`;
                whereClauses.push(`(title LIKE ? OR description LIKE ? OR skills_required LIKE ?)`);
                params.push(tokenTerm, tokenTerm, tokenTerm);
            }
        }

        const whereSql = whereClauses.length > 0 ? `WHERE ${whereClauses.join(' AND ')}` : '';
        const sql = `SELECT * FROM opportunities ${whereSql} ORDER BY created_at DESC LIMIT 5`;

        try {
            return await db.query(sql, params);
        } catch (err) {
            console.error('Error executing AI opportunity search:', err);
            return [];
        }
    }

    /**
     * Get top general opportunities if no direct matches are found
     */
    static async getFallbackOpportunities() {
        const sql = `SELECT * FROM opportunities ORDER BY created_at DESC LIMIT 5`;
        return await db.query(sql, []);
    }

    /**
     * Generate response answer via OpenAI API (if OPENAI_API_KEY present) or Rule-Based Engine
     */
    static async generateAIResponse(userMessage, intent, opportunities, isFallback) {
        const openAiApiKey = process.env.OPENAI_API_KEY;

        if (openAiApiKey) {
            try {
                return await this.callOpenAI(userMessage, opportunities, openAiApiKey);
            } catch (err) {
                console.warn('⚠️ OpenAI API call failed, falling back to rule-based response:', err.message);
            }
        }

        return buildRuleBasedAnswer(userMessage, intent.category, intent.location, opportunities, isFallback);
    }

    /**
     * Optional call to OpenAI API using native HTTPS module
     */
    static callOpenAI(userMessage, opportunities, apiKey) {
        return new Promise((resolve, reject) => {
            const systemPrompt = buildSystemPrompt();
            const userPrompt = buildUserPrompt(userMessage, opportunities);

            const postData = JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: userPrompt }
                ],
                max_tokens: 150,
                temperature: 0.7
            });

            const options = {
                hostname: 'api.openai.com',
                port: 443,
                path: '/v1/chat/completions',
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Length': Buffer.byteLength(postData)
                }
            };

            const req = https.request(options, (res) => {
                let data = '';
                res.on('data', (chunk) => data += chunk);
                res.on('end', () => {
                    try {
                        const parsed = JSON.parse(data);
                        if (parsed.choices && parsed.choices[0] && parsed.choices[0].message) {
                            resolve(parsed.choices[0].message.content.trim());
                        } else {
                            reject(new Error('Invalid OpenAI response format'));
                        }
                    } catch (e) {
                        reject(e);
                    }
                });
            });

            req.on('error', (e) => reject(e));
            req.write(postData);
            req.end();
        });
    }
}

module.exports = AIService;
