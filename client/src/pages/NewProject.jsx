import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "../api/axiosClient";

export default function NewProject() {
  const [form, setForm] = useState({
    title: "",
    genre: "",
    theme: "",
    duration: "",
    location: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await axiosClient.post("/projects", form);
      navigate(`/projects/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create project");
    } finally {
      setLoading(false);
    }
  }

  const fields = [
    { name: "title", label: "Project Title", placeholder: "Echoes of Trust" },
    { name: "genre", label: "Genre", placeholder: "Thriller" },
    { name: "theme", label: "Theme", placeholder: "Trust and Betrayal" },
    { name: "duration", label: "Duration", placeholder: "5 minutes" },
    { name: "location", label: "Location", placeholder: "College Campus" },
  ];

  return (
    <div className="max-w-xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold mb-6">New Project</h1>
      {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4 bg-cine-panel border border-white/10 rounded-lg p-6">
        {fields.map((field) => (
          <div key={field.name}>
            <label className="block text-sm text-cine-muted mb-1">{field.label}</label>
            <input
              type="text"
              name={field.name}
              placeholder={field.placeholder}
              value={form[field.name]}
              onChange={handleChange}
              className="w-full p-3 rounded bg-cine-bg border border-white/10 focus:outline-none focus:border-cine-accent"
              required
            />
          </div>
        ))}
        <button
          type="submit"
          disabled={loading}
          className="w-full p-3 rounded bg-cine-accent hover:bg-red-600 transition-colors font-semibold disabled:opacity-50"
        >
          {loading ? "Creating..." : "Create Project"}
        </button>
      </form>
    </div>
  );
}
