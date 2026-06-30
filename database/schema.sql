CREATE DATABASE IF NOT EXISTS github_profile_analyzer;

USE github_profile_analyzer;

CREATE TABLE IF NOT EXISTS analyzed_profiles (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  github_id BIGINT NOT NULL,
  name VARCHAR(255),
  avatar_url TEXT,
  profile_url TEXT NOT NULL,
  bio TEXT,
  company VARCHAR(255),
  blog TEXT,
  location VARCHAR(255),
  email VARCHAR(255),
  public_repos INT DEFAULT 0,
  public_gists INT DEFAULT 0,
  followers INT DEFAULT 0,
  following INT DEFAULT 0,
  total_stars INT DEFAULT 0,
  total_forks INT DEFAULT 0,
  top_language VARCHAR(100),
  languages JSON,
  repo_count_analyzed INT DEFAULT 0,
  profile_score INT DEFAULT 0,
  github_created_at DATETIME NULL,
  github_updated_at DATETIME NULL,
  last_analyzed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  INDEX idx_username (username),
  INDEX idx_profile_score (profile_score),
  INDEX idx_followers (followers)
);
