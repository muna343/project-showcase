
import { render, screen, fireEvent } from "@testing-library/react";
import App from "../App";

describe("Personal Project Showcase App", () => {
  test("renders the application heading", () => {
    render(<App />);

    expect(
      screen.getByText("Personal Project Showcase App")
    ).toBeInTheDocument();
  });

  test("displays the initial projects", () => {
    render(<App />);

    expect(screen.getByText("Project 1")).toBeInTheDocument();
    expect(screen.getByText("Project 2")).toBeInTheDocument();
    expect(screen.getByText("Project 3")).toBeInTheDocument();
  });

  test("allows users to add a new project", () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText("Title"), {
      target: { value: "E-Commerce Website" }
    });

    fireEvent.change(screen.getByLabelText("Description"), {
      target: { value: "A responsive shopping application." }
    });

    fireEvent.click(screen.getByRole("button", { name: "Add" }));

    expect(screen.getByText("E-Commerce Website")).toBeInTheDocument();
  });

  test("searches projects by title", () => {
    render(<App />);

    fireEvent.change(
      screen.getByRole("textbox", { name: "Search Projects" }),
      { target: { value: "Project 1" } }
    );

    expect(screen.getByText("Project 1")).toBeInTheDocument();
    expect(screen.queryByText("Project 2")).not.toBeInTheDocument();
  });

  test("searches projects by description", () => {
    render(<App />);

    fireEvent.change(
      screen.getByRole("textbox", { name: "Search Projects" }),
      { target: { value: "Description" } }
    );

    expect(screen.getByText("Project 1")).toBeInTheDocument();
  });

  test("displays a message when no projects match", () => {
    render(<App />);

    fireEvent.change(
      screen.getByRole("textbox", { name: "Search Projects" }),
      { target: { value: "Photography" } }
    );

    expect(screen.getByText("No projects found.")).toBeInTheDocument();
  });

  test("clears the form after adding a project", () => {
    render(<App />);

    const title = screen.getByLabelText("Title");
    const description = screen.getByLabelText("Description");

    fireEvent.change(title, {
      target: { value: "Test Project" }
    });

    fireEvent.change(description, {
      target: { value: "Testing form reset." }
    });

    fireEvent.click(screen.getByRole("button", { name: "Add" }));

    expect(title).toHaveValue("");
    expect(description).toHaveValue("");
  });
});
