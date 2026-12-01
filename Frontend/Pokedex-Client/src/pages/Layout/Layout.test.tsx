/* eslint-disable @typescript-eslint/no-explicit-any */
// Layout.test.tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import Layout from "./Layout";
import { Provider } from "../../components/ui/provider";

vi.mock("./useLayoutViewModel", () => ({
  default: () => ({
    navbarprops: {
      title: "Test Navbar",
    },
  }),
}));

vi.mock("../../components/Navbar", () => ({
  default: (props: any) => (
    <div data-testid="navbar">
      Navbar
      {JSON.stringify(props)}
    </div>
  ),
}));

vi.mock("../../components/ChatProvider/ChatProvider", () => ({
  ChatProvider: ({ children }: any) => (
    <div data-testid="chat-provider">{children}</div>
  ),
}));

vi.mock("../../components/ui/toaster", () => ({
  Toaster: () => <div data-testid="toaster">Toaster</div>,
}));

vi.mock("react-router-dom", () => ({
  Outlet: () => <div data-testid="outlet">Outlet Content</div>,
}));

describe("Layout", () => {
  it("renders all child components", () => {
    render(<Provider><Layout /></Provider>);

    expect(screen.getByTestId("navbar")).toBeInTheDocument();
    expect(screen.getByTestId("chat-provider")).toBeInTheDocument();
    expect(screen.getByTestId("outlet")).toBeInTheDocument();
    expect(screen.getByTestId("toaster")).toBeInTheDocument();
  });

  it("passes navbar props to Navbar", () => {
    render(<Provider><Layout /></Provider>);

    expect(screen.getByTestId("navbar")).toHaveTextContent(
      '"title":"Test Navbar"'
    );
  });
});