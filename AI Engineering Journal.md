# AI Engineering Journal
Dokumentation und Reflextion über den Einsatz von Künstlicher Inteligenz

## Übersicht
Eine kurze übersicht über das benutzte KI Model.

- Model: GPT-5
- Betreiber: Microsoft Copilot

## AI Nutzung
Übersicht über wann und wie die KI verwendet wurde.

- CSS Styling basierend auf den überladungen der Chakra Ui Komponenten.
- Mathematische berechnungen..
- Programmierung der Chatview Komponenten
- Test erstellung und Definierung.
- Hilfe bei Fehlerbehebungen.
- Generierung der OpenAPI specifikation.
## Fallbeispiele
Interaktion mit der KI an drei verschiedenen Fallbeispielen.

### Fallbeispiel 1: Styling
#### Ausgangssituation
In verschiedenen Abschnitten war der Ersteller dieser Applikation sich nicht sicher, wie genau das Styling gemacht werden soll, damit das gewünchte ergebnis entsteht. 
#### Einsatz der KI
Erstellen eines Box shadows

Prompt:
Ich möchte meiner flex einen schatten unten geben typescript chakra ui

#### Ergebnis
``` Typescript
<Flex
  boxShadow="0px 4px 6px rgba(0, 0, 0, 0.1)"
>
  {/* Inhalt */}
</Flex>
```

#### Reflextion
Die Künstliche Inteligenz konnte den Style recht einfach umsetzen. Bei komplexeren Styling hatte sie allerdings probleme diese sofort richtig zu erstellen. Dies kann einerseits an der Ungenauheit der eingegebenen Prompts liegen, einerseits kann es auch an dem Kontext selbst. Der Ersteller dieser Applikation hat öffters gemerkt, dass die KI im laufe des Erstellen der verschiedenen Stylings den Kontext verlor, dass es sich in dem Projekt um Chakra Ui Komponenten handelt.

### Fallbeispiel 2: Mathematische erstellung des Pokédex Schriftführung.
#### Ausgangssituation
Das Schriftzeichen zug des Pokémon Logos wird leicht gebogen dargestellt. Für den Pokédex Schriftzug sollte dies auch umgesetzt werden.

#### Einsatz der KI
Erstellen des Pokémon schriftzugs basierent auf einer Parabel. 

Prompt:
Mach es so, dass die Schriftzeichen von PoKéDex wie eine Parabel nach oben verschoben werden.

#### Ergebnis
```Typescript
import { Flex, Text } from "@chakra-ui/react";

const letters = ["P", "o", "K", "é", "D", "e", "x"];

export default function Logo() {
  const middle = (letters.length - 1) / 2;

  return (
    <Flex align="center" gap={1}>
      {letters.map((letter, index) => {
        const x = index - middle;
        const y = Math.pow(x, 2) * 5;

        return (
          <Text
            key={index}
            fontSize="32px"
            fontWeight="bold"
            transform={`translateY(${y}px)`}
          >
            {letter}
          </Text>
        );
      })}
    </Flex>
  );
}
```

#### Reflextion
Der code den die KI generierte hat, hat genau das gemacht was der Ersteller dieser Applikation erwartet hat. Sie wurde anschließend noch ein wenig an die gegebenheiten der Applikation angepasst.

### Fallbeispiel 3: Generierung von Tests

#### Ausgangsituation
Das Erstellen von Tests ist ein geignete Aufgabe für eine KI. Der Aufbau ist immer ähnlich und die erstellung repedetiv.

#### Einsatz der KI
Benutzung der KI für das erstellen von einem Komponent Test.

Prompt:
Für die Folgende Componente erstelle mir einen Komponent test. Wrap die Komponente in einen < Provider > Tag, da die den Chakra Provider benötigt.

ChatView.tsx

#### Ergebnis
```Typescript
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
      author: "assistant",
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
      author: "assistant",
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
      author: "assistant",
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
      author: "assistant",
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
```

#### Reflextion
Das erstellen der Tests hat sehr gut funktioniert, nachdem die ganzen einrichtungs Aufgaben fertig wahren. Was sich allerdings gezeigt hat ist, dass das Fehlen des Zugriffs auf das Projekt in verschiedenen stellen Probleme verursacht hat. So hat die KI wie in diesem Fall nicht beachten können, dass die author variabel in der Message klasse keinen assistant erlaubt. 

## Reflextion
Zum schluss gibt es eine gesammt reflextion mit einer gegenüberstellung von Pro und Kontra.

| Pro | Kontra |
|------|--------|
|   Schnellleres Programmieren   |   Führt zu frustration   |
|   Abnehmen von routine Programmierung   |    Verlust des Überbicks über das Programm    |
|   Gut für fehlerbehebugn   |    Verschlechtetere Lernerfahrung    |
|      |    Fehleranfellig, wenn der Kontext des Projekts nicht vorhanden.    |


Die KI ist sowohl gut als auch schlecht. Den Programmierer der Applikation hat sie in vielen punkten frustrierert, weil die KI nie den Kontext führ das gesammte Projekt hatte und deshalb immer anahmen treffen musste.

Für zukünftige Projekte wird es sinn machen einen Weg zu finden, dass die KI zugriff auf das Projekt hat. Dies sollte aber eher im Beruflichen Kontext und nicht im Lehr Kontext passieren. 