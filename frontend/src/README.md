# Spotify AI DJ Engine

An AI-powered collaborative DJ platform built with React.js, Java Spring Boot, and MySQL. The application provides a shared music experience with real-time collaboration, mood-based recommendations, and intelligent DJ features.

## Project Overview

Spotify AI DJ Engine is designed to create an interactive music environment where multiple participants can listen together, communicate through live chat, vote in music battles, and receive personalized song recommendations.

## Features

- **Music Library:** Browse 24 songs with search, mood filters, and energy-level filters.
- **Music Player:** Play, pause, skip to the next song, and return to the previous song.
- **Live Queue:** Add and remove songs from a shared queue.
- **Recently Played:** View recently played songs for the current browser session.
- **AI DJ Recommendations:** Receive song recommendations based on energy levels, listening history, and chat sentiment.
- **Sentiment Analysis:** Analyze chat messages to identify moods such as happy, sad, energetic, and neutral.
- **Real-Time Chat:** Communicate with other participants using WebSocket technology.
- **Participant Identification:** Display different participant names in collaborative chat.
- **Soundclash Voting:** Vote for songs and view live voting results.
- **Real-Time Synchronization:** Synchronize playback, queue updates, chat messages, and voting across browser tabs.
- **Auto DJ:** Automatically move to the next song in the queue.

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3

### Backend
- Java
- Spring Boot
- REST APIs
- WebSocket
- STOMP
- SockJS

### Database
- MySQL

### Development Tools
- Visual Studio Code
- MySQL Workbench
- Node.js and npm
- Maven
- Git and GitHub

## Project Structure

```text
Spotify-AI-DJ/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── src/
│   ├── pom.xml
│   └── mvnw.cmd
│
└── README.md
```

## Local Setup Instructions

### 1. Clone or Download the Project

Download the project folder to your computer.

### 2. Configure the Database

1. Open MySQL Workbench.
2. Create the database:

```sql
CREATE DATABASE spotify_ai_dj;
```

3. Configure the MySQL username, password, and database connection in the backend's `application.properties` file.
4. Ensure the required song records are available in the database.

### 3. Run the Backend

Open a terminal in the `backend` folder and run:

``$env:JAVA_HOME="C:\Program Files\Eclipse Adoptium\jdk-25.0.4.101-hotspot"
$env:Path="$env:JAVA_HOME\bin;$env:Path"
.\mvnw.cmd spring-boot:run
```

The backend runs at:

`http://localhost:8081`

### 4. Run the Frontend

Open another terminal in the `frontend` folder and run:

```powershell
npm.cmd install
npm.cmd run dev
```

Open the frontend in your browser:

`http://localhost:5173`

## Important API and WebSocket Endpoints

| Purpose | Endpoint |
|---|---|
| Retrieve songs | `/api/songs` |
| WebSocket connection | `/ws` |
| Chat message destination | `/app/chat` |
| Chat message topic | `/topic/messages` |
| Voting updates topic | `/topic/votes` |
| Reset voting round | `POST /api/votes/reset` |

## Testing

The application was tested locally across multiple browser tabs for:

- Music library loading, search, and filters.
- Music playback and queue operations.
- AI DJ recommendations and sentiment-based changes.
- Real-time chat and participant identification.
- Soundclash voting and voting reset.
- Synchronization of playback, queue, chat, and voting.

## Demo Audio Note

The project uses demo instrumental audio assets. Displayed song information is sample metadata and may not correspond to the instrumental audio being played.

## Project Purpose

This project demonstrates frontend and backend integration, database connectivity, REST API development, real-time communication, sentiment-based recommendations, and collaborative application features.