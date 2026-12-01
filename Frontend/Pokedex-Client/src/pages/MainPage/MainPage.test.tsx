import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import MainPage from "./MainPage";
import { Provider } from "../../components/ui/provider";

const mockSearchMethod = vi.fn();

vi.mock("./useMainPageViewModel", () => ({
  default: () => ({
    heading: [
      <span key="1">P</span>,
      <span key="2">o</span>,
      <span key="3">K</span>,
      <span key="4">é</span>,
      <span key="5">d</span>,
      <span key="6">E</span>,
      <span key="7">x</span>,
    ],
    searchMethod: mockSearchMethod,
  }),
}));

vi.mock("../../components/Search", () => ({
  default: ({ submit }: { submit: () => void }) => (
    <button onClick={submit}>Search</button>
  ),
}));

describe("MainPage", () => {
  it("renders heading letters", () => {
    render(<Provider><MainPage /></Provider> );

    expect(screen.getByText("P")).toBeInTheDocument();
    expect(screen.getByText("o")).toBeInTheDocument();
    expect(screen.getByText("K")).toBeInTheDocument();
    expect(screen.getByText("é")).toBeInTheDocument();
    expect(screen.getByText("d")).toBeInTheDocument();
    expect(screen.getByText("E")).toBeInTheDocument();
    expect(screen.getByText("x")).toBeInTheDocument();
  });

  it("passes submit handler to Search", () => {
    render(<Provider><MainPage /></Provider>);

    screen.getByRole("button", {
      name: "Search",
    }).click();

    expect(mockSearchMethod).toHaveBeenCalledOnce();
  });
});
