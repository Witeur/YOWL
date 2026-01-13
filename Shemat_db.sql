CREATE DATABASE IF NOT EXISTS yowl_db
USE yowl_db

CREATE TABLE IF NOT EXISTS user (
    id INT AUTO_INCREMENT,
    username VARCHAR(250) NOT NULL,
    password VARCHAR(250) NOT NULL,
    profile_description TEXT NOT NULL,
    birth_date VARCHAR(250),
);

CREATE TABLE IF NOT EXISTS post (
    id INT AUTO_INCREMENT,
    title VARCHAR(250) NOT NULL,
    body TEXT NOT NULL,
    user_id INT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
);

CREATE TABLE IF IS NOT EXISTS follower (
    following_user_id INT NOT NULL,
    followed_user_id INT NOT NULL,
    followed_date DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
);
CREATE TABLE message (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sender VARCHAR(100),
    receiver VARCHAR(100),
    content TEXT
);
CREATE TABLE likes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user VARCHAR(100),
    post VARCHAR(100)
);
