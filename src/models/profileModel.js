const pool = require("../config/db");

async function upsertProfile(profile) {
  const sql = `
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
      github_updated_at,
      last_analyzed_at
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())
    ON DUPLICATE KEY UPDATE
      github_id = VALUES(github_id),
      name = VALUES(name),
      avatar_url = VALUES(avatar_url),
      profile_url = VALUES(profile_url),
      bio = VALUES(bio),
      company = VALUES(company),
      blog = VALUES(blog),
      location = VALUES(location),
      email = VALUES(email),
      public_repos = VALUES(public_repos),
      public_gists = VALUES(public_gists),
      followers = VALUES(followers),
      following = VALUES(following),
      total_stars = VALUES(total_stars),
      total_forks = VALUES(total_forks),
      top_language = VALUES(top_language),
      languages = VALUES(languages),
      repo_count_analyzed = VALUES(repo_count_analyzed),
      profile_score = VALUES(profile_score),
      github_created_at = VALUES(github_created_at),
      github_updated_at = VALUES(github_updated_at),
      last_analyzed_at = NOW()
  `;

  const values = [
    profile.username,
    profile.github_id,
    profile.name,
    profile.avatar_url,
    profile.profile_url,
    profile.bio,
    profile.company,
    profile.blog,
    profile.location,
    profile.email,
    profile.public_repos,
    profile.public_gists,
    profile.followers,
    profile.following,
    profile.total_stars,
    profile.total_forks,
    profile.top_language,
    JSON.stringify(profile.languages || {}),
    profile.repo_count_analyzed,
    profile.profile_score,
    profile.github_created_at,
    profile.github_updated_at
  ];

  await pool.execute(sql, values);
  return findProfileByUsername(profile.username);
}

async function findAllProfiles() {
  const [rows] = await pool.execute(`
    SELECT
      id,
      username,
      name,
      avatar_url,
      profile_url,
      public_repos,
      followers,
      following,
      total_stars,
      total_forks,
      top_language,
      profile_score,
      repo_count_analyzed,
      last_analyzed_at,
      created_at,
      updated_at
    FROM analyzed_profiles
    ORDER BY last_analyzed_at DESC
  `);

  return rows;
}

async function findProfileByUsername(username) {
  const [rows] = await pool.execute(
    `
      SELECT *
      FROM analyzed_profiles
      WHERE username = ?
      LIMIT 1
    `,
    [username]
  );

  return rows[0] || null;
}

async function deleteProfileByUsername(username) {
  const [result] = await pool.execute(
    "DELETE FROM analyzed_profiles WHERE username = ?",
    [username]
  );

  return result.affectedRows > 0;
}

module.exports = {
  upsertProfile,
  findAllProfiles,
  findProfileByUsername,
  deleteProfileByUsername
};
