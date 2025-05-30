CREATE TABLE IF NOT EXISTS lobby_user (
    lobby_id INT NOT NULL,
    user_id INT NOT NULL,
    PRIMARY KEY (lobby_id, user_id),
    FOREIGN KEY (lobby_id) REFERENCES lobby(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES user(id) ON DELETE CASCADE
);