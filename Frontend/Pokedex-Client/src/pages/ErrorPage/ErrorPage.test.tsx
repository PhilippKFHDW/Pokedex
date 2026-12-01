import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Provider } from "../../components/ui/provider";
import ErrorPage from "./ErrorPage";

vi.mock("./useErrorPageViewModel", () => ({
  default: () => ({
    message: "404 Pokémon Not Found",
    button: <button>Return</button>,
  }),
}));

describe("ErrorPage", () => {
  it("renders error message", () => {
    render(
      <Provider>
        <ErrorPage />
      </Provider>
    );

    expect(
      screen.getByText("404 Pokémon Not Found")
    ).toBeInTheDocument();
  });

  it("renders return button", () => {
    render(
      <Provider>
        <ErrorPage />
      </Provider>
    );

    expect(
      screen.getByRole("button", { name: "Return" })
    ).toBeInTheDocument();
  });
});