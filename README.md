# Pokedex
Ein Pokédex ist in der Pokémon-Welt ein Nachschlagewerk, das Informationen über alle bisher 
veröffentlichten Pokémon enthält. Im Rahmen dieses Projekts wird eine Web-App entwickelt, 
die diese Grundfunktion eines Pokédex bereitstellt. Im Vergleich zu einem vollwertigen Pokédex 
ist der Funktionsumfang jedoch eingeschränkt, da dieser deutlich mehr Möglichkeiten bietet als 
die reine Darstellung von Informationen. Ziel der Anwendung ist es Benutzern einen schnellen 
und einfachen Zugriff auf Informationen zu einem bestimmten Pokémon zu ermöglichen.

# Dokumentation
Dies ist die Dokumentation des Projektes. Sie besteht aus sieben Abschnitten: Motivation, Anforderungen, Tools/Teschniche Mittel, Architektur, Qualitätsicherung, eine Dokumentation zur KI-nutzung und ein Fazit.

## Motivation
Das Projekt wurde durchgeführt weil der ersteller dieser Applikation schon immer mal einen Pokédex umzusetzen. Zusätzlich bietet sich die Umsetzung für die Leistung im Studium an.

## Anforderungen
### Web-App 
- Die Applikation muss dem Benutzer die Möglichkeit geben, nach einem Pokémon zu 
suchen 
- Die Applikation muss dem Benutzer Informationen über ein Pokémon anzeigen. 
- Die Applikation soll dem Benutzer die Möglichkeit bieten mit den Angezeigten wissen von 
einem Pokémon zu interagieren um mehr wissen über einen bestimmten Aspekt 
anzuzeigen. 
- Die Applikation kann dem Benutzer die Möglichkeit geben mit einem KI-Agenten zu 
interagieren, um eine Kampfstratigie gegen ein Pokémon zu entwickeln. 
### Backend 
- Das Backend muss mit einer Pokémon Datenbank Schnittstelle interagieren, um 
Informationen über Pokémon abzurufen. 
- Das Backend muss die Abgerufenen Informationen an die Web-App weitergeben können. 
- Das Backend kann eine Schnittstelle zu einem KI-Agenten bereitstellen. 

## Tools/Teschniche Mittel

### Entwicklungsumgebung
- Visualstudio Code (Frontend)
- Visualstudio 2026 Community (Backend)

### Web-App 
- Die Web-App wird in React programmiert mit der Skript Sprache TypeScript.  
- Als React Framework wird Vite benutzt. 
- Als Komponenten Bibliothek wird Chakra UI benutzt. 
- Test-Framework ist Vitest.
- OpenAPI
- NodeJS 24.18.0 
### Backend 
- Das Backend wird mit ASP.Net erstellt. Version .Net 10. 
- Als API-Schnittstelle für die Pokémon Datenbank wird die PokéAPI benutzt.
- OpenAPI
- .Net 10

### Versionierung 
- Das Versionsverwaltungssystem ist Git 
- Host Service für Git-Repository ist GitHub.

### Sonstige
- GPT-5
- Openapi CLI

## Architektur
Die Applikation besteht  aus einem React Frontend, einer .Net API für den Zugriff auf die PokeAPI. Diese sind als Client-Server Architektur aufgebaut.

### Web-App
Die Web App ist für die Anzeigen der Daten und die Interaktion mit dem User Verantwortlich

#### Bibilotheken
- React
- Tanstack React Query
    - Benutzt für 
- React Router Dom
    - Benutzt für Routing innerhalb der App zu verschidenen Pages und übergabe von Daten zwichen Pages.
- Chakra UI
    - Komponenten Bibilothek

#### Benutzte Endwurfsmuster
- MVVM
- Singelton

### Server
Der Server ist für die Abfrage von Pokémon Daten von der PokéAPI und die Kommunikation mit dem KI-Agenten zuständig. Diese Daten werden an den Client weitergegeben auf Anfrage.

#### Bibilotheken
- ASP.NET
- OpenAI
    - Kommunikation mit der Künstlichen Inteligenz 
- PokeApiNet
    - Bibilothek für den Zugriff auf die PokéAPI.

#### Benutzte Endwurfsmuster
- MVC


## Qualitätsicherung
Die Qualität der Applikation wird gesichert durch Unit tests. Für das Frontend war zum Anfang des Projektes Jest vorgesehen, einfach aus dem Grund weil der ersteller dieser Applikation erfahrung in dem Test Framework hat. Allerdings stellte sich herraus, dass Vite probleme hat mit Jest zusammen zu arbeiten. Dies liegt daran, das Jest für CommonJS entwickelt wurde und Vite auf ES Moduls. Weshalb am Ende Vitest als Testframework benutzt wurde.

Für die Automatisierung der Tests wurden die Github Actions von Github genutz.

## KI-Nutzung
Für genauere Informationen für die KI-Nutzung schauen Sie bitte in AI Engineering Journal nach. Hier ist eine grobe Aufzählung, wo Künstliche Inteligenz benutzt wurde.

- CSS Styling basierend auf den überladungen der Chakra Ui Komponenten.
- Mathematische berechnungen..
- Programmierung der Chatview Komponenten
- Test erstellung und Definierung.
- Hilfe bei Fehlerbehebungen.
- Generierung der OpenAPI specifikation.

## Fazit und Ausblick
In dem Projekt wurde eine kleine Wissenssammlung über Pokémon als eine kleiner Pokédex umgesetzt. 

In dem Projekt wurden verschiedenes wissen ausgebaut als auch neues hinzugefügt. Es wurden neue Kenntnisse in der Benutzung von KI in Projekten gewonnen.

Ein zukünftiger Ausbau des Projekts könnte in richtung erweiterung der Funktionen des Pokédex, die Optimisierung der API und die erweiterung des Test Frameworks auf das Backend.

# How To Use

Hier ist ein kleiner Überblick wie die Applikation zu starten ist.

- Clone Repository
- Wechsel zu dem Clientverzeichnis
    - npm install
    - npm run dev / start
- Wechsel zu dem Backendverzeichnis *Backend\PokemonAPI\src\Org.OpenAPITools*
    - Füge einen Client Secret hinzu mit dem API Key für die Künstliche Intelligenz
        - dotnet user-secrets set "OpenAI:ApiKey" "APIKey"

Jetzt sollte die applikation vollständig funktionieren.

