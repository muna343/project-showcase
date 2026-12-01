import { useState } from "react";

function AddProjectForm({ onAddProject }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim() || !description.trim()) {
      return;
    }

    const newProject = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim()
    };

    onAddProject(newProject);

    // Clear the form after submission
    setTitle("");
    setDescription("");
  }

  return (
    <section className="add-project-section">
      <h2>Add Project</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title</label>

          <input
            type="text"
            id="title"
            placeholder="Enter project title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>

          <textarea
            id="description"
            placeholder="Enter project description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            required
          />
        </div>

        <button type="submit">Add</button>
      </form>
    </section>
  );
}

export default AddProjectForm;