function calculateProfileScore({
  followers = 0,
  publicRepos = 0,
  totalStars = 0,
  name,
  bio,
  location,
  blog,
  company,
  topLanguage
}) {
  const followerScore = Math.min(30, followers * 2);
  const repoScore = Math.min(20, publicRepos);
  const starScore = Math.min(20, totalStars);

  let completenessScore = 0;
  if (name) completenessScore += 5;
  if (bio) completenessScore += 5;
  if (location) completenessScore += 4;
  if (blog) completenessScore += 3;
  if (company) completenessScore += 2;
  if (topLanguage) completenessScore += 1;

  return Math.min(
    100,
    Math.round(followerScore + repoScore + starScore + completenessScore)
  );
}

module.exports = { calculateProfileScore };
