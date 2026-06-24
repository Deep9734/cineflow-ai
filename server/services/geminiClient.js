const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Sends a prompt to Gemini and returns the raw text response.
 * @param {string} prompt
 * @param {object} options - { model, temperature }
 * @returns {Promise<string>}
 */
async function generateContent(prompt, options = {}) {
  const modelName = options.model || "gemini-1.5-flash";

  const model = genAI.getGenerativeModel({ model: modelName });

  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
}

/**
 * Same as generateContent, but strips markdown code fences and parses JSON.
 * Gemini often wraps JSON output in ```json ... ``` even when told not to.
 */
async function generateJSON(prompt, options = {}) {
  const raw = await generateContent(prompt, options);

  const cleaned = raw
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```$/i, "")
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch (err) {
    throw new Error(`Failed to parse JSON from Gemini response: ${err.message}\nRaw: ${cleaned}`);
  }
}

module.exports = { generateContent, generateJSON };
