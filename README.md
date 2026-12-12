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

## Prerequisites

Install the following software before running the project:

- Java JDK 25
- Node.js and npm
- MySQL Server
- MySQL Workbench
- Visual Studio Code

## Project Structure

```text
Spotify-AI-DJ/
├── backend/
├── frontend/
├── database/
│   └── spotify_ai_dj_songs.sql
├── Screenshots/
├── .gitignore
└── README.md
```

## Database Setup

### Step 1: Create the database

Open MySQL Workbench and connect to your MySQL server.

Execute:

```sql
CREATE DATABASE spotify_ai_dj;
```

### Step 2: Configure database credentials

The backend uses the `DB_PASSWORD` environment variable for the MySQL password.

Do not store your actual database password in the project files.

### Step 3: Start the backend once

Follow the Backend Setup instructions below.

The application uses Hibernate with `spring.jpa.hibernate.ddl-auto=update` to create or update the required database tables.

### Step 4: Import the song records

1. Open MySQL Workbench.
2. Select File → Open SQL Script.
3. Open `database/spotify_ai_dj_songs.sql` from the project folder.
4. Check that the SQL script is visible.
5. Click the Execute (lightning bolt) button.
6. Wait for the execution to complete.

The SQL file inserts all 24 song records into the `songs` table.

**Important:** Import the song records only once into an empty `songs` table. Running the script again when the same IDs already exist may cause duplicate-key errors.

## How to Run the Project

### Backend Setup

1. Open the project in Visual Studio Code.
2. Open a terminal inside the `backend` folder.
3. Configure the Java environment:

```powershell
$env:JAVA_HOME="C:\Program Files\Eclipse Adoptium\jdk-25.0.4.101-hotspot"
$env:Path="$env:JAVA_HOME\bin;$env:Path"
```

4. Set your MySQL password:

```powershell
$env:DB_PASSWORD="YOUR_MYSQL_PASSWORD"
```

Replace `YOUR_MYSQL_PASSWORD` with your own MySQL password.

5. Start the Spring Boot application:

```powershell
.\mvnw.cmd spring-boot:run
```

Backend URL:

http://localhost:8081

### Frontend Setup

1. Open another terminal inside the `frontend` folder.
2. Install the dependencies:

```powershell
npm.cmd install
```

3. Start the frontend:

```powershell
npm.cmd run dev
```

Frontend URL:

http://localhost:5173

Open the frontend URL in your browser after both applications are running.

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