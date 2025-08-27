CREATE DATABASE HAKOSOK;
USE HAKOSOK;

CREATE TABLE sensor_gyro(--ジャイロセンサのテーブル
    id INT PRIMARY KEY NOT NULL,
    name VARCHAR(255) NOT NULL,
    time DATETIME NOT NULL,
    data_x FLOAT NOT NULL,--add
    data_y FLOAT NOT NULL,--add
    data_z FLOAT NOT NULL--add
)

CREATE TABLE sensor_weight(--ロードセルのテーブル
    id INT PRIMARY KEY NOT NULL,
    name VARCHAR(255) NOT NULL,
    time DATETIME NOT NULL,
    data FLOAT NOT NULL
)

CREATE TABLE sensor_human(--人感センサのテーブル
    id INT PRIMARY KEY NOT NULL,
    name VARCHAR(255) NOT NULL,
    time DATETIME NOT NULL,
    data INT NOT NULL--change
)

CREATE TABLE num(--しきい値のテーブル
    id INT PRIMARY KEY NOT NULL,
    name VARCHAR(255) NOT NULL,
    data FLOAT NOT NULL
)

INSERT INTO sensor_gyro (name,data_x,data_y,data_z,time) --add
    VALUES (1,'Suyama',1.17,-8.98,91.61,2025-08-05 13:30:00);--change
INSERT INTO sensor_weight (name,data,time) 
    VALUES (1,'Tada',7.5,2025-09-12 21:25:30);
INSERT INTO sensor_human (name,data,time) 
    VALUES (1,'Nakanoin',1,2025-10-02 08:45:00);--change
