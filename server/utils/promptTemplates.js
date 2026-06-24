function screenplayPrompt({ genre, theme, duration, location }) {
  return `You are a professional screenwriter. Write a complete short film screenplay with the following specs:

Genre: ${genre}
Theme: ${theme}
Duration: ${duration}
Location: ${location}

Requirements:
- Use proper screenplay formatting (SCENE headings, action lines, character names in caps before dialogue).
- Include 2-4 named characters with clear motivations.
- Build a complete narrative arc: setup, rising tension, climax, resolution.
- Keep the total scene count appropriate for the given duration (roughly 1 page per minute of screen time).
- Write only the screenplay text. Do not include any preamble, explanation, or notes before or after it.`;
}

function shotListPrompt(screenplayText) {
  return `You are a cinematographer breaking down a screenplay into a shot list.

Here is the screenplay:
"""
${screenplayText}
"""

Return ONLY a valid JSON array (no markdown fences, no explanation) where each item has this exact shape:
{
  "shotNumber": <integer>,
  "shotType": "<e.g. Wide Establishing Shot, Medium Shot, Close-Up, Over-the-Shoulder>",
  "cameraMovement": "<e.g. Static, Tracking, Pan, Dolly In, Handheld>",
  "description": "<what happens in this shot, 1-2 sentences>",
  "sceneReference": "<which scene from the screenplay this shot belongs to>"
}

Cover every scene in the screenplay with 2-5 shots each. Output JSON only.`;
}

function storyboardPrompt(shotListJsonString) {
  return `You are a storyboard artist writing image-generation prompts for a film.

Here is the shot list (JSON):
"""
${shotListJsonString}
"""

For EVERY shot in the list, write one detailed cinematic visual prompt suitable for an AI image generator (mention lighting, lens, mood, composition, color palette).

Return ONLY a valid JSON array (no markdown fences, no explanation) where each item has this exact shape:
{
  "shotNumber": <integer, matching the shot list>,
  "prompt": "<detailed visual prompt, comma-separated descriptive phrases, cinematic style>"
}

Output JSON only.`;
}

module.exports = { screenplayPrompt, shotListPrompt, storyboardPrompt };
