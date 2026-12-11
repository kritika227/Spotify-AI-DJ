
package com.spotify.backend;

import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.stereotype.Controller;

import java.util.Map;

@Controller
public class NowPlayingController {

    private final SimpMessagingTemplate messagingTemplate;

    private Map<String, Object> currentSong;
    private boolean autoDJMode = true;

    public NowPlayingController(SimpMessagingTemplate messagingTemplate) {
        this.messagingTemplate = messagingTemplate;
    }

    @MessageMapping("/now-playing/update")
    public synchronized void updateNowPlaying(Map<String, Object> song) {
        currentSong = song;
        broadcastNowPlaying();
    }

    @MessageMapping("/auto-dj/update")
    public synchronized void updateAutoDJ(boolean enabled) {
        autoDJMode = enabled;
        messagingTemplate.convertAndSend("/topic/auto-dj", autoDJMode);
    }

    @MessageMapping("/auto-dj/get")
    public synchronized void getAutoDJ() {
        messagingTemplate.convertAndSend("/topic/auto-dj", autoDJMode);
    }

    @MessageMapping("/now-playing/get")
    public synchronized void getNowPlaying() {
        broadcastNowPlaying();
    }

  
private void broadcastNowPlaying() {

    Map<String, Object> songToSend =
        (currentSong == null) ? Map.of() : currentSong;

    messagingTemplate.convertAndSend(
        "/topic/now-playing",
        (Object) songToSend
    );
}
}


        
