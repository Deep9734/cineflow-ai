import React from "react";

export default function ScreenplayViewer({ screenplay }) {
  if (!screenplay) return null;

  return (
    <div className="bg-cine-panel border border-white/10 rounded-lg p-6">
      <h3 className="text-lg font-semibold mb-4">Screenplay</h3>
      <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed text-cine-text">
        {screenplay}
      </pre>
    </div>
  );
}
