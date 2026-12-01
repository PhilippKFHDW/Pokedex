/* eslint-disable @typescript-eslint/no-explicit-any */
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { Provider } from "../../components/ui/provider";
import { ChatView } from "./ChatView";
import APIService from "../../services/api-Service";
import { vi, describe, it, expect, beforeEach } from "vitest";
import type { Message } from "../../api";
import type { AxiosResponse } from "axios";

vi.mock("../../services/api-Service", () => ({
  default: {
    instance: {
      chatApi: {
        chat: vi.fn(),
      },
    },
  },
}));

const createAxiosResponse = (
  data: Message
): AxiosResponse<Message> => ({
  data,
  status: 200,
  statusText: "OK",
  headers: {},
  config: {} as any,
});

const renderComponent = (context?: string) =>
  render(
    <Provider>
      <ChatView
        config={{
          context: context ?? "",
        }}
      />
    </Provider>,
  );

describe("ChatView", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders input field", () => {
    renderComponent();

    expect(
      screen.getByPlaceholderText("Write message...")
    ).toBeInTheDocument();
  });

  it("updates input value", () => {
    renderComponent();

    const input = screen.getByPlaceholderText("Write message...");

    fireEvent.change(input, {
      target: {
        value: "Test message",
      },
    });

    expect(input).toHaveValue("Test message");
  });

  it("sends initial context on render", async () => {
    const response: Message = {
      timestamp: "2026-12-01T12:00:00.000Z",
      message: "Assistant response",
      author: "user",
    };

    const chatMock = vi.mocked(APIService.instance.chatApi.chat);

    chatMock.mockResolvedValue(
      createAxiosResponse(response)
    );

    renderComponent("Initial Context");

    await waitFor(() => {
      expect(chatMock).toHaveBeenCalledTimes(1);
    });

    expect(chatMock).toHaveBeenCalledWith(
      expect.objectContaining({
        author: "user",
        message: "Initial Context",
      })
    );

    expect(
      await screen.findByText("Assistant response")
    ).toBeInTheDocument();
  });

  it("sends message when send button is clicked", async () => {
    const response: Message = {
      timestamp: "2026-12-01T12:00:00.000Z",
      message: "Bot response",
      author: "user",
    };

    const chatMock = vi.mocked(APIService.instance.chatApi.chat);

    chatMock.mockResolvedValue(
      createAxiosResponse(response)
    );

    renderComponent();

    const input = screen.getByPlaceholderText("Write message...");
    const sendButton = screen.getByLabelText("Send Message");

    fireEvent.change(input, {
      target: {
        value: "Hello Bot",
      },
    });

    fireEvent.click(sendButton);

    await waitFor(() => {
      expect(chatMock).toHaveBeenCalledTimes(1);
    });

    expect(chatMock).toHaveBeenCalledWith(
      expect.objectContaining({
        author: "user",
        message: "Hello Bot",
      })
    );

    expect(
      await screen.findByText("Bot response")
    ).toBeInTheDocument();
  });

  it("sends message when enter key is pressed", async () => {
    const response: Message = {
      timestamp: "2026-12-01T12:00:00.000Z",
      message: "Enter response",
      author: "user",
    };

    const chatMock = vi.mocked(APIService.instance.chatApi.chat);

    chatMock.mockResolvedValue(
      createAxiosResponse(response)
    );

    renderComponent();

    const input = screen.getByPlaceholderText("Write message...");

    fireEvent.change(input, {
      target: {
        value: "Enter Message",
      },
    });

    fireEvent.keyDown(input, {
      key: "Enter",
      code: "Enter",
    });

    await waitFor(() => {
      expect(chatMock).toHaveBeenCalledTimes(1);
    });

    expect(
      await screen.findByText("Enter response")
    ).toBeInTheDocument();
  });

  it("does not send empty message", () => {
    const chatMock = vi.mocked(APIService.instance.chatApi.chat);

    renderComponent();

    fireEvent.click(
      screen.getByLabelText("Send Message")
    );

    expect(chatMock).not.toHaveBeenCalled();
  });

  it("renders returned messages", async () => {
    const response: Message = {
      timestamp: "2026-12-01T12:00:00.000Z",
      message: "Rendered Message",
      author: "user",
    };

    const chatMock = vi.mocked(APIService.instance.chatApi.chat);

    chatMock.mockResolvedValue(
      createAxiosResponse(response)
    );

    renderComponent("Start Message");

    expect(
      await screen.findByText("Rendered Message")
    ).toBeInTheDocument();
  });
});