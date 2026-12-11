# Spotify AI DJ Engine

### Real-Time Queue and Acoustic Intelligence Platform

An AI-powered collaborative DJ platform built using React.js, Java Spring Boot, and MySQL. It provides real-time music queue management, collaborative chat, sentiment analysis, Soundclash voting, personalized music recommendations, and intelligent DJ transitions.

## Features

- Music library with 24 songs across 8 moods and 3 energy levels.
- Search songs by title and artist.
- Filter songs by mood and energy level.
- Music player with play, pause, next, and previous controls.
- Shared real-time music playback across browser tabs.
- Live collaborative music queue.
- Real-time chat using WebSockets.
- Chat sentiment analysis for mood-based recommendations.
- AI DJ recommendations based on mood and energy.
- Automatic DJ mode for intelligent song transitions.
- Soundclash voting with live vote updates.
- Recently Played history.

## Technologies Used

**Frontend:** React.js, JavaScript, HTML, CSS, Vite

**Backend:** Java, Spring Boot, Spring WebSocket

**Database:** MySQL

**Tools:** Visual Studio Code, Git, GitHub, Maven, Node.js, npm

## Project Structure

```text
Spotify-AI-DJ/
├── backend/
├── frontend/
├── Screenshots/
├── .gitignore
└── README.md
```

## Database Setup

1. Open MySQL.
2. Create the database:

```sql
CREATE DATABASE spotify_ai_dj;
```

3. Configure your database username and password using environment variables.

## How to Run the Project

### Backend

Open a terminal inside the `backend` folder.

Set Java environment variables if required:

```powershell
$env:JAVA_HOME="C:\Program Files\Eclipse Adoptium\jdk-25.0.4.101-hotspot"
$env:Path="$env:JAVA_HOME\bin;$env:Path"
```

Set your database password in the terminal:

```powershell
$env:DB_PASSWORD="YOUR_MYSQL_PASSWORD"
```

Start Spring Boot:

```powershell
.\mvnw.cmd spring-boot:run
```

Backend URL: `http://localhost:8081`

### Frontend

Open another terminal inside the `frontend` folder.

Install dependencies:

```powershell
npm.cmd install
```

Start the frontend:

```powershell
npm.cmd run dev
```

Frontend URL: `http://localhost:5173`

## Testing

The project has been tested for:

- Music library loading and filtering.
- Music playback controls.
- Real-time queue synchronization.
- Collaborative chat.
- Sentiment-based recommendations.
- Automatic DJ transitions.
- Soundclash voting.
- Shared playback across multiple browser tabs.

## Demo Audio Note

The music library uses demo instrumental audio assets. Displayed song titles and artist information are demonstration metadata and may not correspond to the actual demo audio recordings.

## Screenshots

See the `Screenshots` folder for project screenshots demonstrating the main features.

---

**Project:** Spotify AI DJ Engine  
**Stack:** React.js | Java Spring Boot | MySQL