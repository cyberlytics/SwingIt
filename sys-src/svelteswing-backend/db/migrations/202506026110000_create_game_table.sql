CREATE TABLE IF NOT EXISTS game (
    id INT AUTO_INCREMENT PRIMARY KEY,
    lobby_id INT NOT NULL,
    user_id INT NOT NULL,
    track_id INT NOT NULL,
    score INT DEFAULT 0,
    finished TINYINT NOT NULL DEFAULT 0, -- 0: not finished, 1: finished
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (lobby_id) REFERENCES lobby(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES user(id) ON DELETE CASCADE,
    UNIQUE unique_game (lobby_id, user_id, track_id)
);