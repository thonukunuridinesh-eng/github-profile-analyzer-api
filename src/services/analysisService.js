const { calculateProfileScore } = require("../utils/scoreCalculator");
const { toMysqlDateTime } = require("../utils/dateFormatter");

function buildProfileInsights(user, repos) {
  const totalStars = repos.reduce(
    (sum, repo) => sum + Number(repo.stargazers_count || 0),
    0
  );

  const totalForks = repos.reduce(
    (sum, repo) => sum + Number(repo.forks_count || 0),
    0
  );

  const languages = {};

  for (const repo of repos) {
    if (repo.language) {
      languages[repo.language] = (languages[repo.language] || 0) + 1;
    }
  }

  const topLanguage =
    Object.entries(languages).sort((a, b) => b[1] - a[1])[0]?.[0] || null;

  const profileScore = calculateProfileScore({
    followers: user.followers,
    publicRepos: user.public_repos,
    totalStars,
    name: user.name,
    bio: user.bio,
    location: user.location,
    blog: user.blog,
    company: user.company,
    topLanguage
  });

  return {
    username: user.login,
    github_id: user.id,
    name: user.name,
    avatar_url: user.avatar_url,
    profile_url: user.html_url,
    bio: user.bio,
    company: user.company,
    blog: user.blog,
    location: user.location,
    email: user.email,
    public_repos: user.public_repos,
    public_gists: user.public_gists,
    followers: user.followers,
    following: user.following,
    total_stars: totalStars,
    total_forks: totalForks,
    top_language: topLanguage,
    languages,
    repo_count_analyzed: repos.length,
    profile_score: profileScore,
    github_created_at: toMysqlDateTime(user.created_at),
    github_updated_at: toMysqlDateTime(user.updated_at)
  };
}

module.exports = {
  buildProfileInsights
};
