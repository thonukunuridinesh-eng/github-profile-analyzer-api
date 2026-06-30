-- Optional sample export. Run this after schema.sql if you want demo data.

USE github_profile_analyzer;

INSERT INTO analyzed_profiles (
  username,
  github_id,
  name,
  avatar_url,
  profile_url,
  bio,
  company,
  blog,
  location,
  email,
  public_repos,
  public_gists,
  followers,
  following,
  total_stars,
  total_forks,
  top_language,
  languages,
  repo_count_analyzed,
  profile_score,
  github_created_at,
  github_updated_at
)
VALUES (
  'octocat',
  583231,
  'The Octocat',
  'https://avatars.githubusercontent.com/u/583231?v=4',
  'https://github.com/octocat',
  'Demo GitHub profile',
  '@github',
  'https://github.blog',
  'San Francisco',
  NULL,
  8,
  8,
  10000,
  9,
  500,
  100,
  'Ruby',
  JSON_OBJECT('Ruby', 3, 'JavaScript', 2),
  8,
  100,
  '2011-01-25 18:44:36',
  '2024-01-01 12:00:00'
)
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  last_analyzed_at = NOW();
