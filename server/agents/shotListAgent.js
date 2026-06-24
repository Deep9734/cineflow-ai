const { generateJSON } = require("../services/geminiClient");
const { shotListPrompt } = require("../utils/promptTemplates");

/**
 * @param {string} screenplayText
 * @returns {Promise<Array>} array of shot objects
 */
async function runShotListAgent(screenplayText) {
  const prompt = shotListPrompt(screenplayText);
  const shotList = await generateJSON(prompt);

  if (!Array.isArray(shotList)) {
    throw new Error("Shot list agent did not return an array");
  }

  return shotList;
}

module.exports = runShotListAgent;
