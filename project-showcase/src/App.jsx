import { useState } from "react";

import Header from "./components/Header";
import AddProjectForm from "./components/AddProjectForm";
import SearchBar from "./components/SearchBar";
import ProjectList from "./components/ProjectList";

import useProjects from "./hooks/useProjects";

function App() {
  const { projects, addProject } = useProjects();

  const [searchTerm, setSearchTerm] = useState("");

  // Filter projects based on the search input
  const filteredProjects = projects.filter((project) => {
    const search = searchTerm.toLowerCase();

    return (
      project.title.toLowerCase().includes(search) ||
      project.description.toLowerCase().includes(search)
    );
  });

  return (
    <div className="app-container">

      {/* Application Header */}
      <Header />

      <main className="main-content">

        {/* Add Project Form */}
        <AddProjectForm onAddProject={addProject} />

        {/* Search and Project List */}
        <section className="projects-section">

          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />

          <ProjectList projects={filteredProjects} />

        </section>

      </main>
    </div>
  );
}

export default App;