const mongoose = require("mongoose");

const shotSchema = new mongoose.Schema(
  {
    shotNumber: Number,
    shotType: String, // e.g. "Wide Establishing Shot"
    cameraMovement: String, // e.g. "Static", "Tracking", "Pan"
    description: String,
    sceneReference: String,
  },
  { _id: false }
);

const storyboardPromptSchema = new mongoose.Schema(
  {
    shotNumber: Number,
    prompt: String, // detailed visual/cinematic prompt for image generation
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true, trim: true },
    genre: { type: String, required: true },
    theme: { type: String, required: true },
    duration: { type: String, required: true }, // e.g. "5 minutes"
    location: { type: String, required: true },

    screenplay: { type: String, default: "" },
    shotList: { type: [shotSchema], default: [] },
    storyboardPrompts: { type: [storyboardPromptSchema], default: [] },

    status: {
      type: String,
      enum: ["draft", "screenplay_ready", "shotlist_ready", "storyboard_ready", "complete"],
      default: "draft",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);
