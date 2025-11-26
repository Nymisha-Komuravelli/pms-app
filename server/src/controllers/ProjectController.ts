import { Request, Response } from "express";
import Project from "../models/Project";

const addProject = async (req: any, res: Response) => {
  const { projectName, addedBy, active } = req.body;
  if (!projectName) {
    return res.status(400).json({ message: "Project Name is required" });
  }
  console.log(req.user._id);

  const project = await Project.create({
    projectName,
    addedBy: req.user._id,
    active: true,
  });

  return res
    .status(200)
    .json({ message: "Project Added Succesfully", project });
};
const getAllProjects = async (req: any, res: Response) => {
  const projects = await Project.find();

  return res.status(200).json(projects);
};

export { addProject, getAllProjects };
