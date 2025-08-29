import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

const LIST_WRAPPER = "listWrapper";
const TODOS_LIST = "todos-list";
const TODO_INPUT = "todo-input";
const SINGLE_TODO = /single-todo/;
const CHECKBOX_TODO = /checkbox-todo-/;
const BUTTON_ADD_TODO = "button-add-todo";
const CLEAR_BUTTON = "clear-button";

describe("TodoApp", () => {
  test("Renders the application", () => {
    render(<App />);
    expect(screen.getByText("todos")).toBeInTheDocument();
    expect(screen.getByTestId(LIST_WRAPPER)).toBeInTheDocument();
  });

  test("Todos list is initially empty", () => {
    render(<App />);

    const todosList = screen.getByTestId(TODOS_LIST);

    expect(todosList.childNodes.length).toBe(0);
  });

  test("Add a single todo", async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByTestId(TODO_INPUT);
    const addButton = screen.getByTestId(BUTTON_ADD_TODO);

    await user.type(input, "Join Mindbox internship");
    await user.click(addButton);

    const todosList = screen.getByTestId(TODOS_LIST);
    expect(todosList).toBeInTheDocument();
    expect(screen.getByText("Join Mindbox internship")).toBeInTheDocument();

    expect(todosList.childNodes.length).toBeGreaterThan(0);
  });

  test("Add multiple todos", async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByTestId(TODO_INPUT);
    const addButton = screen.getByTestId(BUTTON_ADD_TODO);

    await user.type(input, "Read several books");
    await user.click(addButton);

    await user.type(input, "Study hard");
    await user.click(addButton);

    expect(screen.getAllByTestId(SINGLE_TODO)).toHaveLength(2);
    expect(screen.getByText("Read several books")).toBeInTheDocument();
    expect(screen.getByText("Study hard")).toBeInTheDocument();
  });

  test("Toggle a single todo", async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByTestId(TODO_INPUT);
    const addButton = screen.getByTestId(BUTTON_ADD_TODO);

    await user.type(input, "Random text");
    await user.click(addButton);

    const checkbox = screen.getByTestId(CHECKBOX_TODO);

    expect(checkbox).not.toHaveClass("checked");

    await user.click(checkbox);
    expect(checkbox).toHaveClass("checked");

    // Return checkbox to initial state
    await user.click(checkbox);
    expect(checkbox).not.toHaveClass("checked");
  });

  test("Clear completed todos", async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByTestId(TODO_INPUT);
    const addButton = screen.getByTestId(BUTTON_ADD_TODO);
    const clearButton = screen.getByTestId(CLEAR_BUTTON);

    await user.type(input, "Random text");
    await user.click(addButton);

    const checkbox = screen.getByTestId(CHECKBOX_TODO);
    expect(checkbox).not.toHaveClass("checked");

    await user.click(checkbox);
    expect(checkbox).toHaveClass("checked");

    await user.click(clearButton);

    const todosList = screen.getByTestId(TODOS_LIST);
    expect(todosList.childNodes.length).toBe(0);
  });
});
