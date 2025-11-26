import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema({
  projectName: {
    type: String,
    allowNull: false,
    required: true,
  },
  addedBy: {
    type: mongoose.Schema.Types.ObjectId,
    allowNull: false,
    required: true,
    ref: "User",
  },
  active: {
    type: Boolean,
    allowNull: false,
    required: true,
  },
});

const Project = mongoose.model("Project", ProjectSchema);

export default Project;
