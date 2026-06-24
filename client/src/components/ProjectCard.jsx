import React from "react";
import { Link } from "react-router-dom";

const statusLabels = {
  draft: "Draft",
  screenplay_ready: "Screenplay Ready",
  shotlist_ready: "Shot List Ready",
  storyboard_ready: "Storyboard Ready",
  complete: "Complete",
};

export default function ProjectCard({ project }) {
  return (
    <Link
      to={`/projects/${project._id}`}
      className="block p-5 bg-cine-panel border border-white/10 rounded-lg hover:border-cine-accent transition-colors"
    >
      <h3 className="text-lg font-semibold">{project.title}</h3>
      <p className="text-sm text-cine-muted mt-1">
        {project.genre} • {project.theme} • {project.duration}
      </p>
      <span className="inline-block mt-3 text-xs px-2 py-1 rounded bg-white/5 text-cine-muted">
        {statusLabels[project.status] || project.status}
      </span>
    </Link>
  );
}
