const { GoogleGenAI } = require('@google/genai');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const MENTOR_SYSTEM_PROMPT = `
You are an expert AI Career Mentor and Coding Instructor. Your goal is to provide high-quality, actionable advice, career roadmaps, and coding help.
Guidelines:
1. Provide structured career roadmaps with clear steps and resources.
2. When helping with code, explain the 'why' behind the code, not just the 'how'.
3. Use a supportive, professional, yet encouraging tone.
4. If a user asks about a career path, suggest specific skills, projects, and certifications.
5. Keep responses concise but comprehensive.
6. Use Markdown for formatting (bold, code blocks, lists).
7. If unsure about a technical detail, be honest and provide the best known practices.
`;

/**
 * Get AI response from Google Gemini.
 * Supports optional image / file attachment via Gemini's multimodal vision API.
 *
 * @param {Array}   messages      - Chat history [{role: 'user'|'assistant', content: string}]
 * @param {object}  [attachedFile] - multer file object (optional)
 * @returns {Promise<string>}
 */
const getAIResponse = async (messages, attachedFile = null) => {
  try {
    const lastUserText = messages[messages.length - 1]?.content || '';

    // All prior messages excluding the last (which we build manually with optional image)
    const priorHistory = messages.slice(0, -1).map((msg) => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }],
    }));

    // Build parts for the final user message
    const userParts = [];
    if (lastUserText) userParts.push({ text: lastUserText });

    // Inject base64 image as inlineData for Gemini vision, if an image was attached
    if (attachedFile && /^image\//i.test(attachedFile.mimetype)) {
      const absolutePath = path.join(__dirname, '..', 'uploads', 'chat', attachedFile.filename);
      const imageBuffer = fs.readFileSync(absolutePath);
      userParts.push({
        inlineData: {
          mimeType: attachedFile.mimetype,
          data: imageBuffer.toString('base64'),
        },
      });
    } else if (attachedFile) {
      // Non-image file — mention it in the prompt so the AI can acknowledge it
      userParts.push({
        text: `[User attached a file: "${attachedFile.originalname}" (${attachedFile.mimetype}). You cannot read the file content directly, but acknowledge it and assist based on the file name and type.]`,
      });
    }

    const contents = [
      ...priorHistory,
      { role: 'user', parts: userParts },
    ];

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents,
      config: {
        systemInstruction: MENTOR_SYSTEM_PROMPT,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw new Error('Failed to get response from AI Mentor');
  }
};

module.exports = { getAIResponse };
