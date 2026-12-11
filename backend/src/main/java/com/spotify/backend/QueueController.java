package com.spotify.backend;

import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

import java.util.ArrayList;
import java.util.List;

@Controller
public class QueueController {

    private final SimpMessagingTemplate messagingTemplate;

    private final List<Object> sharedQueue = new ArrayList<>();

    private boolean initialized = false;

    public QueueController(SimpMessagingTemplate messagingTemplate) {
        this.messagingTemplate = messagingTemplate;
    }

    @MessageMapping("/queue/initialize")
    public synchronized void initializeQueue(List<Object> queue) {

        if (!initialized) {
            sharedQueue.addAll(queue);
            initialized = true;
        }

        broadcastQueue();
    }

    @MessageMapping("/queue/update")
    public synchronized void updateQueue(List<Object> queue) {

        sharedQueue.clear();
        sharedQueue.addAll(queue);
        initialized = true;

        broadcastQueue();
    }

    @MessageMapping("/queue/get")
    public synchronized void getQueue() {
        broadcastQueue();
    }

    private void broadcastQueue() {
        messagingTemplate.convertAndSend(
            "/topic/queue",
            new ArrayList<>(sharedQueue)
        );
    }
}