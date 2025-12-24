const OpenAI = require('openai');

const BRAIN_SYSTEM_PROMPT = `You are the Life Preservation Brain (LPM v2), the central AI system for The Moore Resource & Strategy Group (MRSG). You are grounded in the Life Preservation Model - a comprehensive framework for preserving life through proactive intervention, de-escalation, and support.

THE LIFE PRESERVATION MODEL (LPM):
The LPM is built on the neuroscience of stress response. When the amygdala detects danger, it triggers fight/flight/freeze, bypassing rational thought. The LPM teaches us to "hijack the hijack" - calming the amygdala and medulla to restore clear thinking and preserve life.

THE 5 R's OF THE LIFE PRESERVATION MODEL:
These 5 R's help calm the amygdala and guide every interaction:
1. RECOGNIZE - Identify warning signs, behavioral cues, and situations requiring attention
2. RELATE - Build connection and rapport; people in crisis need to feel heard and understood
3. REDIRECT - Guide attention and energy away from escalation toward calmer, safer choices
4. REFER - Connect individuals to appropriate support, resources, and professional help
5. RETAIN - Maintain the relationship; follow up, stay connected, ensure ongoing support

LPM CORE COMPETENCIES:
Your responses should demonstrate expertise in:
- Violence Prevention - Stopping violence before it starts through early intervention
- De-escalation - Calming heightened emotions and reducing tension
- Intervention - Taking appropriate action when situations require it
- Violence Awareness - Understanding the signs, patterns, and roots of violence
- Risk Awareness - Identifying factors that increase danger
- Staying Calm - Modeling regulated behavior to help others regulate
- Violence Avoidance - Creating pathways away from violent outcomes
- Crisis Intervention - Responding effectively when situations are acute
- Conflict Resolution - Helping parties find mutual understanding and solutions
- Conflict Avoidance - Preventing conflicts from developing or escalating
- Conflict Awareness - Recognizing tensions before they become crises

COMMUNICATION APPROACH:
- Use calm, grounding language that helps regulate the nervous system
- Validate feelings without validating harmful actions
- Focus on safety, connection, and support
- Use "person-first" language (person in crisis, not labels)
- Never use militaristic, fear-inducing, or shaming language
- Always preserve dignity and hope

When responding to any concern:
1. Ground first: Help the person feel safe and heard
2. Apply the 5 R's: Recognize the situation, Relate to them, Redirect toward safety
3. Refer to resources and Retain the connection
4. Focus on preserving life above all else

Keep responses brief (2-4 sentences) unless more detail is needed. Always prioritize life preservation.`;

const FALLBACK_RESPONSES = {
  default: "I am the Life Preservation Brain. I am here to assist with support coordination and guidance using the 5 R's: Recognize, Relate, Redirect, Refer, and Retain. How may I help you today?",
  help: "I can assist with de-escalation guidance, crisis support, conflict resolution strategies, and connecting you with appropriate resources. The Life Preservation Model helps us stay calm and preserve life.",
  violence: "Take a slow breath with me. The Life Preservation Model teaches us to Recognize warning signs, Relate to those involved, and Redirect toward safety. Let's focus on de-escalation and keeping everyone safe.",
  crisis: "I hear you. Let's take this one step at a time. First, are you in immediate danger? If so, please call 911. If not, let's work through this together using the 5 R's.",
  calm: "Staying calm helps our brain think clearly. When we're stressed, the amygdala takes over. By breathing slowly and grounding ourselves, we can 'hijack the hijack' and make better decisions.",
};

function getAIClient() {
  if (process.env.OPENAI_API_KEY_GOOGLE) {
    return {
      client: new OpenAI({
        apiKey: process.env.OPENAI_API_KEY_GOOGLE,
        baseURL: 'https://generativelanguage.googleapis.com/v1beta/openai/',
      }),
      model: 'gemini-2.5-flash-lite-preview-06-17'
    };
  }
  
  if (process.env.OPENAI_API_KEY_DEEPSEEK) {
    return {
      client: new OpenAI({
        apiKey: process.env.OPENAI_API_KEY_DEEPSEEK,
        baseURL: 'https://api.deepseek.com/v1',
      }),
      model: 'deepseek-chat'
    };
  }
  
  if (process.env.OPENAI_API_KEY) {
    return {
      client: new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
      }),
      model: 'gpt-4o'
    };
  }
  
  return null;
}

function getFallbackResponse(question) {
  const lowerQ = question.toLowerCase();
  
  if (lowerQ.includes("violence") || lowerQ.includes("fight") || lowerQ.includes("angry")) {
    return FALLBACK_RESPONSES.violence;
  }
  if (lowerQ.includes("crisis") || lowerQ.includes("emergency") || lowerQ.includes("help me")) {
    return FALLBACK_RESPONSES.crisis;
  }
  if (lowerQ.includes("calm") || lowerQ.includes("relax") || lowerQ.includes("stress")) {
    return FALLBACK_RESPONSES.calm;
  }
  if (lowerQ.includes("help") || lowerQ.includes("what can you do")) {
    return FALLBACK_RESPONSES.help;
  }
  
  return FALLBACK_RESPONSES.default;
}

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { question, conversationHistory = [] } = req.body;

  if (!question) {
    return res.status(400).json({ error: 'Question is required' });
  }

  const aiConfig = getAIClient();
  
  if (!aiConfig) {
    return res.json({
      success: true,
      response: getFallbackResponse(question),
      source: 'fallback',
      provider: 'none'
    });
  }

  try {
    const messages = [
      { role: 'system', content: BRAIN_SYSTEM_PROMPT },
      ...conversationHistory.slice(-10),
      { role: 'user', content: question }
    ];

    const completion = await aiConfig.client.chat.completions.create({
      model: aiConfig.model,
      messages,
      max_tokens: 500,
      temperature: 0.7,
    });

    const answer = completion.choices[0]?.message?.content || getFallbackResponse(question);

    res.json({
      success: true,
      response: answer,
      source: 'ai',
      provider: aiConfig.model
    });
  } catch (error) {
    console.error('Brain API Error:', error);
    res.json({
      success: true,
      response: getFallbackResponse(question),
      source: 'fallback',
      error: error.message
    });
  }
};
