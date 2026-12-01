import { useState } from "react";

const initialProjects = [
  {
    id: 1,
    title: "Project 1",
    description: "Description of the project"
  },
  {
    id: 2,
    title: "Project 2",
    description: "Description of the project"
  },
  {
    id: 3,
    title: "Project 3",
    description: "Description of the project"
  }
];

function useProjects() {
  const [projects, setProjects] = useState(initialProjects);

  function addProject(newProject) {
    setProjects((currentProjects) => [
      ...currentProjects,
      newProject
    ]);
  }

  return {
    projects,
    addProject
  };
}

export default useProjects;