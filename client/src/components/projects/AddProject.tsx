import React, { useState } from "react";
import { Input } from "../ui/input";
import api from "@/services/api";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";

const AddProject = () => {
  const [projectName, setProjectName] = useState("");

  const handleAddProject = async () => {
    const response = await api.post("/projects/add", {
      projectName,
    });
  };

  return (
    <div className="w-1/2">
      <div className="flex gap-x-3">
        <Input
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
        />
        <Button onClick={handleAddProject}>
          <Plus />
        </Button>
      </div>
    </div>
  );
};

export default AddProject;
