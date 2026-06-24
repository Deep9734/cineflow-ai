import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import ProjectCard from "../components/ProjectCard.jsx";
import LoadingState from "../components/LoadingState.jsx";

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProjects() {
      try {
        const { data } = await axiosClient.get("/projects");
        setProjects(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load projects");
      } finally {
        setLoading(false);
      }
    }
    fetchProjects();
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">Your Projects</h1>
        <Link
          to="/new-project"
          className="px-4 py-2 bg-cine-accent rounded font-semibold hover:bg-red-600 transition-colors"
        >
          + New Project
        </Link>
      </div>

      {loading && <LoadingState message="Loading projects..." />}
      {error && <p className="text-red-400">{error}</p>}

      {!loading && projects.length === 0 && (
        <p className="text-cine-muted">No projects yet. Create your first one to get started.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project) => (
          <ProjectCard key={project._id} project={project} />
        ))}
      </div>
    </div>
  );
}
