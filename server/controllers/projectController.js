const Project = require("../models/Project");
const runScreenplayAgent = require("../agents/screenplayAgent");
const runShotListAgent = require("../agents/shotListAgent");
const runStoryboardAgent = require("../agents/storyboardAgent");

// ---------- CRUD ----------

async function createProject(req, res) {
  try {
    const { title, genre, theme, duration, location } = req.body;

    if (!title || !genre || !theme || !duration || !location) {
      return res.status(400).json({ message: "title, genre, theme, duration, and location are all required" });
    }

    const project = await Project.create({
      userId: req.userId,
      title,
      genre,
      theme,
      duration,
      location,
    });

    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({ message: "Failed to create project", error: err.message });
  }
}

async function getProjects(req, res) {
  try {
    const projects = await Project.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.status(200).json(projects);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch projects", error: err.message });
  }
}

async function getProjectById(req, res) {
  try {
    const project = await Project.findOne({ _id: req.params.id, userId: req.userId });
    if (!project) return res.status(404).json({ message: "Project not found" });
    res.status(200).json(project);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch project", error: err.message });
  }
}

async function updateProject(req, res) {
  try {
    const project = await Project.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      req.body,
      { new: true }
    );
    if (!project) return res.status(404).json({ message: "Project not found" });
    res.status(200).json(project);
  } catch (err) {
    res.status(500).json({ message: "Failed to update project", error: err.message });
  }
}

async function deleteProject(req, res) {
  try {
    const project = await Project.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!project) return res.status(404).json({ message: "Project not found" });
    res.status(200).json({ message: "Project deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete project", error: err.message });
  }
}

// ---------- AI PIPELINE ----------

async function generateScreenplay(req, res) {
  try {
    const project = await Project.findOne({ _id: req.params.id, userId: req.userId });
    if (!project) return res.status(404).json({ message: "Project not found" });

    const screenplay = await runScreenplayAgent({
      genre: project.genre,
      theme: project.theme,
      duration: project.duration,
      location: project.location,
    });

    project.screenplay = screenplay;
    project.status = "screenplay_ready";
    await project.save();

    res.status(200).json(project);
  } catch (err) {
    res.status(500).json({ message: "Screenplay generation failed", error: err.message });
  }
}

async function generateShotList(req, res) {
  try {
    const project = await Project.findOne({ _id: req.params.id, userId: req.userId });
    if (!project) return res.status(404).json({ message: "Project not found" });
    if (!project.screenplay) {
      return res.status(400).json({ message: "Generate the screenplay first" });
    }

    const shotList = await runShotListAgent(project.screenplay);

    project.shotList = shotList;
    project.status = "shotlist_ready";
    await project.save();

    res.status(200).json(project);
  } catch (err) {
    res.status(500).json({ message: "Shot list generation failed", error: err.message });
  }
}

async function generateStoryboardPrompts(req, res) {
  try {
    const project = await Project.findOne({ _id: req.params.id, userId: req.userId });
    if (!project) return res.status(404).json({ message: "Project not found" });
    if (!project.shotList || project.shotList.length === 0) {
      return res.status(400).json({ message: "Generate the shot list first" });
    }

    const storyboardPrompts = await runStoryboardAgent(project.shotList);

    project.storyboardPrompts = storyboardPrompts;
    project.status = "storyboard_ready";
    await project.save();

    res.status(200).json(project);
  } catch (err) {
    res.status(500).json({ message: "Storyboard prompt generation failed", error: err.message });
  }
}

async function generateFullPipeline(req, res) {
  try {
    const project = await Project.findOne({ _id: req.params.id, userId: req.userId });
    if (!project) return res.status(404).json({ message: "Project not found" });

    const screenplay = await runScreenplayAgent({
      genre: project.genre,
      theme: project.theme,
      duration: project.duration,
      location: project.location,
    });
    project.screenplay = screenplay;
    project.status = "screenplay_ready";
    await project.save();

    const shotList = await runShotListAgent(screenplay);
    project.shotList = shotList;
    project.status = "shotlist_ready";
    await project.save();

    const storyboardPrompts = await runStoryboardAgent(shotList);
    project.storyboardPrompts = storyboardPrompts;
    project.status = "complete";
    await project.save();

    res.status(200).json(project);
  } catch (err) {
    res.status(500).json({ message: "Pipeline failed", error: err.message, partialProject: req.params.id });
  }
}

module.exports = {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
  generateScreenplay,
  generateShotList,
  generateStoryboardPrompts,
  generateFullPipeline,
};
