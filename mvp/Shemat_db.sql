CREATE DATABASE IF NOT EXISTS yowl_db
USE yowl_db

CREATE TABLE IF NOT EXISTS user (
    id INT AUTO_INCREMENT,
    username VARCHAR(250) NOT NULL,
    password VARCHAR(250) NOT NULL,
    profile_description TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    birth_date VARCHAR(250),
);

CREATE TABLE IF NOT EXISTS post (
    id INT AUTO_INCREMENT,
    title VARCHAR(250) NOT NULL,
    sub_title VARCHER(250) NOT NULL,
    content TEXT NOT NULL,
    user_id INT NOT NULL,
    due_time
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
);

CREATE TABLE IF IS NOT EXISTS user_relation (
    following_id INT REFERENCES user_id(user_id) ON DELETE CASCADE,
    followed_id INT NOT REFERENCES user_id(user_id) ON DELETE CASCADE,
    followed_date DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    PRIMARY KEY(followed_id, following_id),
);

CREATE TABLE IF IS NOT EXISTS hashtag (
    hashtag_id INT AUTO_INCREMENTE,
    name VARCHAR(250) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
);

CREATE TABLE IF IS NOT EXISTS post_hashtag (
    post_id INT REFERENCES post(post_id) ON DELETE CASCADE,
    hashtag_id INT REFERENCES hashtag(hashtag_id) ON DELETE CASCADE,
    PRIMARY KEY(post_id, hashtag_id),
);

CREATE TABLE IF IS NOT EXISTS mission (
    mission INT,
    title VARCHAR(255),
    description TEXT,
    PRIMARY KEY(mission),
    reward_point INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
);

CREATE TABLE IF IS NOT EXISTS user_mission (
    user_id INT REFERENCES user_id(user_id) ON DELETE CASCADE,
    mission_id INT REFERENCES mission(mission_id) ON DELETE CASCADE,
    completed_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    PRIMARY KEY(user_id, mission_id),
);

CREATE TABLE IF IS NOT EXISTS private_messages (
    message_id INT AUTO_INCREMENT,
    sender_id INT REFERENCES user(user_id) ON DELETE CASCADE,
    receiver_id INT REFERENCES user(user_id) ON DELETE CASCADE,
    send_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    is_read BOOLEAN FALSE,
    PRIMARY KEY(message_id),
);
