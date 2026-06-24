import React from "react";

export default function ShotListViewer({ shotList }) {
  if (!shotList || shotList.length === 0) return null;

  return (
    <div className="bg-cine-panel border border-white/10 rounded-lg p-6">
      <h3 className="text-lg font-semibold mb-4">Shot List</h3>
      <div className="space-y-3">
        {shotList.map((shot) => (
          <div key={shot.shotNumber} className="border border-white/10 rounded-md p-4">
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold">Shot {shot.shotNumber}: {shot.shotType}</span>
              <span className="text-xs text-cine-muted">{shot.cameraMovement}</span>
            </div>
            <p className="text-sm text-cine-muted">{shot.description}</p>
            {shot.sceneReference && (
              <p className="text-xs text-cine-muted mt-1 italic">Scene: {shot.sceneReference}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
