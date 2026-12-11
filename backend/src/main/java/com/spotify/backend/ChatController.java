
package com.spotify.backend;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

@Controller
public class ChatController {

    private final SimpMessagingTemplate messagingTemplate;
    private final SentimentAnalyzer sentimentAnalyzer;

    // Store chat history while the backend is running
    private final List<ChatMessage> chatHistory =
            new CopyOnWriteArrayList<>();

    public ChatController(
            SimpMessagingTemplate messagingTemplate,
            SentimentAnalyzer sentimentAnalyzer) {

        this.messagingTemplate = messagingTemplate;
        this.sentimentAnalyzer = sentimentAnalyzer;
    }

    @MessageMapping("/chat")
    public void sendMessage(@Payload ChatMessage message) {

        String mood = sentimentAnalyzer.analyzeSentiment(
                message.getContent()
        );

        message.setSentiment(mood);

        // Store the message
        chatHistory.add(message);

        // Broadcast the new message to all participants
        messagingTemplate.convertAndSend(
                "/topic/messages",
                message
        );
    }

    // Send previous chat messages when requested
    @MessageMapping("/chat/history/get")
    public void getChatHistory() {

        messagingTemplate.convertAndSend(
                "/topic/chat-history",
                new ArrayList<>(chatHistory)
        );
    }
}
