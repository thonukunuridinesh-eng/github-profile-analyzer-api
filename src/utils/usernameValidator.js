function isValidGithubUsername(username) {
  if (!username || typeof username !== "string") return false;

  const trimmed = username.trim();

  if (trimmed.length < 1 || trimmed.length > 39) return false;
  if (trimmed.startsWith("-") || trimmed.endsWith("-")) return false;
  if (trimmed.includes("--")) return false;

  return /^[A-Za-z0-9-]+$/.test(trimmed);
}

module.exports = { isValidGithubUsername };
