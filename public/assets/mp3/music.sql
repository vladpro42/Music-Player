-- phpMyAdmin SQL Dump
-- version 5.1.1deb5ubuntu1
-- https://www.phpmyadmin.net/
--
-- Хост: localhost:3306
-- Время создания: Авг 23 2025 г., 16:17
-- Версия сервера: 8.0.43-0ubuntu0.22.04.1
-- Версия PHP: 8.1.2-1ubuntu2.22
SET
  SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";

START TRANSACTION;

SET
  time_zone = "+00:00";

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */
;

/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */
;

/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */
;

/*!40101 SET NAMES utf8mb4 */
;

--
-- База данных: `music`
--
-- --------------------------------------------------------
--
-- Структура таблицы `albums`
--
CREATE TABLE `albums` (
  `id` int UNSIGNED NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `image` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `authorId` int UNSIGNED NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `active` tinyint NOT NULL DEFAULT '1',
  `sort` int UNSIGNED NOT NULL
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

-- --------------------------------------------------------
--
-- Структура таблицы `authors`
--
CREATE TABLE `authors` (
  `id` int UNSIGNED NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `url` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `user_id` int UNSIGNED NOT NULL,
  `image` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

-- --------------------------------------------------------
--
-- Структура таблицы `songs`
--
CREATE TABLE `songs` (
  `id` int UNSIGNED NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `src` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `duration` int UNSIGNED NOT NULL,
  `author_id` int UNSIGNED NOT NULL,
  `album-id` int UNSIGNED NOT NULL,
  `sort` int UNSIGNED NOT NULL DEFAULT '1',
  `active` tinyint NOT NULL DEFAULT '1',
  `listened_quantity` int UNSIGNED NOT NULL,
  `image_preview` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

-- --------------------------------------------------------
--
-- Структура таблицы `users`
--
CREATE TABLE `users` (
  `id` int NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `surname` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `age` int UNSIGNED NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `phone` varchar(40) COLLATE utf8mb4_general_ci NOT NULL,
  `is_activated` tinyint NOT NULL,
  `role` enum('admin', 'manager', 'user', '') COLLATE utf8mb4_general_ci NOT NULL DEFAULT 'user',
  `password` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `is_activated_link` varchar(255) COLLATE utf8mb4_general_ci NOT NULL
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

--
-- Дамп данных таблицы `users`
--
INSERT INTO
  `users` (
    `id`,
    `name`,
    `surname`,
    `age`,
    `email`,
    `phone`,
    `is_activated`,
    `role`,
    `password`,
    `created_at`,
    `updated_at`,
    `is_activated_link`
  )
VALUES
  (
    1,
    'vlad',
    'bondarev',
    24,
    'bondarev.vlad.01@gmail.com',
    '+375298504989',
    1,
    'admin',
    '$2a$12$Zoe6VHyLialh7OSuxVoXRui/CdpiOrq5uLz/Qdool9Wjyv1wdyd9S',
    '2025-08-23 13:16:50',
    '2025-08-23 13:16:50',
    ''
  );

--
-- Индексы сохранённых таблиц
--
--
-- Индексы таблицы `albums`
--
ALTER TABLE
  `albums`
ADD
  PRIMARY KEY (`id`);

--
-- Индексы таблицы `authors`
--
ALTER TABLE
  `authors`
ADD
  PRIMARY KEY (`id`);

--
-- Индексы таблицы `songs`
--
ALTER TABLE
  `songs`
ADD
  PRIMARY KEY (`id`);

ALTER TABLE
  `users`
ADD
  PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT для сохранённых таблиц
--
--
-- AUTO_INCREMENT для таблицы `albums`
--
ALTER TABLE
  `albums`
MODIFY
  `id` int UNSIGNED NOT NULL AUTO_INCREMENT;

ALTER TABLE
  `authors`
MODIFY
  `id` int UNSIGNED NOT NULL AUTO_INCREMENT;

ALTER TABLE
  `songs`
MODIFY
  `id` int UNSIGNED NOT NULL AUTO_INCREMENT;

ALTER TABLE
  `users`
MODIFY
  `id` int NOT NULL AUTO_INCREMENT,
  AUTO_INCREMENT = 2;

COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */
;

/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */
;

/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */
;