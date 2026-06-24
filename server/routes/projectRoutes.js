const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
  generateScreenplay,
  generateShotList,
  generateStoryboardPrompts,
  generateFullPipeline,
} = require("../controllers/projectController");

const router = express.Router();

router.use(authMiddleware); // every route below requires a valid JWT

router.post("/", createProject);
router.get("/", getProjects);
router.get("/:id", getProjectById);
router.put("/:id", updateProject);
router.delete("/:id", deleteProject);

router.post("/:id/generate-screenplay", generateScreenplay);
router.post("/:id/generate-shotlist", generateShotList);
router.post("/:id/generate-storyboard-prompts", generateStoryboardPrompts);
router.post("/:id/generate-full-pipeline", generateFullPipeline);

module.exports = router;
