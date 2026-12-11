
import { useState, useEffect, useRef } from "react";
import "./App.css";

import {
  connectToChat,
  sendChatMessage,
  sendVote,
  sendQueueUpdate,
  initializeQueue,
  requestQueue,
  sendNowPlaying,
  disconnectFromChat,
  sendAutoDJUpdate,
} from "./chatService";

function App() {
  const [username] = useState(() => {
  let savedUsername = sessionStorage.getItem("spotifyAIUsername");

  if (savedUsername) {
    return savedUsername;
  }

  const participantNumber =
    Number(localStorage.getItem("spotifyAIDJParticipantCounter") || 0) + 1;

  localStorage.setItem(
    "spotifyAIDJParticipantCounter",
    String(participantNumber)
  );

  savedUsername = `DJ Participant ${participantNumber}`;

  sessionStorage.setItem("spotifyAIUsername", savedUsername);

  return savedUsername;
});
  // Store songs received from the backend
  const [songs, setSongs] = useState([]);

  // Store the currently playing song
  const [currentSong, setCurrentSong] = useState(null);
  const [previousSong, setPreviousSong] = useState(null);

  // Store upcoming songs
  const [queue, setQueue] = useState([]);
  // Store recently played songs
const [recentlyPlayed, setRecentlyPlayed] = useState(() => {
  const savedHistory = sessionStorage.getItem("spotifyAIRecentlyPlayed");

  return savedHistory ? JSON.parse(savedHistory) : [];
});

  const [isPlaying, setIsPlaying] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [selectedMood, setSelectedMood] = useState("All");
  const [selectedEnergy, setSelectedEnergy] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  // Loading and error states
  const [loading, setLoading] = useState(true);
  const [autoDJMode, setAutoDJMode] = useState(true);
  const [sharedNowPlayingLoaded, setSharedNowPlayingLoaded] = useState(false);
  const [error, setError] = useState("");
  const [playerMessage, setPlayerMessage] = useState("");

  // Store chat messages
  const [messages, setMessages] = useState([]);

  // Store the message typed by the user
  const [newMessage, setNewMessage] = useState("");
  const [voteCounts, setVoteCounts] = useState({});
  const [notification, setNotification] = useState(null);
  const audioRef = useRef(null);
  const currentSongRef = useRef(null);
  useEffect(() => {
  const audio = audioRef.current;

  if (!audio) return;

  audio.playbackRate = playbackSpeed;

  if (isPlaying) {
    audio.play().catch((error) => {
      console.error("Audio playback failed:", error);
    });
  } else {
    audio.pause();
  }
}, [isPlaying, currentSong, playbackSpeed]);

  // Connect to real-time chat
  

// Connect to real-time chat
useEffect(() => {
  connectToChat(
    // Receive chat messages
    (receivedMessage) => {
      setMessages((previousMessages) => [
        ...previousMessages,
        {
          ...receivedMessage,
          id: Date.now() + Math.random()
        }
      ]);
    },

    // Receive live voting updates
    (receivedVotes) => {
      setVoteCounts(receivedVotes);
    },

    // Receive shared queue updates
    (receivedQueue) => {
      setQueue(receivedQueue);
    },

    // Receive synchronized Now Playing updates
    // Receive synchronized Now Playing updates
(receivedData) => {
  setSharedNowPlayingLoaded(true);
  if (receivedData && receivedData.song) {

    // Update current song
currentSongRef.current = receivedData.song;
setCurrentSong(receivedData.song);
setIsPlaying(receivedData.isPlaying);
    
    
  }

    if (
    receivedData &&
    typeof receivedData.playbackRate === "number"
  ) {
    setPlaybackSpeed(receivedData.playbackRate);
  }
  },

  // Receive synchronized Auto DJ mode
  // Receive synchronized Auto DJ mode
(receivedAutoDJMode) => {
    setAutoDJMode(receivedAutoDJMode);
},

// Receive previous chat history
(receivedHistory) => {
    setMessages(
        receivedHistory.map((message) => ({
            ...message,
            id: Date.now() + Math.random()
        }))
    );
}
);
  return () => {
    disconnectFromChat();
  };
}, []);
  // Send a real-time chat message
  function sendMessage() {
  if (newMessage.trim() === "") {
    return;
  }

  sendChatMessage(username, newMessage.trim());

  setNewMessage("");
}
  function handleVote(songTitle) {
    sendVote(
      sessionStorage.getItem("djParticipantId") ||
      (() => {
        const id = "DJ-" + Math.random().toString(36).slice(2, 10);
        sessionStorage.setItem("djParticipantId", id);
        return id;
      })(),
      songTitle
    );
}

async function handleResetVotes() {
  try {
    const response = await fetch(
      "http://localhost:8081/api/votes/reset",
      {
        method: "POST"
      }
    );

    if (!response.ok) {
      throw new Error("Failed to reset voting round.");
    }

    showNotification(
      "New Soundclash voting round started!",
      "success"
    );

  } catch (error) {
    console.error("Reset voting error:", error);

    showNotification(
      "Unable to reset voting round.",
      "error"
    );
  }
}

  // Fetch songs from Spring Boot when the component loads
  useEffect(() => {
    async function fetchSongs() {
      try {
        const response = await fetch(
          "http://localhost:8081/api/songs"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch songs from backend.");
        }

        const data = await response.json();

        setSongs(data);
        console.log("First song details:", JSON.stringify(data[0], null, 2));
        console.log("Songs received from backend:", data);
        // Initialize the shared queue if it has not been initialized
initializeQueue(data.slice(1, 3));

// Request the latest shared queue from the backend
requestQueue();

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchSongs();
  }, []);
  useEffect(() => {
  if (
    !sharedNowPlayingLoaded ||
    songs.length === 0 ||
    currentSong
  ) {
    return;
  }


  // No shared song exists yet, so use Perfect as the default.
  const firstSong = songs[0];

  currentSongRef.current = firstSong;
  setCurrentSong(firstSong);
  setIsPlaying(false);

  // Initialize the shared session with the default song.
  sendNowPlaying(firstSong, false, playbackSpeed);

}, [
  sharedNowPlayingLoaded,
  songs,
  currentSong,
  playbackSpeed
]);
// Save Recently Played songs in browser storage
useEffect(() => {
  sessionStorage.setItem(
    "spotifyAIRecentlyPlayed",
    JSON.stringify(recentlyPlayed)
  );
}, [recentlyPlayed]);

  // Add a song to the queue
  function addToQueue(song) {
  const alreadyAdded = queue.some(
    (queuedSong) => queuedSong.id === song.id
  );

  if (alreadyAdded) {
    showNotification(
      "This song is already in the queue!",
      "warning"
    );
    return;
  }

  const updatedQueue = [...queue, song];

  setQueue(updatedQueue);
  sendQueueUpdate(updatedQueue);

  showNotification(
    `${song.title} added to queue!`,
    "success"
  );
}
function enableSynchronizedPlayback() {
  const audio = audioRef.current;

  if (!audio) return;

  audio.play()
    .then(() => {
      setAudioEnabled(true);
      setIsPlaying(true);
    })
    .catch((error) => {
      console.error("Playback permission error:", error);
      alert("Please try clicking Enable Synchronized Playback again.");
    });
}
  function togglePlayback() {
  const audio = audioRef.current;

  if (!audio) return;

  if (audio.paused) {
    audio.play()
      .then(() => {
        setIsPlaying(true);
        sendNowPlaying(currentSong, true, playbackSpeed);
      })
      .catch((error) => {
        console.error("Audio playback failed:", error);
        setIsPlaying(false);
      });
  } else {
    audio.pause();
    setIsPlaying(false);
    sendNowPlaying(currentSong, false, playbackSpeed);
  }
}
function playPrevious() {
  if (!previousSong) {
    setPlayerMessage("No previous song available!");
    return;
  }

  setPlayerMessage("");

  const songToPlay = previousSong;
  setPreviousSong(currentSong);
  playSong(songToPlay);
}
  // Play a song and track recently played songs
// Play a song and track recently played songs
function playSong(song) {
  const previousSong = currentSongRef.current;

  if (
    previousSong &&
    previousSong.id !== song.id
  ) {
    setRecentlyPlayed((previousSongs) => [
      previousSong,
      ...previousSongs.filter(
        (playedSong) => playedSong.id !== previousSong.id
      )
    ].slice(0, 5));

    setPreviousSong(previousSong);
  }

  currentSongRef.current = song;
  setCurrentSong(song);
  setIsPlaying(true);

  // Synchronize the selected song with all users
  sendNowPlaying(song, true, playbackSpeed);
}
  // Play the next song
  
function playNext() {
  if (queue.length > 0) {
    playSong(queue[0]);

    const updatedQueue = queue.slice(1);

    setQueue(updatedQueue);
    sendQueueUpdate(updatedQueue);

    return;
  }

  if (autoDJMode && recommendedSongs.length > 0) {
    playSong(recommendedSongs[0]);
    return;
  }

  alert("No songs available. Add songs to your queue!");
}



// Filter songs based on mood and energy
// Filter songs based on search, mood and energy
const filteredSongs = songs.filter((song) => {

  const searchText = searchQuery.trim().toLowerCase();

const searchMatches =
    (song.title || "").trim().toLowerCase().includes(searchText) ||
    (song.artist || "").trim().toLowerCase().includes(searchText);

  const moodMatches =
    selectedMood === "All" || song.mood === selectedMood;

  const energyMatches =
    selectedEnergy === "All" ||
    (selectedEnergy === "Low" && song.energy <= 40) ||
    (selectedEnergy === "Medium" &&
      song.energy > 40 &&
      song.energy <= 70) ||
    (selectedEnergy === "High" && song.energy > 70);

  return searchMatches && moodMatches && energyMatches;
});
// Update Now Playing when mood or energy changes
function handleFilterChange(mood, energy) {
  const matchingSong = songs.find((song) => {
    const moodMatches =
      mood === "All" || song.mood === mood;

    const energyMatches =
      energy === "All" ||
      (energy === "Low" && song.energy <= 40) ||
      (energy === "Medium" && song.energy > 40 && song.energy <= 70) ||
      (energy === "High" && song.energy > 70);

    return moodMatches && energyMatches;
  });

  if (!matchingSong) {
    alert("No songs available for this mood and energy selection!");
    return;
  }

  currentSongRef.current = matchingSong;
  setCurrentSong(matchingSong);
  setIsPlaying(false);

  sendNowPlaying(matchingSong, false, playbackSpeed);
}


  
  // AI DJ recommendation algorithm

  // Get the latest detected mood from chat
  const latestChatMood =
    messages.length > 0
      ? messages[messages.length - 1].sentiment
      : null;

  // Convert chat mood into a music mood
  const targetSongMood = {
    Happy: "Happy",
    Sad: "Sad",
    Excited: "Energetic",
    Energetic: "Energetic",
    Calm: "Calm",
    Romantic: "Romantic",
    Motivational: "Motivational",
    Nostalgic: "Nostalgic",
    Focus: "Focus"
  };

  // Identify favourite genres from listening history
  const preferredGenres = recentlyPlayed.reduce(
    (counts, song) => {
      if (song.genre) {
        counts[song.genre] = (counts[song.genre] || 0) + 1;
      }
      return counts;
    },
    {}
  );

  // Identify favourite moods from listening history
  const preferredMoods = recentlyPlayed.reduce(
    (counts, song) => {
      if (song.mood) {
        counts[song.mood] = (counts[song.mood] || 0) + 1;
      }
      return counts;
    },
    {}
  );

  // Personalized AI DJ recommendations
  const recommendedSongs = currentSong
    ? songs
        .filter(
          (song) =>
            song.id !== currentSong.id &&
            !recentlyPlayed.some(
              (playedSong) => playedSong.id === song.id
            )
        )
        .sort((a, b) => {

          // Calculate personalized score
          function calculateScore(song) {
            let score = 0;

            // Priority for chat sentiment
            if (
              latestChatMood &&
              song.mood === targetSongMood[latestChatMood]
            ) {
              score += 100;
            }

            // Favourite genre preference
            score +=
              (preferredGenres[song.genre] || 0) * 20;

            // Favourite mood preference
            score +=
              (preferredMoods[song.mood] || 0) * 10;

            // Energy compatibility
            const energyDifference = Math.abs(
              song.energy - currentSong.energy
            );

            score -= energyDifference * 0.2;

            return score;
          }

          return calculateScore(b) - calculateScore(a);
        })
        .slice(0, 3)
    : [];

  // Automatically add the best recommendation to the queue
  function addBestRecommendationToQueue() {
    if (recommendedSongs.length > 0) {
      const bestSong = recommendedSongs[0];

      if (bestSong.id !== currentSong.id) {
        addToQueue(bestSong);
      }
    }
  }
function showNotification(message, type = "info") {
  setNotification({ message, type });

  setTimeout(() => {
    setNotification(null);
  }, 3000);
}
  // Display loading message
  if (loading) {
    return (
      <div className="app">
        {notification && (
  <div className={`notification ${notification.type}`}>
    <span>{notification.message}</span>

    <button onClick={() => setNotification(null)}>
      ×
    </button>
  </div>
)}
        <h2>Loading songs...</h2>
      </div>
    );
  }

  // Display error message
  if (error) {
    return (
      <div className="app">
        <h2>Error: {error}</h2>
      </div>
    );
  }

  return (
  <div className="app">

    {notification && (
      <div className={`notification ${notification.type}`}>
        <span>{notification.message}</span>

        <button onClick={() => setNotification(null)}>
          ×
        </button>
      </div>
    )}

    <header className="navbar">
        <h2>🎧 Spotify AI DJ</h2>
        <span>Acoustic Intelligence Platform</span>
      </header>

      <main className="dashboard">

        <section className="welcome">
          <h1>Welcome to AI DJ</h1>
          <p>Your intelligent music experience starts here.</p>
        </section>

        {/* Music Library */}
        <section className="music-library">
          <h2>Music Library</h2>
          <div className="search-bar">
  <input
    type="text"
    placeholder="🔍 Search songs or artists..."
    value={searchQuery}
    onChange={(e) => setSearchQuery(e.target.value)}
  />

  {searchQuery && (
    <button onClick={() => setSearchQuery("")}>
      Clear
    </button>
  )}
</div>

          <div className="mood-filter">
            <label>Select Your Mood: </label>

            <select
  value={selectedMood}
  onChange={(e) => {
    const mood = e.target.value;
    setSelectedMood(mood);
    handleFilterChange(mood, selectedEnergy);
  }}
>
              <option value="All">All Moods</option>
<option value="Happy">Happy</option>
<option value="Romantic">Romantic</option>
<option value="Sad">Sad</option>
<option value="Energetic">Energetic</option>
<option value="Motivational">Motivational</option>
<option value="Nostalgic">Nostalgic</option>
<option value="Calm">Calm</option>
<option value="Focus">Focus</option>
            </select>
          </div>

          <div className="energy-filter">
            <label>Select Energy Level: </label>

            <select
              value={selectedEnergy}
              onChange={(e) => setSelectedEnergy(e.target.value)}
            >
              <option value="All">All Energy Levels</option>
              <option value="Low">Low Energy</option>
              <option value="Medium">Medium Energy</option>
              <option value="High">High Energy</option>
            </select>
          </div>

          <div className="song-list">
  {filteredSongs.length === 0 ? (
    <p>No songs found. Try another song or artist name!</p>
  ) : (
    filteredSongs.map((song) => (
              <div className="song-card" key={song.id}>
                <h3>{song.title}</h3>
                <p>{song.artist}</p>
                <p>{song.genre} | {song.mood}</p>

                <button onClick={() => playSong(song)}>
  Play Song
</button>

                <button onClick={() => addToQueue(song)}>
                  Add to Queue
                </button>
              </div>
                ))
  )}
</div>
        </section>

        {/* Music Player */}
        <section className="player">
          <h2>Now Playing</h2>
          <button onClick={() => {
  const newMode = !autoDJMode;
  setAutoDJMode(newMode);
  sendAutoDJUpdate(newMode);
}}>
  {autoDJMode ? "Turn Auto DJ OFF" : "Turn Auto DJ ON"}
</button>

<p>
  Auto DJ Status: {autoDJMode ? "ON 🎧" : "OFF"}
</p>
          

          {currentSong ? (
            <>
              <h3>{currentSong.title}</h3>
              <p>{currentSong.artist}</p>
              <audio
              ref={audioRef}
  key={currentSong?.id}
  controls
   onPlay={() => sendNowPlaying(currentSong, true, playbackSpeed)}
onPause={() => sendNowPlaying(currentSong, false, playbackSpeed)}
onEnded={playNext}

onRateChange={() => {
  const speed = audioRef.current?.playbackRate;

  if (speed && speed !== playbackSpeed) {
    setPlaybackSpeed(speed);
    sendNowPlaying(currentSong, isPlaying, speed);
  }
}}
  autoPlay
  src={
  {
    1: "/audio/perfect.mp3",
    2: "/audio/happy-high-energy.mp3",
    3: "/audio/believer.mp3",
    4: "/audio/memories.mp3",
    17: "/audio/shape-of-you.mp3",
    18: "/audio/faded.mp3",
    19: "/audio/counting-stars.mp3",
    20: "/audio/let-me-down-slowly.mp3",
    21: "/audio/on-my-way.mp3",
    22: "/audio/a-thousand-years.mp3",

    53: "/audio/count-on-me.mp3",
    54: "/audio/time.mp3",
    55: "/audio/love-story.mp3",
    56: "/audio/someone-you-loved.mp3",
    57: "/audio/the-lazy-song.mp3",
58: "/audio/on-top-of-the-world.mp3",
59: "/audio/rise-up.mp3",
60: "/audio/the-climb.mp3",
61: "/audio/photograph.mp3",
62: "/audio/see-you-again.mp3",
63: "/audio/summer-of-69.mp3",
64: "/audio/let-her-go.mp3",
65: "/audio/a-moment-apart.mp3",
66: "/audio/river-flows-in-you.mp3",

  }[currentSong?.id] || "/audio/demo-track.mp3"
}
/>

              <p>
                Mood: {currentSong.mood} |
                BPM: {currentSong.bpm} |
                Energy: {currentSong.energy}%
              </p>

              <button onClick={togglePlayback}>
  {isPlaying ? "Pause" : "Play"}
</button>
<button onClick={playPrevious}>Previous Song</button>

              <button onClick={playNext}>
                Next Song
              </button>

              <p>Status: {isPlaying ? "Playing" : "Paused"}
                {playerMessage && (
  <p style={{ color: "#ff9800", marginTop: "10px" }}>
    {playerMessage}
  </p>
)}
              </p>
            </>
          ) : (
            <p>No song available.</p>
          )}
        </section>

        {/* AI DJ Recommendations */}
        <section className="recommendations">
          <h2>🤖 AI DJ Recommendations</h2>

          
<p>
  {latestChatMood
    ? `Your chat mood is ${latestChatMood}. Recommendations are adjusted to your mood and current song's energy.`
    : "Recommended songs based on your current song's energy. Send a chat message to activate mood-based recommendations."}
</p>


          {recommendedSongs.length === 0 ? (
            <p>No recommendations available.</p>
          ) : (
            
<div className="song-list">
  {recommendedSongs.map((song) => (
    <div className="song-card" key={song.id}>
      <h3>{song.title}</h3>
      <p>{song.artist}</p>
      <p>Energy: {song.energy}%</p>

      <p>
        Energy Difference:{" "}
        {Math.abs(song.energy - currentSong.energy)}
      </p>

      <p>
        Transition:{" "}
        {Math.abs(song.energy - currentSong.energy) <= 15
          ? "Smooth Transition"
          : Math.abs(song.energy - currentSong.energy) <= 35
          ? "Moderate Transition"
          : "High Energy Change"}
      </p>

      <p>
        🤖 AI DJ Explanation:{" "}

        {latestChatMood &&
        song.mood === targetSongMood[latestChatMood]
          ? latestChatMood === "Calm"
            ? "This song matches your calm mood with gentle energy. Perfect for a relaxing listening experience!"
            : latestChatMood === "Energetic"
            ? "This energetic track matches your mood and brings powerful energy to your listening experience!"
            : latestChatMood === "Focus"
            ? "This song matches your focus mood and helps create a steady listening atmosphere!"
            : latestChatMood === "Happy"
            ? "This upbeat song matches your happy mood and keeps the positive vibes going!"
            : latestChatMood === "Romantic"
            ? "This romantic song matches your mood and creates a beautiful listening atmosphere!"
            : latestChatMood === "Sad"
            ? "This song matches your current mood and creates an emotional listening experience!"
            : latestChatMood === "Motivational"
            ? "This motivational track matches your mood and keeps you inspired!"
            : latestChatMood === "Nostalgic"
            ? "This song matches your nostalgic mood and brings back beautiful memories!"
            : "This song matches your current mood!"
          : Math.abs(song.energy - currentSong.energy) <= 15
          ? "This song matches the current energy. Perfect for a smooth listening experience!"
          : Math.abs(song.energy - currentSong.energy) <= 35
          ? "This song brings a moderate energy change to keep the music interesting."
          : "This song creates a big energy shift for an exciting DJ experience!"}
      </p>

      <button onClick={() => playSong(song)}>
        Play Recommendation
      </button>

      <button onClick={() => addToQueue(song)}>
        Add to Queue
      </button>
    </div>
  ))}
</div>
          )}
          
        </section>

        {/* Soundclash Voting */}
        <section className="soundclash">
          <h2>⚔️ Soundclash Voting</h2>

          <p>Choose your favourite song and vote!</p>

          <div className="song-list">
  {songs.map((song) => (
    <div className="song-card" key={song.id}>
      <h3>{song.title}</h3>
      <p>{song.artist}</p>

      <p>
        Votes: {voteCounts[song.title] || 0}
      </p>

      <button onClick={() => handleVote(song.title)}>
        Vote for {song.title}
      </button>
    </div>
  ))}
</div>

          <h3>🏆 Current Leader</h3>

<p>
  {Object.values(voteCounts).every((votes) => votes === 0)
    ? "No votes yet. Be the first to vote!"
    : (() => {
        const maxVotes = Math.max(...songs.map(
          (song) => voteCounts[song.title] || 0
        ));

        const leaders = songs.filter(
          (song) => (voteCounts[song.title] || 0) === maxVotes
        );

        return leaders.length > 1
          ? `It's a tie between ${leaders.map(song => song.title).join(", ")}!`
          : `${leaders[0].title} is leading with ${maxVotes} votes!`;
      })()}
</p>
          <button onClick={handleResetVotes}>
  🔄 Reset Voting Round
</button>
        </section>

        {/* Upcoming Queue */}
        <section className="queue">
          <h2>Upcoming Queue</h2>

          {queue.length === 0 ? (
            <p>No upcoming songs.</p>
          ) : (
            queue.map((song, index) => (
  <p key={`${song.id}-${index}`}>
    {index + 1}. {song.title} - {song.artist}

    <button
      onClick={() => {
  const updatedQueue = queue.filter(
    (queuedSong) => queuedSong.id !== song.id
  );

  setQueue(updatedQueue);
  sendQueueUpdate(updatedQueue);
}}
    >
      Remove
    </button>
  </p>
))
          )}
        </section>

        <section className="recently-played">
  <h2>Recently Played</h2>

  {recentlyPlayed.length === 0 ? (
    <p>No recently played songs.</p>
  ) : (
    recentlyPlayed.map((song, index) => (
      <p key={`${song.id}-${index}`}>
        {index + 1}. {song.title} - {song.artist}
      </p>
    ))
  )}
</section>

        {/* Collaborative Chat - Real-time WebSocket */}
        <section className="chat-section">

          <h2>💬 Collaborative Chat</h2>

          <p>Chat with other DJ session participants.</p>

          
<div className="chat-messages">

  {messages.length === 0 ? (
    <p>No messages yet. Start the conversation!</p>
  ) : (
    messages.map((message) => (
      <div className="chat-message" key={message.id}>
        <strong>
  {message.username === username ? "You" : message.username}:
</strong>

        <span> {message.content}</span>

        <span className="sentiment-label">
          {message.sentiment
            ? ` | Mood: ${message.sentiment}`
            : ""}
        </span>
      </div>
    ))
  )}

</div>


          <div className="chat-input-area">

            <input
              type="text"
              placeholder="Type your message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  sendMessage();
                }
              }}
            />

            <button onClick={sendMessage}>
              Send
            </button>

          </div>

        </section>

      </main>
    </div>
  );
}

export default App;
