-- Spotify AI DJ: 24 song records
-- Import this file into the MySQL database used by the project.
-- This script does not drop or truncate any table.
-- Run it when the songs table is empty, or check for duplicate IDs first.

USE `spotify_ai_dj`;

INSERT INTO `songs` (`id`, `artist`, `bpm`, `energy`, `genre`, `mood`, `title`)
VALUES
(1, 'Ed Sheeran', 95, 45, 'Pop', 'Romantic', 'Perfect'),
(2, 'Dua Lipa', 103, 85, 'Pop', 'Happy', 'Levitating'),
(3, 'Imagine Dragons', 125, 95, 'Rock', 'Energetic', 'Believer'),
(4, 'Maroon 5', 91, 35, 'Pop', 'Calm', 'Memories'),
(17, 'Ed Sheeran', 96, 70, 'Pop', 'Happy', 'Shape of You'),
(18, 'Alan Walker', 90, 60, 'Electronic', 'Sad', 'Faded'),
(19, 'OneRepublic', 122, 75, 'Pop Rock', 'Motivational', 'Counting Stars'),
(20, 'Alec Benjamin', 150, 35, 'Pop', 'Sad', 'Let Me Down Slowly'),
(21, 'Alan Walker', 170, 85, 'Electronic', 'Focus', 'On My Way'),
(22, 'Christina Perri', 54, 30, 'Pop', 'Romantic', 'A Thousand Years'),
(53, 'Bruno Mars', 100, 35, 'Pop', 'Happy', 'Count on Me'),
(54, 'Hans Zimmer', 100, 60, 'Soundtrack', 'Focus', 'Time'),
(55, 'Taylor Swift', 120, 85, 'Country Pop', 'Romantic', 'Love Story'),
(56, 'Lewis Capaldi', 110, 85, 'Pop', 'Sad', 'Someone You Loved'),
(57, 'Bruno Mars', 90, 35, 'Reggae Pop', 'Energetic', 'The Lazy Song'),
(58, 'Imagine Dragons', 100, 60, 'Pop Rock', 'Energetic', 'On Top of the World'),
(59, 'Andra Day', 80, 35, 'Soul', 'Motivational', 'Rise Up'),
(60, 'Miley Cyrus', 110, 60, 'Pop', 'Motivational', 'The Climb'),
(61, 'Ed Sheeran', 108, 35, 'Pop', 'Nostalgic', 'Photograph'),
(62, 'Wiz Khalifa ft. Charlie Puth', 80, 60, 'Hip Hop', 'Nostalgic', 'See You Again'),
(63, 'Bryan Adams', 140, 85, 'Rock', 'Nostalgic', 'Summer of 69'),
(64, 'Passenger', 75, 60, 'Folk Pop', 'Calm', 'Let Her Go'),
(65, 'ODESZA', 100, 85, 'Electronic', 'Calm', 'A Moment Apart'),
(66, 'Yiruma', 65, 35, 'Instrumental', 'Focus', 'River Flows in You');
