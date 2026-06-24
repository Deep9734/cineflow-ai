import React from "react";

export default function StoryboardCard({ storyboardPrompts }) {
  if (!storyboardPrompts || storyboardPrompts.length === 0) return null;

  return (
    <div className="bg-cine-panel border border-white/10 rounded-lg p-6">
      <h3 className="text-lg font-semibold mb-4">Storyboard Prompts</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {storyboardPrompts.map((item) => (
          <div key={item.shotNumber} className="border border-white/10 rounded-md p-4">
            <p className="text-sm font-semibold mb-2">Shot {item.shotNumber}</p>
            <p className="text-sm text-cine-muted">{item.prompt}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
