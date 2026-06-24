import React from "react";

export default function LoadingState({ message = "Generating..." }) {
  return (
    <div className="flex items-center gap-3 py-6 text-cine-muted">
      <div className="w-4 h-4 border-2 border-cine-accent border-t-transparent rounded-full animate-spin" />
      <span>{message}</span>
    </div>
  );
}
