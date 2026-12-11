
package com.spotify.backend;

import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.http.ResponseEntity;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.ResponseBody;

@CrossOrigin(origins = "http://localhost:5173")
@Controller
public class VoteController {

    private final SimpMessagingTemplate messagingTemplate;

    private final Map<String, Integer> voteCounts =
            new ConcurrentHashMap<>();

    // Store participants who have already voted
    private final Set<String> voters =
            ConcurrentHashMap.newKeySet();

    public VoteController(SimpMessagingTemplate messagingTemplate) {
        this.messagingTemplate = messagingTemplate;
    }

    // Handle Soundclash voting
    @MessageMapping("/vote")
    public void castVote(@Payload VoteMessage vote) {

        String username = vote.getUsername();
        String songTitle = vote.getSongTitle();

        if (username == null || username.isBlank() ||
            songTitle == null || songTitle.isBlank()) {
            return;
        }

        // Prevent duplicate votes
        if (!voters.add(username)) {
            return;
        }

        // Count the vote
        voteCounts.merge(songTitle, 1, Integer::sum);

        // Broadcast updated vote counts
        messagingTemplate.convertAndSend(
            "/topic/votes",
            voteCounts
        );
    }

    // Reset Soundclash voting round
    @PostMapping("/api/votes/reset")
    @ResponseBody
    public ResponseEntity<String> resetVotes() {

        voteCounts.clear();
        voters.clear();

        // Broadcast reset results to all participants
        messagingTemplate.convertAndSend(
            "/topic/votes",
            voteCounts
        );

        System.out.println("Soundclash voting round reset!");

        return ResponseEntity.ok(
            "Voting round reset successfully!"
        );
    }
}
