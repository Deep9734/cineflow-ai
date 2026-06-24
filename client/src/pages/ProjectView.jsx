import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import ScreenplayViewer from "../components/ScreenplayViewer.jsx";
import ShotListViewer from "../components/ShotListViewer.jsx";
import StoryboardCard from "../components/StoryboardCard.jsx";
import LoadingState from "../components/LoadingState.jsx";

const STEP_LABELS = {
  draft: "Draft",
  screenplay_ready: "Screenplay Ready",
  shotlist_ready: "Shot List Ready",
  storyboard_ready: "Storyboard Ready",
  complete: "Complete",
};

export default function ProjectView() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loadingProject, setLoadingProject] = useState(true);
  const [pipelineLoading, setPipelineLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProject();
  }, [id]);

  async function fetchProject() {
    try {
      const { data } = await axiosClient.get(`/projects/${id}`);
      setProject(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load project");
    } finally {
      setLoadingProject(false);
    }
  }

  async function runFullPipeline() {
    setError("");
    setPipelineLoading(true);
    try {
      const { data } = await axiosClient.post(`/projects/${id}/generate-full-pipeline`);
      setProject(data);
    } catch (err) {
      setError(err.response?.data?.message || "Pipeline failed");
      fetchProject(); // refresh to show whatever partial progress was saved
    } finally {
      setPipelineLoading(false);
    }
  }

  if (loadingProject) return <LoadingState message="Loading project..." />;
  if (!project) return <p className="text-red-400 p-6">{error || "Project not found"}</p>;

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{project.title}</h1>
        <p className="text-cine-muted mt-1">
          {project.genre} • {project.theme} • {project.duration} • {project.location}
        </p>
        <span className="inline-block mt-2 text-xs px-2 py-1 rounded bg-white/5 text-cine-muted">
          {STEP_LABELS[project.status]}
        </span>
      </div>

      {error && <p className="text-red-400 text-sm">{error}</p>}

      {project.status !== "complete" && (
        <button
          onClick={runFullPipeline}
          disabled={pipelineLoading}
          className="px-5 py-3 bg-cine-accent rounded font-semibold hover:bg-red-600 transition-colors disabled:opacity-50"
        >
          {pipelineLoading ? "Running pipeline..." : "Generate Full Pipeline"}
        </button>
      )}

      {pipelineLoading && (
        <LoadingState message="This can take 30-60 seconds: screenplay, then shots, then storyboard prompts." />
      )}

      <ScreenplayViewer screenplay={project.screenplay} />
      <ShotListViewer shotList={project.shotList} />
      <StoryboardCard storyboardPrompts={project.storyboardPrompts} />
    </div>
  );
}
