import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";

// Mock your initial data so tests are deterministic
jest.mock("../projects-data", () => ({
  __esModule: true,
  default: [
    { id: 1, title: "Project 1", description: "Description of the project" },
    { id: 2, title: "Project 2", description: "Description of the project" },
    { id: 3, title: "Project 3", description: "Description of the project" },
  ],
}));

import App from "./App";

describe("Personal Project Showcase App", () => {
  test("Landing page displays a list of projects", () => {
    render(<App />);

    // App title/header centered per mock-up
    expect(
      screen.getByRole("heading", { name: /personal project showcase app/i })
    ).toBeInTheDocument();

    // 3 initial projects are rendered as articles
    const items = screen.getAllByRole("article");
    expect(items).toHaveLength(3);

    // Titles present
    expect(screen.getByRole("heading", { name: /project 1/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /project 2/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /project 3/i })).toBeInTheDocument();
  });

  test("Form adds a new project dynamically (top of list)", async () => {
    render(<App />);
    const user = userEvent.setup();

    await user.type(screen.getByLabelText(/title/i), "My New App");
    await user.type(screen.getByLabelText(/description/i), "Cool things");
    await user.click(screen.getByRole("button", { name: /add/i }));

    // New project appears
    const newHeading = await screen.findByRole("heading", { name: /my new app/i });
    expect(newHeading).toBeInTheDocument();

    // Count increases to 4
    const items = screen.getAllByRole("article");
    expect(items).toHaveLength(4);

    // Newest item is first (depends on your push/prepend logic)
    expect(within(items[0]).getByRole("heading", { name: /my new app/i })).toBeInTheDocument();
  });

  test("Search filters projects by title (case-insensitive)", async () => {
    render(<App />);
    const user = userEvent.setup();

    const search = screen.getByPlaceholderText(/search projects/i);
    await user.type(search, "project 2");

    const visible = screen.getAllByRole("article");
    expect(visible).toHaveLength(1);
    expect(screen.getByRole("heading", { name: /project 2/i })).toBeInTheDocument();

    await user.clear(search);
    expect(screen.getAllByRole("article")).toHaveLength(3);
  });

  test("Responsive structure inspired by the mock-up exists", () => {
    render(<App />);

    // Panels used for the form and the list
    const panels = document.querySelectorAll(".panel");
    expect(panels.length).toBeGreaterThanOrEqual(2);

    // Form panel content
    expect(screen.getByRole("heading", { name: /add project/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/title/i)).toHaveClass("input");
    expect(screen.getByLabelText(/description/i)).toHaveClass("textarea");

    // List panel header with search
    expect(document.querySelector(".list-header")).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/search projects/i)).toHaveClass("search");

    // List rows carry expected structure (thumb + meta)
    const firstItem = screen.getAllByRole("article")[0];
    expect(within(firstItem).getByText(/×/)).toBeInTheDocument(); // placeholder thumb
    expect(within(firstItem).getByRole("heading")).toBeInTheDocument();
  });
});
