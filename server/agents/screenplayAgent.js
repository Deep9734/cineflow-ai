const { generateContent } = require("../services/geminiClient");
const { screenplayPrompt } = require("../utils/promptTemplates");

/**
 * @param {{genre: string, theme: string, duration: string, location: string}} input
 * @returns {Promise<string>} the generated screenplay text
 */
async function runScreenplayAgent(input) {
  const prompt = screenplayPrompt(input);
  const screenplay = await generateContent(prompt, { model: "gemini-2.5-flash" });
  return screenplay.trim();
}

module.exports = runScreenplayAgent;
