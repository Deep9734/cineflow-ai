const { generateJSON } = require("../services/geminiClient");
const { storyboardPrompt } = require("../utils/promptTemplates");

/**
 * @param {Array} shotList
 * @returns {Promise<Array>} array of { shotNumber, prompt }
 */
async function runStoryboardAgent(shotList) {
  const prompt = storyboardPrompt(JSON.stringify(shotList));
  const storyboardPrompts = await generateJSON(prompt);

  if (!Array.isArray(storyboardPrompts)) {
    throw new Error("Storyboard agent did not return an array");
  }

  return storyboardPrompts;
}

module.exports = runStoryboardAgent;
