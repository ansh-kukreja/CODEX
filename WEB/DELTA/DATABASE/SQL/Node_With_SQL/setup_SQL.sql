CREATE DATABASE IF NOT EXISTS node_sql_app;

USE node_sql_app;

CREATE TABLE temp (
    id INT PRIMARY KEY
);

CREATE TABLE user (
    id VARCHAR(50) PRIMARY KEY,
    username VARCHAR(50) UNIQUE,
    email VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(50) NOT NULL
);