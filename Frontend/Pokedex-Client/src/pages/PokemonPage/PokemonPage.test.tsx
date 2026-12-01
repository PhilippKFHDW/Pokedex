import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import PokemonPage from "./PokemonPage";
import { Provider } from "../../components/ui/provider";

vi.mock("./usePokemonPageViewModel", () => ({
  default: () => ({
    isLoading: false,
    header: "Nr. 25 / Pikachu",
    pokemon: {
      spriteUrl: "pikachu.png",
      description: "Mouse Pokémon",
      flavorText: "When several of these Pokémon gather, their electricity could build and cause lightning storms.",
    },
    abilities: <div>Static</div>,
    types: <div>Electric</div>,
    moves: <div>Thunderbolt</div>,
    formattedHeight: "0.4 m",
    iconButtonProps: {
      "aria-label": "battle",
      onClick: vi.fn(),
    },
  }),
}));

describe("PokemonPage", () => {
  it("renders pokemon information", () => {
    render(<Provider><PokemonPage /></Provider>);

    expect(
      screen.getByText("Nr. 25 / Pikachu")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Mouse Pokémon")
    ).toBeInTheDocument();

    expect(
      screen.getByText(/electricity could build/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText("Static")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Electric")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Thunderbolt")
    ).toBeInTheDocument();

    expect(
      screen.getByText("0.4 m")
    ).toBeInTheDocument();
  });
});