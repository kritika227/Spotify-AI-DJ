
import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

let stompClient = null;

let pendingInitialization = null;
let pendingQueueRequest = false;
let pendingQueueUpdate = null;

export function connectToChat(
    onMessageReceived,
    onVotesReceived,
    onQueueReceived,
    onNowPlayingReceived,
    onAutoDJReceived,
    onChatHistoryReceived
) {
    stompClient = new Client({
        webSocketFactory: () => new SockJS("http://localhost:8081/ws"),
        reconnectDelay: 5000,

        onConnect: () => {
            console.log("Connected to Spotify AI DJ!");

            // Receive chat messages
            stompClient.subscribe("/topic/messages", (message) => {
                onMessageReceived(JSON.parse(message.body));
            });
            // Receive previous chat history
stompClient.subscribe("/topic/chat-history", (message) => {
    if (onChatHistoryReceived) {
        onChatHistoryReceived(JSON.parse(message.body));
    }
});
// Request previous chat messages
stompClient.publish({
    destination: "/app/chat/history/get",
    body: "{}"
});

            // Receive Soundclash voting updates
            stompClient.subscribe("/topic/votes", (message) => {
                if (onVotesReceived) {
                    onVotesReceived(JSON.parse(message.body));
                }
            });

            // Receive shared queue updates
            stompClient.subscribe("/topic/queue", (message) => {
                if (onQueueReceived) {
                    onQueueReceived(JSON.parse(message.body));
                }
            });

            // Receive synchronized Now Playing updates
            stompClient.subscribe("/topic/now-playing", (message) => {
                const receivedSong = JSON.parse(message.body);
                
            stompClient.subscribe("/topic/auto-dj", (message) => {
    if (onAutoDJReceived) {
        onAutoDJReceived(JSON.parse(message.body));
    }
});

stompClient.publish({
    destination: "/app/auto-dj/get",
    body: "{}"
});
                if (onNowPlayingReceived && receivedSong) {
                    onNowPlayingReceived(receivedSong);
                }
            });

            // Request the current shared Now Playing state
stompClient.publish({
    destination: "/app/now-playing/get",
    body: "{}"
});

            // Process pending queue actions
            if (pendingInitialization !== null) {
                publishQueue("/app/queue/initialize", pendingInitialization);
                pendingInitialization = null;
            }

            if (pendingQueueUpdate !== null) {
                publishQueue("/app/queue/update", pendingQueueUpdate);
                pendingQueueUpdate = null;
            }

            if (pendingQueueRequest) {
                stompClient.publish({
                    destination: "/app/queue/get",
                    body: "{}"
                });
                pendingQueueRequest = false;
            }
        },

        onStompError: (frame) => {
            console.error("STOMP Error:", frame);
        },

        onWebSocketError: (error) => {
            console.error("WebSocket Error:", error);
        }
    });

    stompClient.activate();
}

// Helper for queue messages
function publishQueue(destination, queue) {
    if (stompClient && stompClient.connected) {
        stompClient.publish({
            destination: destination,
            body: JSON.stringify(queue)
        });
    }
}

// Send chat message
export function sendChatMessage(username, content) {
    if (stompClient && stompClient.connected) {
        stompClient.publish({
            destination: "/app/chat",
            body: JSON.stringify({ username, content })
        });
    }
}

// Send Soundclash vote
export function sendVote(username, songTitle) {
    if (stompClient && stompClient.connected) {
        stompClient.publish({
            destination: "/app/vote",
            body: JSON.stringify({ username, songTitle })
        });
    }
}

// Send shared queue update
export function sendQueueUpdate(queue) {
    if (stompClient && stompClient.connected) {
        publishQueue("/app/queue/update", queue);
    } else {
        pendingQueueUpdate = queue;
    }
}

// Initialize shared queue
export function initializeQueue(queue) {
    if (stompClient && stompClient.connected) {
        publishQueue("/app/queue/initialize", queue);
    } else {
        pendingInitialization = queue;
    }
}

// Request shared queue
export function requestQueue() {
    if (stompClient && stompClient.connected) {
        stompClient.publish({
            destination: "/app/queue/get",
            body: "{}"
        });
    } else {
        pendingQueueRequest = true;
    }
}

// Send currently playing song
export function sendNowPlaying(song) {
    if (stompClient && stompClient.connected && song) {
        stompClient.publish({
            destination: "/app/now-playing/update",
            body: JSON.stringify(song)
        });
    }
}

// Disconnect WebSocket
export function disconnectFromChat() {
    if (stompClient) {
        stompClient.deactivate();
        stompClient = null;
    }

    pendingInitialization = null;
    pendingQueueRequest = false;
    pendingQueueUpdate = null;
}
