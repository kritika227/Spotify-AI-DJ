
package com.spotify.backend;

import org.springframework.stereotype.Service;

@Service
public class SentimentAnalyzer {

    public String analyzeSentiment(String message) {

        String text = message.toLowerCase();

        // Romantic mood
        if (text.contains("romantic") ||
            text.contains("crush") ||
            text.contains("date") ||
            text.contains("heart") ||
            text.contains("miss you")) {

            return "Romantic";

        // Nostalgic mood
        } else if (text.contains("nostalgic") ||
                   text.contains("memories") ||
                   text.contains("childhood") ||
                   text.contains("old days") ||
                   text.contains("remember")) {

            return "Nostalgic";

        // Focus mood
        } else if (text.contains("focus") ||
                   text.contains("study") ||
                   text.contains("concentrate") ||
                   text.contains("productive")) {

            return "Focus";

        // Motivational mood
        } else if (text.contains("motivated") ||
                   text.contains("motivation") ||
                   text.contains("inspired") ||
                   text.contains("confident") ||
                   text.contains("determined")) {

            return "Motivational";

        // Sad mood
        } else if (text.contains("sad") ||
                   text.contains("upset") ||
                   text.contains("unhappy") ||
                   text.contains("cry")) {

            return "Sad";

        // Energetic mood
        } else if (text.contains("excited") ||
                   text.contains("wow") ||
                   text.contains("fantastic") ||
                   text.contains("energetic") ||
                   text.contains("pumped") ||
                   text.contains("hype")) {

            return "Energetic";

        // Happy mood
        } else if (text.contains("happy") ||
                   text.contains("amazing") ||
                   text.contains("love") ||
                   text.contains("great") ||
                   text.contains("awesome")) {

            return "Happy";

        // Calm mood
        } else if (text.contains("relax") ||
                   text.contains("calm") ||
                   text.contains("peaceful") ||
                   text.contains("chill")) {

            return "Calm";
        }

        return "Neutral";
    }
}
