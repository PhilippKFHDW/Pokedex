# Pokedex
Ein Pokédex ist in der Pokémon-Welt ein Nachschlagewerk, das Informationen über alle bisher veröffentlichten Pokémon enthält. Im Rahmen dieses Projekts wird eine Web-App entwickelt, die diese Grundfunktion eines Pokédex bereitstellt.

Im Vergleich zu einem vollwertigen Pokédex ist der Funktionsumfang jedoch eingeschränkt, da dieser deutlich mehr Möglichkeiten bietet als die reine Darstellung von Informationen. Ziel der Anwendung ist es, Benutzern einen schnellen und einfachen Zugriff auf Informationen zu einem bestimmten Pokémon zu ermöglichen.

# Dokumentation
Dies ist die Dokumentation des Projekts. Sie besteht aus sieben Abschnitten: Motivation, Anforderungen, Tools/technische Mittel, Architektur, Qualitätssicherung, einer Dokumentation zur KI-Nutzung und einem Fazit und Ausblick Teil.

## Motivation
Das Projekt wurde durchgeführt, weil der Ersteller dieser Applikation schon immer einmal einen Pokédex umsetzen wollte. Zusätzlich bietet sich die Umsetzung für die Erbringung der Studienleistung an.

## Anforderungen
### Web-App 
- Die Applikation muss dem Benutzer die Möglichkeit geben, nach einem Pokémon zu suchen.

- Die Applikation muss dem Benutzer Informationen über ein Pokémon anzeigen.

- Die Applikation soll dem Benutzer die Möglichkeit bieten, mit den angezeigten Informationen eines Pokémon zu interagieren, um weitere Informationen zu einem bestimmten Aspekt anzuzeigen.

- Die Applikation kann dem Benutzer die Möglichkeit geben, mit einem KI-Agenten zu interagieren, um eine Kampfstrategie gegen ein Pokémon zu entwickeln.
### Backend 
- Das Backend muss mit einer Pokémon-Datenbankschnittstelle interagieren, um Informationen über Pokémon abzurufen.

- Das Backend muss die abgerufenen Informationen an die Web-App weitergeben können.

- Das Backend kann eine Schnittstelle zu einem KI-Agenten bereitstellen.

## Tools/Teschniche Mittel

### Entwicklungsumgebung
- Visualstudio Code (Frontend)
- Visualstudio 2026 Community (Backend)

### Web-App 
- Die Web-App wird in React mit der Skriptsprache TypeScript programmiert.

- Als React-Framework wird Vite verwendet.

- Als Komponentenbibliothek wird Chakra UI verwendet.

- Als Test-Framework wird Vitest verwendet.

- Für die Dokumentation der Backend-Schnittstelle wird OpenAPI verwendet.

- Als Laufzeitumgebung wird Node.js 24.18.0 verwendet.
### Backend 
- Das Backend wird mit ASP.NET entwickelt. Als Framework wird .NET 10 verwendet.

- Als API-Schnittstelle für die Pokémon-Datenbank wird die PokéAPI genutzt.

- Für die Dokumentation der Backend-Schnittstelle wird OpenAPI verwendet.

- Als Laufzeitumgebung wird .NET 10 verwendet.

### Versionierung 
- Das Versionsverwaltungssystem ist Git.

- Als Hosting-Service für das Git-Repository wird GitHub verwendet.

### Sonstige
- GPT-5
- Openapi CLI

## Architektur
Die Applikation besteht aus einem React-Frontend sowie einer .NET-API für den Zugriff auf die PokéAPI. Diese Komponenten sind in einer Client-Server-Architektur aufgebaut.

### Web-App

Die Web-App ist für die Anzeige der Daten und die Interaktion mit dem Benutzer verantwortlich.

#### Bibliotheken

- React

- TanStack React Query

    - Wird für das Abrufen, Caching und Verwalten von Daten aus dem Backend verwendet.

- React Router DOM

    - Wird für das Routing innerhalb der Anwendung sowie für die Übergabe von Daten zwischen verschiedenen Seiten verwendet.

- Chakra UI

    - Komponentenbibliothek für die Benutzeroberfläche.
#### Verwendete Entwurfsmuster
- MVVM (Model-View-ViewModel)
- Singleton
### Server

Der Server ist für die Abfrage von Pokémon-Daten über die PokéAPI sowie für die Kommunikation mit dem KI-Agenten zuständig. Die abgerufenen Daten werden auf Anfrage an den Client weitergegeben.

#### Bibliotheken

- ASP.NET

- OpenAI

    - Wird für die Kommunikation mit der künstlichen Intelligenz verwendet.

- PokeApiNet

    - Bibliothek für den Zugriff auf die PokéAPI.
#### Verwendete Entwurfsmuster
- MVC (Model-View-Controller)

## Qualitätsicherung
Die Qualität der Applikation wird durch Unit-Tests sichergestellt. Für das Frontend war zu Beginn des Projekts Jest vorgesehen, da der Ersteller dieser Applikation bereits Erfahrung mit diesem Test-Framework hatte. Allerdings stellte sich heraus, dass Vite Probleme bei der Zusammenarbeit mit Jest hat. Dies liegt daran, dass Jest für CommonJS entwickelt wurde, während Vite auf ES-Modulen basiert. Aus diesem Grund wurde letztendlich Vitest als Test-Framework verwendet.

Für die Automatisierung der Tests wurden die GitHub Actions von GitHub genutzt.

## KI-Nutzung
Für genauere Informationen zur KI-Nutzung schauen Sie bitte im AI Engineering Journal nach. Nachfolgend ist eine grobe Aufzählung der Bereiche, in denen künstliche Intelligenz eingesetzt wurde:

- CSS-Styling auf Basis der Überschreibungen von Chakra-UI-Komponenten
- Mathematische Berechnungen
- Programmierung der Chat-View-Komponenten
- Testerstellung und Testdefinition
- Unterstützung bei der Fehlerbehebung
- Generierung der OpenAPI-Spezifikation
- Rechtschreibung und Grammatik

## Fazit und Ausblick
In diesem Projekt wurde eine kleine Wissenssammlung über Pokémon in Form eines kleinen Pokédex umgesetzt.

Im Rahmen des Projekts konnten sowohl bestehende Kenntnisse erweitert als auch neue Kompetenzen erworben werden. Insbesondere wurden neue Erfahrungen im Einsatz von künstlicher Intelligenz in Softwareprojekten gesammelt.

Ein zukünftiger Ausbau des Projekts könnte in Richtung einer Erweiterung der Funktionen des Pokédex, einer Optimierung der API sowie einer Ausweitung des Test-Frameworks auf das Backend erfolgen.

# How To Use

Hier ist ein kurzer Überblick darüber, wie die Applikation gestartet werden kann.

1. Repository klonen.

2. In das Client-Verzeichnis wechseln.

    - npm install
    - npm run dev oder npm start

3. In das Backend-Verzeichnis Backend\PokemonAPI\src\Org.OpenAPITools wechseln.

- Einen User Secret mit dem API-Key für die künstliche Intelligenz hinzufügen:
    - dotnet user-secrets set "OpenAI:ApiKey" "APIKey"

Anschließend sollte die Applikation vollständig funktionsfähig sein.

