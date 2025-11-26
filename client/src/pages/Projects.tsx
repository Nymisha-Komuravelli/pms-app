import React, { useEffect, useState } from "react";
import api from "@/services/api";
import AddProject from "@/components/projects/AddProject";
import ProjectList from "@/components/projects/ProjectList";

const Projects = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    getAllProjects();
  }, []);

  const getAllProjects = async () => {
    try {
      const response: any = await api.get("http://localhost:3001/api/projects");
      setProjects(response);
    } catch (err: any) {
      console.log(err.response.data.message);
    }
  };

  return (
    <div className="flex flex-col items-center p-10 w-full h-full">
      <AddProject />
      <ProjectList data={projects} />
    </div>
  );
};

export default Projects;
