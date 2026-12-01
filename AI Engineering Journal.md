# AI Engineering Journal
Dokumentation und Reflexion über den Einsatz von Künstlicher Intelligenz.

## Übersicht
Eine kurze Übersicht über das verwendete KI-Modell.

- Model: GPT-5  
- Betreiber: Microsoft Copilot

## AI Nutzung
Übersicht darüber, wann und wie die KI verwendet wurde.

- CSS-Styling auf Basis der Überschreibungen von Chakra-UI-Komponenten
- Mathematische Berechnungen
- Programmierung der Chat-View-Komponenten
- Testerstellung und Testdefinition
- Unterstützung bei der Fehlerbehebung
- Generierung der OpenAPI-Spezifikation
- Rechtschreibung und Grammatik

## Fallbeispiele
Interaktion mit der KI anhand von drei verschiedenen Fallbeispielen.

### Fallbeispiel 1: Styling

#### Ausgangssituation

In verschiedenen Abschnitten war sich der Ersteller dieser Applikation nicht sicher, wie genau das Styling umgesetzt werden sollte, um das gewünschte Ergebnis zu erzielen.

#### Einsatz der KI

Erstellung eines Box-Shadows.

**Prompt:**

Ich möchte meiner Flexbox einen Schatten an der Unterseite hinzufügen. Wie setze ich das mit TypeScript und Chakra UI um?

#### Ergebnis
``` Typescript
<Flex
  boxShadow="0px 4px 6px rgba(0, 0, 0, 0.1)"
>
  {/* Inhalt */}
</Flex>
```

#### Reflexion
Die Künstliche Intelligenz konnte das Styling relativ einfach umsetzen. Bei komplexeren Styling-Aufgaben hatte sie allerdings Schwierigkeiten, diese direkt korrekt zu erstellen. Dies kann einerseits an der Ungenauigkeit der eingegebenen Prompts liegen, andererseits aber auch am fehlenden Kontext.

Der Ersteller dieser Applikation hat häufiger festgestellt, dass die KI im Laufe der Umsetzung verschiedener Styling-Aufgaben den Kontext verlor und nicht mehr berücksichtigte, dass es sich bei den verwendeten Komponenten im Projekt um Chakra-UI-Komponenten handelt.

### Fallbeispiel 2: Mathematische Erstellung des Pokédex-Schriftzugs
#### Ausgangssituation
Der Schriftzug des Pokémon-Logos ist leicht gebogen dargestellt. Dieser Effekt sollte auch für den Pokédex-Schriftzug umgesetzt werden.

#### Einsatz der KI
Erstellung einer Biegung des Pokédex-Schriftzugs auf Basis einer Parabel.

**Prompt:**

Mach es so, dass die Schriftzeichen von „PoKéDex“ wie eine Parabel nach oben verschoben werden.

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

#### Reflexion
Der von der KI generierte Code erfüllte genau die Erwartungen des Erstellers dieser Applikation. Anschließend wurde der Code noch geringfügig an die Gegebenheiten der Applikation angepasst.

### Fallbeispiel 3: Generierung von Tests

#### Ausgangssituation
Das Erstellen von Tests ist eine geeignete Aufgabe für eine KI. Der Aufbau ist häufig ähnlich und die Erstellung wiederholt sich in vielen Fällen.

#### Einsatz der KI
Verwendung der KI zur Erstellung eines Komponententests.

**Prompt:**

Erstelle mir für die folgende Komponente einen Komponententest. Umschließe die Komponente mit einem `<Provider>`-Tag, da sie den Chakra-Provider benötigt.

**Datei:** ChatView.tsx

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

#### Reflexion
Das Erstellen der Tests hat sehr gut funktioniert, sobald alle Einrichtungsschritte abgeschlossen waren. Allerdings hat sich gezeigt, dass der fehlende Zugriff auf das Projekt an verschiedenen Stellen Probleme verursacht hat.

So konnte die KI beispielsweise in diesem Fall nicht berücksichtigen, dass die Variable `author` in der Message-Klasse den Wert `assistant` nicht zulässt.

## Reflexion
Zum Schluss folgt eine Gesamtreflexion mit einer Gegenüberstellung der Vor- und Nachteile.

| Pro | Kontra |
|------|--------|
| Schnelleres Programmieren | Führt zu Frustration |
| Übernahme von Routineprogrammierung | Verlust des Überblicks über das Programm |
| Gute Unterstützung bei der Fehlerbehebung | Verschlechterte Lernerfahrung |
| | Fehleranfälligkeit, wenn der Kontext des Projekts fehlt |

Die KI hat sowohl Vor- als auch Nachteile. Sie hat beim Programmierer der Applikation in vielen Punkten für Frustration gesorgt, da sie nie den vollständigen Kontext des gesamten Projekts hatte und deshalb häufig eigene Annahmen treffen musste.

Für zukünftige Projekte kann es sinnvoll sein, einen Weg zu finden, der KI Zugriff auf das gesamte Projekt zu ermöglichen. Dies sollte allerdings eher im beruflichen Kontext als im Lehrkontext geschehen.